import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {staticControls,sourceControls,mountedPanels} from './training-audit/inventory.mjs';
import {controlTopics} from '../admin/public/workspace/training-control-reference.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const digest=s=>createHash('sha256').update(s.replaceAll('\r\n','\n')).digest('hex');
const ignoredFiles={
 'admin/public/admin-dashboard.js':'Dormant Home dashboard; current workspace starts in Mailbox.',
 'admin/public/admin-ministry-profiles.js':'Profile Manager is explicitly disabled/inert and absent from workspace navigation.'
};
export function collectAdminInventory(overrides={}){
 const read=file=>Object.hasOwn(overrides,file)?overrides[file]:fs.readFileSync(path.join(root,file),'utf8');
 const html=read('admin/public/index.html'),files=new Set(),excludedFiles={};
 const panels=mountedPanels(read('admin/public/workspace/modules.mjs'));
 const visit=file=>{
  if(files.has(file)||excludedFiles[file])return;
  if(ignoredFiles[file]&&!(file.endsWith('admin-ministry-profiles.js')&&panels['tab-ministries'])&&!(file.endsWith('admin-dashboard.js')&&panels['tab-home'])){excludedFiles[file]=ignoredFiles[file];return;}
  if(path.posix.basename(file).startsWith('training')){excludedFiles[file]='Training UI/curriculum itself: its icon legend and lessons describe these controls; admin-field coverage does not recursively audit its own renderer.';return;}
  files.add(file);const code=read(file);
  for(const m of code.matchAll(/(?:from\s*|import\s*\(\s*|import\s*)['"](\.[^'"]+\.(?:mjs|js))['"]/g))visit(path.posix.normalize(path.posix.join(path.posix.dirname(file),m[1])));
 };
 for(const m of html.matchAll(/<script\b[^>]*src=["']\/admin\/([^"'?]+\.m?js)/g))visit('admin/public/'+m[1]);
 const source=[...files].flatMap(file=>sourceControls(read(file),file));
 return {static:staticControls(html,panels),source,files:Object.fromEntries(['admin/public/index.html',...files,...Object.keys(ignoredFiles)].sort().map(file=>[file,digest(read(file))])),excludedFiles};
}
export function verifyTrainingCoverage({overrides={},acceptSource=false,topics=controlTopics}={}){
 const current=collectAdminInventory(overrides),review=JSON.parse(fs.readFileSync(path.join(root,'scripts/training-audit/reviewed.json'),'utf8'));
 const errors=[],bindings=new Map();
 for(const t of topics){
  if(!t.title||!t.where||!t.target||!t.question||!t.options[t.answer])errors.push('Incomplete topic '+t.id);
  for(const c of t.controls){if(bindings.has(c.id))errors.push('Duplicate guidance '+c.id);bindings.set(c.id,{...c,topic:t.id});if(!c.label||c.how.length<25)errors.push('Missing field explanation '+c.id);}
 }
 const ids=new Set();
 for(const c of current.static){
  const id='static:'+c.id;if(ids.has(id))errors.push('Duplicate static control identity '+id);ids.add(id);
  if(!c.excluded){const b=bindings.get(id);if(!b)errors.push('Uncovered displayed HTML control '+id);else if(JSON.stringify(c.options)!==JSON.stringify(b.options))errors.push('Changed select choices '+id);if(b&&JSON.stringify(c.constraints)!==JSON.stringify(b.constraints||{}))errors.push('Changed field constraints '+id);}
 }
 const reviewed=new Map(review.source.map(c=>[c.id,c]));
 for(const c of current.source){
  const id='source:'+c.id;ids.add(id);const r=reviewed.get(c.id);
  if(!r)errors.push('Unreviewed source declaration '+c.id);
  else if(!r.excluded&&!bindings.has(id))errors.push('Uncovered source control '+c.id);
  if(r?.excluded&&bindings.has(id))errors.push('Excluded control also has guidance '+c.id);
  if(!acceptSource&&r?.signature!==c.signature)errors.push('Changed control declaration needs review '+c.id);
  if(!r?.excluded&&!['native-dialog','promptText','pickListByPrompt'].includes(c.kind)&&!c.code.includes('data-training-control')){
   // JS factories are tagged by their surrounding wrapper rather than their arguments.
   const code=overrides[c.file]??fs.readFileSync(path.join(root,c.file),'utf8');if(!code.includes(JSON.stringify(c.id)))errors.push('Missing stable runtime contract '+c.id);
  }
 }
 for(const id of bindings.keys())if(!ids.has(id))errors.push('Guidance refers to a removed control '+id);
 const stripped=current.static.map(({id,module,tag,label,selector,options,constraints,excluded})=>({id,module,tag,label,selector,options,constraints,excluded}));
 if(!acceptSource&&JSON.stringify(stripped)!==JSON.stringify(review.static))errors.push('HTML field inventory changed; review added/removed/renamed controls.');
 if(!acceptSource&&JSON.stringify(current.files)!==JSON.stringify(review.files))errors.push('Admin source changed since the field audit; review changes before accepting the source snapshot.');
 if(errors.length)throw Error(errors.join('\n'));
 return {...current,covered:bindings.size,topics:topics.length,review:{static:stripped,source:current.source.map(c=>({...reviewed.get(c.id),signature:c.signature})),files:current.files,excludedFiles:current.excludedFiles}};
}
export function coverageReport(result){
 const esc=s=>String(s).replaceAll('|','\\|').replaceAll('\n',' ');
 let out='# Admin field and control audit\n\nScope: the authenticated mailbox workspace and all currently reachable tabs, menus, record states, prompts and dialogs. Repeated rows, desktop/mobile mirrors and parameterized controls are documented as control families; this is not a count of church records. Read-only diagnostics and status explanations are included in the associated topics.\n\n';
 out+=`The audit maps **${result.covered} control declarations** to **${result.topics} reference topics**. These appear as eleven new Field reference lessons, alongside the existing exercises. Every field/control below has an individual explanation in the wizard. Knowledge completion does not certify every UI interaction.\n\n`;
 for(const t of controlTopics){out+='## '+t.title+'\n\nModule: '+t.module+'. Location: '+t.where+'.\n\n| Control | Guidance | Choices | Contract |\n| --- | --- | --- | --- |\n';for(const c of t.controls)out+=`| ${esc(c.label)} | ${esc(c.how)+(Object.keys(c.constraints||{}).length?' Constraints: '+esc(Object.entries(c.constraints).map(([k,v])=>k+(v?' = '+v:'')).join('; '))+'.':'')} | ${esc(c.options.map(o=>o.label+' = '+o.value).join('; '))} | ${esc(c.id)} |\n`;out+='\n';}
 out+='## Explicit exclusions\n\nHidden legacy definitions are retained in the inventory rather than counted as displayed settings. Re-enabling them requires new guidance and source review.\n\n| Declaration | Reason |\n| --- | --- |\n';
 for(const c of result.static.filter(c=>c.excluded))out+=`| ${esc(c.id)} | ${esc(c.excluded)} |\n`;
 for(const c of result.review.source.filter(c=>c.excluded))out+=`| ${esc(c.id)} | ${esc(c.excluded)} |\n`;
 for(const [file,reason]of Object.entries(result.excludedFiles))out+=`| ${esc(file)} | ${esc(reason)} |\n`;
 return out;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const acceptSource=process.argv.includes('--accept-reviewed-source');const result=verifyTrainingCoverage({acceptSource});
 if(!acceptSource&&fs.readFileSync(path.join(root,'docs/admin-control-audit.md'),'utf8').replaceAll('\r\n','\n')!==coverageReport(result))throw Error('The field audit documentation is stale.');
 if(acceptSource){fs.writeFileSync(path.join(root,'scripts/training-audit/reviewed.json'),JSON.stringify(result.review,null,2)+'\n');fs.writeFileSync(path.join(root,'docs/admin-control-audit.md'),coverageReport(result));}
 console.log(`Training field coverage: ${result.covered} declarations, ${result.topics} topics; ${result.static.filter(c=>c.excluded).length} hidden/decorative HTML definitions explicitly excluded.`);
}
