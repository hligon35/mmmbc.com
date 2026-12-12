import {parse} from 'acorn';
import {createHash} from 'node:crypto';
const tags=new Set(['input','select','textarea','button','a','summary']);
const voids=new Set(['input','img','meta','link','br','hr','source','area','base','embed','wbr']);
const decode=s=>s.replace(/&(?:amp|quot|lt|gt|#39|nbsp);/g,m=>({'&amp;':'&','&quot;':'"','&lt;':'<','&gt;':'>','&#39;':"'",'&nbsp;':' '})[m]);
const compact=s=>decode(s).replace(/\s+/g,' ').trim();
const scopeIds={'tab-directory':'directory','tab-photos':'photos','tab-content':'announcements','tab-events':'calendar','tab-newsletter':'newsletter','tab-support':'settings','tab-settings':'access','settingsRolesDialog':'access','settingsConfirmDialog':'access'};
export function staticControls(html,panels={}){
 const root={children:[],attrs:{}},stack=[root],nodes=[];
 for(const m of html.matchAll(/<!--[\s\S]*?-->|<![^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+/g)){
  const raw=m[0];if(raw.startsWith('<!--')||raw.startsWith('<!'))continue;
  if(raw.startsWith('</')){const tag=raw.slice(2).match(/^\w+/)?.[0].toLowerCase();const at=stack.findLastIndex(n=>n.tag===tag);if(at>0)stack.length=at;continue;}
  if(!raw.startsWith('<')){stack.at(-1).children.push({text:raw});continue;}
  const tag=raw.slice(1).match(/^[\w-]+/)[0].toLowerCase(),attrs={};
  for(const a of raw.slice(tag.length+1,-1).matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))attrs[a[1]]=decode(a[2]??a[3]??a[4]??'');
  const node={tag,attrs,children:[],parent:stack.at(-1),start:m.index,opening:raw};node.parent.children.push(node);nodes.push(node);
  if(!voids.has(tag)&&!raw.endsWith('/>'))stack.push(node);
 }
 const text=n=>n.text??(n.attrs?.class?.includes('material-icons')?'':(n.children||[]).map(text).join(' '));
 const ownText=n=>(n.children||[]).filter(n=>!tags.has(n.tag)).map(text).join(' ');
 return nodes.filter(n=>tags.has(n.tag)&&n.attrs.type!=='hidden').map(n=>{
  const ancestors=[];for(let p=n;p;p=p.parent)ancestors.push(p);
  const module=ancestors.map(n=>({...scopeIds,...panels})[n.attrs.id]).find(Boolean)||(n.attrs.id==='adminSkipLink'?'global':undefined);
  const labelNode=ancestors.find(n=>n.tag==='label')||(n.attrs.id?nodes.find(x=>x.tag==='label'&&x.attrs.for===n.attrs.id):null);
  const label=compact(n.attrs['aria-label']||n.attrs.title||(labelNode?ownText(labelNode):text(n))||n.attrs.name||n.attrs.id||n.tag);
  const parentId=ancestors.slice(1).find(n=>n.attrs.id)?.attrs.id;
  const selector=n.attrs.id?'#'+n.attrs.id:n.attrs['data-training-control']?'[data-training-control="'+n.attrs['data-training-control']+'"]':parentId&&n.attrs.name?'#'+parentId+' [name="'+n.attrs.name+'"]'+(n.attrs.value?'[value="'+n.attrs.value+'"]':''):null;
  let excluded=!module?'Not mounted in the authenticated workspace':null;
  if(n.attrs['aria-hidden']==='true'&&n.attrs.tabindex==='-1')excluded='Decorative, untabbable dialog backdrop; Close/Escape is documented';
  return {id:n.attrs.id||n.attrs['data-training-control']||[parentId,n.tag,n.attrs.name,n.attrs.value,label].filter(Boolean).join(':'),module,tag:n.tag,label,selector,constraints:Object.fromEntries(['required','min','max','minlength','maxlength','step','accept','multiple','pattern','readonly'].filter(key=>Object.hasOwn(n.attrs,key)).map(key=>[key,n.attrs[key]])),options:n.tag==='select'?n.children.filter(c=>c.tag==='option').map(c=>({value:c.attrs.value,label:compact(text(c))})):[],excluded,start:n.start,opening:n.opening};
 });
}
export function sourceControls(source,file){
 const ast=parse(source,{ecmaVersion:'latest',sourceType:'module',locations:true}),result=[],counts={};
 function walk(node,parents=[]){
  if(!node||typeof node!=='object')return;
  let kind,interaction;
  if(node.type==='CallExpression'){
   const callee=node.callee;
   if(callee.type==='MemberExpression'&&callee.property.name==='setAttribute'&&node.arguments[0]?.value==='role'&&node.arguments[1]?.value==='button'){kind='interaction';interaction={start:callee.object.start,end:callee.object.end};}
   if(callee.type==='Identifier'&&['button','baseButton','actionButton','actionIconButtonHtml','selectControl','askText','promptText','pickListByPrompt'].includes(callee.name))kind=callee.name;
   else if(callee.type==='Identifier'&&callee.name==='el'&&tags.has(node.arguments[0]?.value))kind=node.arguments[0].value;
   else if(callee.type==='MemberExpression'&&callee.object.name==='document'&&callee.property.name==='createElement'&&tags.has(node.arguments[0]?.value))kind=node.arguments[0].value;
   else if((callee.type==='Identifier'&&['prompt','confirm','confirmWrite'].includes(callee.name))||(callee.type==='MemberExpression'&&['prompt','confirm'].includes(callee.property.name)))kind='native-dialog';
  }
  if(kind){
   const fn=parents.findLast(n=>n.type==='FunctionDeclaration')?.id?.name||parents.findLast(n=>n.type==='MethodDefinition')?.key?.name||'module';
   const variable=parents.findLast(n=>n.type==='VariableDeclarator')?.id?.name||kind;
   const key=[file.replace('admin/public/',''),fn,variable,kind].join(':'),count=counts[key]=(counts[key]||0)+1;
   const code=source.slice(node.start,node.end),signature=createHash('sha256').update(code.replace(/\s+/g,' ')).digest('hex').slice(0,16);
   result.push({id:key+':'+count,file,function:fn,kind,line:node.loc.start.line,signature,interaction,start:node.start,end:node.end,code:code.length>320?code.slice(0,320)+'…':code});
  }
  for(const [key,value]of Object.entries(node)){if(['loc','start','end'].includes(key))continue;if(Array.isArray(value))for(const c of value)walk(c,[...parents,node]);else if(value&&typeof value==='object')walk(value,[...parents,node]);}
 }
 walk(ast);
 function contextWalk(node,fn='module') {
  if(!node||typeof node!=='object')return;
  if(node.type==='FunctionDeclaration')fn=node.id?.name||fn;
  if(node.type==='MethodDefinition')fn=node.key?.name||fn;
  if((node.type==='Literal'&&typeof node.value==='string')||node.type==='TemplateElement') {
   const raw=source.slice(node.start,node.end);
   // A template interpolation may split an opening tag before its closing >.
   for(const match of raw.matchAll(/<(input|select|textarea|button|a|summary)\b[^<\n]*/g)) {
    if(/type=["']hidden/.test(match[0]))continue;
    const code=match[0],key=[file.replace('admin/public/',''),fn,'html-'+match[1]].join(':');
    const count=counts[key]=(counts[key]||0)+1;
    result.push({id:key+':'+count,file,function:fn,kind:'html-'+match[1],
     start:node.start+match.index,end:node.start+match.index+match[1].length+1,
     line:source.slice(0,node.start+match.index).split('\n').length,
     signature:createHash('sha256').update(code.replaceAll('\r','')).digest('hex').slice(0,16),code:raw.slice(match.index,match.index+250)});
   }
  }
  for(const value of Object.values(node)) {
   if(Array.isArray(value))for(const child of value)contextWalk(child,fn);
   else if(value&&typeof value==='object')contextWalk(value,fn);
  }
 }
 contextWalk(ast);return result;
}

// Read mounted legacy panels from executable module definitions, never comments.
export function mountedPanels(source){
 const panels={};const ast=parse(source,{ecmaVersion:'latest',sourceType:'module'});
 function visit(node){
  if(!node||typeof node!=='object')return;
  if(node.type==='ObjectExpression'){
   const values=Object.fromEntries(node.properties.filter(p=>p.type==='Property'&&p.value.type==='Literal').map(p=>[p.key.name||p.key.value,p.value.value]));
   if(values.id&&values.panel)panels[values.panel]=values.id;
  }
  for(const value of Object.values(node)){if(Array.isArray(value))value.forEach(visit);else if(value&&typeof value==='object')visit(value);}
 }
 visit(ast);return panels;
}
