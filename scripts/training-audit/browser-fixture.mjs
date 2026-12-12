import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from 'playwright';
import {generateKeyPair,SignJWT} from 'jose';
import worker from '../../src/worker-admin-api-wrapper.js';
import {workspaceEnv} from '../../src/test-support/workspace-db.mjs';
export async function coverageBrowser(){
 const env=workspaceEnv(),origin='https://mmmbc-preview.hligon.workers.dev';
 const keys=await generateKeyPair('RS256'),issuer='https://test.cloudflareaccess.com',aud='control-audit';
 Object.assign(env,{ENVIRONMENT:'preview',TRAINING_ENABLED:'true',DEV_BYPASS_AUTH:'false',CANONICAL_HOST:new URL(origin).hostname,PUBLIC_SITE_URL:origin,CF_ACCESS_TEAM_DOMAIN:issuer,CF_ACCESS_AUD:aud,__ACCESS_JWKS:keys.publicKey});
 const token=await new SignJWT({email:'tester@example.com'}).setProtectedHeader({alg:'RS256'}).setIssuer(issuer).setAudience(aud).setIssuedAt().setExpirationTime('1h').sign(keys.privateKey);
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==','base64');
 env.GALLERY_BUCKET={head:async()=>({size:png.length}),get:async()=>({body:png,size:png.length,httpMetadata:{contentType:'image/png'},writeHttpMetadata:h=>h.set('Content-Type','image/png')}),delete:async()=>{},put:async()=>{},list:async()=>({objects:[{key:'gallery/audit.png',size:png.length,uploaded:new Date(),etag:'audit'}],delimitedPrefixes:['gallery/audit/'],truncated:false})};
 const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
 env.ASSETS={async fetch(request){let pathname=new URL(request.url).pathname;if(pathname==='/admin'||pathname==='/admin/')pathname='/admin/index.html';const filename=path.resolve('cf_site','.'+pathname);if(!filename.startsWith(path.resolve('cf_site')+path.sep))return new Response('Forbidden',{status:403});try{return new Response(await fs.readFile(filename),{headers:{'Content-Type':types[path.extname(filename)]||'text/plain'}});}catch{return new Response('Missing',{status:404});}}};
 const api=async(path,options={})=>worker.fetch(new Request(origin+path,{...options,headers:{'Cf-Access-Jwt-Assertion':token,'Content-Type':'application/json',...options.headers}}),env,{waitUntil:p=>p.catch(()=>{})});
 const started=await(await api('/api/admin/training/start',{method:'POST',body:'{}'})).json();
 const time=new Date().toISOString(),future=new Date(Date.now()+86400000*7).toISOString();
 const insert=(table,row)=>env.DB.sqlite.prepare(`INSERT INTO ${table}(${Object.keys(row).join(',')}) VALUES(${Object.keys(row).map(()=>'?').join(',')})`).run(...Object.values(row));
 for(let i=0;i<2;i++){
  insert('gallery_items',{id:'audit-photo-'+i,album:'Audit synthetic',label:'Audit image '+i,file_key:'gallery/audit'+i+'.png',created_at:time,is_hidden:i});
  insert('events',{id:'audit-event-'+i,title:'Audit Event',event_date:future.slice(0,10),event_time:'10:00',created_at:time,updated_at:time});
  insert('announcements',{id:'audit-ann-'+i,title:'Audit announcement '+i,body:'Fictional audit',created_at:time,expires_at:i?null:future});
  insert('finance_entries',{id:'audit-finance-'+i,entry_date:time.slice(0,10),type:i?'expense':'income',party:'Audit fictional',category:'Tithes',fund:'General',method:'Cash',memo:'Audit fixture',amount_cents:2500,created_at:time,updated_at:time});
 }
 insert('finance_entry_state',{entry_id:'audit-finance-1',status:'voided',void_reason:'Audit fixture',updated_at:time});
 insert('bulletins',{id:'audit-bulletin',title:'Audit bulletin',file_key:'gallery/audit.pdf',starts_at:time,ends_at:future,created_at:time});
 for(const status of ['draft','scheduled','sent'])insert('newsletter_records',{id:'audit-newsletter-'+status,subject:'Audit '+status,message:'Fictional audit',status,emails:'[]',created_at:time,updated_at:time,schedule_date:future.slice(0,10),schedule_time:'10:00',schedule_timezone:'America/Chicago'});
 insert('directory_groups',{id:'audit-group',name:'Audit Group',category:'ministry',description:'Fictional audit',status:'active',created_at:time,updated_at:time});
 insert('newsletter_lists',{id:'audit-list',name:'Audit List',status:'active',created_at:time,updated_at:time});
 for(const status of ['active','pending','suspended','revoked'])insert('admin_users',{id:'audit-user-'+status,email:status+'@example.com',full_name:'Audit '+status,role:'auditor',status,invited_at:time,created_at:time,updated_at:time});
 const browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE_PATH?{executablePath:process.env.BROWSER_EXECUTABLE_PATH}:{channel:'chrome'})}),context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'}),page=await context.newPage(),errors=[],requests=[];
 page.setDefaultTimeout(8000);page.on('pageerror',e=>errors.push(e.message));
 const originalFetch=globalThis.fetch;globalThis.fetch=async()=>{throw Error('External network is blocked by the control-audit fixture.');};
 await context.route('**/*',async route=>{const req=route.request(),url=new URL(req.url());requests.push(url.pathname);if(url.origin!==origin)return route.abort();try{const response=await worker.fetch(new Request(req.url(),{method:req.method(),headers:{...req.headers(),'Cf-Access-Jwt-Assertion':token},...(!['GET','HEAD'].includes(req.method())?{body:req.postDataBuffer()||''}:{})}),env,{waitUntil:p=>p.catch(()=>{})});await route.fulfill({status:response.status,headers:Object.fromEntries(response.headers),body:Buffer.from(await response.arrayBuffer())});}catch(e){await route.fulfill({status:500,body:String(e)});}});
 return {env,page,context,origin,errors,requests,started,api,close:async()=>{await browser.close();env.DB.sqlite.close();globalThis.fetch=originalFetch;}};
}
