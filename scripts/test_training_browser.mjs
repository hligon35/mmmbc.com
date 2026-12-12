// A real browser against the authenticated preview Worker and migrated, isolated SQLite/R2.
// All requests are fulfilled locally; this script cannot contact the deployed site.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from 'playwright';
import {generateKeyPair,SignJWT} from 'jose';
import worker from '../src/worker-admin-api-wrapper.js';
import {workspaceEnv} from '../src/test-support/workspace-db.mjs';
const env=workspaceEnv(),origin='https://mmmbc-preview.hligon.workers.dev';
const keys=await generateKeyPair('RS256'),issuer='https://test.cloudflareaccess.com',aud='training-browser';
Object.assign(env,{ENVIRONMENT:'preview',TRAINING_ENABLED:'true',DEV_BYPASS_AUTH:'false',CANONICAL_HOST:new URL(origin).hostname,PUBLIC_SITE_URL:origin,CF_ACCESS_TEAM_DOMAIN:issuer,CF_ACCESS_AUD:aud,__ACCESS_JWKS:keys.publicKey});
const token=await new SignJWT({email:'tester@example.com'}).setProtectedHeader({alg:'RS256'}).setIssuer(issuer).setAudience(aud).setIssuedAt().setExpirationTime('1h').sign(keys.privateKey);
const objects=new Map();env.GALLERY_BUCKET={head:async key=>objects.get(key)||null,delete:async key=>objects.delete(key),put:async(key,value)=>objects.set(key,value),list:async()=>({objects:[],truncated:false})};
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
env.ASSETS={async fetch(request){
 let pathname=new URL(request.url).pathname;if(pathname==='/admin'||pathname==='/admin/')pathname='/admin/index.html';
 const filename=path.resolve('cf_site','.'+pathname);if(!filename.startsWith(path.resolve('cf_site')+path.sep))return new Response('Forbidden',{status:403});
 try{return new Response(await fs.readFile(filename),{headers:{'Content-Type':types[path.extname(filename)]||'text/plain'}});}catch{return new Response('Missing asset',{status:404});}
}};
const browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE_PATH?{executablePath:process.env.BROWSER_EXECUTABLE_PATH}:{channel:'chrome'})});
const context=await browser.newContext({viewport:{width:1440,height:960},reducedMotion:'reduce'}),page=await context.newPage(),errors=[];
page.setDefaultTimeout(12000);page.on('pageerror',e=>errors.push(e.message));
const requestedAssets=[];
let failRead=true,holdCheck=false,releaseCheck,checkArrived;
let checkStarted=new Promise(resolve=>checkArrived=resolve);
await context.route('**/*',async route=>{
 const req=route.request(),url=new URL(req.url());requestedAssets.push(url.pathname);
 if(url.origin!==origin)return route.abort();
 if(failRead&&url.pathname==='/api/admin/training'&&req.method()==='GET'){failRead=false;return route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({error:'Simulated unavailable training store'})});}
 try{
  const headers={...req.headers(),'Cf-Access-Jwt-Assertion':token};
  const request=new Request(req.url(),{method:req.method(),headers,...(!['GET','HEAD'].includes(req.method())?{body:req.postDataBuffer()||''}:{})});
  const response=await worker.fetch(request,env,{waitUntil:p=>p.catch(()=>{})});
  if(holdCheck&&url.pathname.endsWith('/training/check')){checkArrived();await new Promise(resolve=>releaseCheck=resolve);holdCheck=false;}
  await route.fulfill({status:response.status,headers:Object.fromEntries(response.headers),body:Buffer.from(await response.arrayBuffer())});
 }catch(error){console.error(error);await route.fulfill({status:500,body:String(error)});}
});
const panel=page.getByRole('complementary',{name:'Guided practice'}),button=name=>panel.getByRole('button',{name,exact:true});
const navigate=module=>page.evaluate(module=>window.MMWorkspace.navigate(module),module);
const check=async(label,fn)=>{await fn();console.log('PASS '+label);};
try{
 await page.goto(origin+'/admin/mail');
 await check('training unavailable is actionable and Retry restores saved state',async()=>{
  await button('Start / Resume Training').click();await panel.getByRole('heading',{name:'Training unavailable'}).waitFor();
  await page.waitForFunction(()=>document.querySelector('.ws-training').getAttribute('aria-busy')==='false');await button('Retry training').click();await button('Prepare practice records').click();
  await panel.getByRole('heading',{name:'Star your practice inquiry'}).waitFor();
 });
 await check('correct visible message control is highlighted with reduced motion',async()=>{
  await button('Open practice screen').click();await page.locator('[data-training-target="mail-star"].ws-training-target').waitFor();
  assert.equal(await page.locator('h1.ws-training-target').count(),0);
 });
 await check('radio answers, instruction scroll, stable DOM and keyboard focus survive hints and incorrect checks',async()=>{
  await panel.getByRole('combobox',{name:'Choose training lesson'}).selectOption('mail-controls');
  const answer=panel.getByRole('radio').first();await answer.check();
  await panel.getByText('Complete directions',{exact:true}).click();
  await page.evaluate(()=>{window.answerNode=document.querySelector('[name="training-answer"]');document.querySelector('.ws-training-instructions').scrollTop=180;window.lessonScroll=document.querySelector('.ws-training-instructions').scrollTop;});
  await button('Show hint').focus();await page.keyboard.press('Enter');
  assert.equal(await button('Hide hint').evaluate(n=>n===document.activeElement),true);
  assert.equal(await answer.isChecked(),true);
  assert.ok(await page.evaluate(()=>Math.abs(document.querySelector('.ws-training-instructions').scrollTop-window.lessonScroll)<2));
  assert.equal(await page.evaluate(()=>window.answerNode===document.querySelector('[name="training-answer"]')),true);
  await button('Hide hint').click();await button('Check my work').click();
  await panel.getByText('Review the directions and hint, then choose the best answer.',{exact:true}).waitFor();
  assert.equal(await answer.isChecked(),true);
  assert.equal(await button('Check my work').evaluate(n=>n===document.activeElement),true);
  await answer.focus();await button('Minimize training').click();await button('Reopen training').click();
  // Minimize/reopen restores the last wizard control (the minimize button when activated by pointer).
  assert.equal(await button('Minimize training').evaluate(n=>n===document.activeElement),true);
  await button('Show hint').focus();await page.getByRole('tooltip').filter({hasText:'Show hint'}).waitFor();
 });
 await check('delayed previous-lesson responses cannot replace the new lesson or its feedback',async()=>{
  holdCheck=true;await panel.getByRole('radio').nth(1).check();await button('Check my work').click();await checkStarted;
  await navigate('directory');await panel.getByRole('heading',{name:'Update your practice visitor'}).waitFor();releaseCheck();
  await page.waitForFunction(()=>document.querySelector('.ws-training').getAttribute('aria-busy')==='false');
  assert.equal(await panel.getByText('Knowledge check correct.',{exact:false}).count(),0);
  await panel.getByRole('heading',{name:'Update your practice visitor'}).waitFor();
 });
 await check('tab and dialog guidance does not submit or open forms automatically',async()=>{
  await button('Open practice screen').click();
  const search=page.locator('.ws-training-target');assert.ok(await search.count());
  await page.locator('#directoryContactsSearchDesktop').fill('TRAINING');
  await button('Move training to left').click();
  const record=page.locator('#directoryContactsTableBody').getByRole('button').first();await record.click();
  // The real modal remains operable; the floating wizard must not steal modal focus.
  const dialog=page.locator('dialog[open]');await dialog.waitFor();
  await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('dialog[open]'));await button('Move training to right').click();
 });
 await check('completed lessons can be reviewed without changing saved completion',async()=>{
  await navigate('mail');await panel.getByRole('combobox',{name:'Choose training lesson'}).selectOption('mail-controls');
  await panel.getByRole('radio').nth(1).check();await button('Check my work').click();
  await panel.getByRole('heading',{name:'Lesson complete'}).waitFor();
  const before=env.DB.sqlite.prepare('SELECT progress_json FROM training_sessions').get().progress_json;
  await panel.getByRole('button',{name:'Review lesson',exact:true}).click();
  await panel.getByRole('heading',{name:'Find and filter a message'}).waitFor();
  assert.equal(await button('Check my work').isVisible(),false);
  await panel.getByRole('button',{name:'Exit review',exact:true}).click();
  assert.equal(env.DB.sqlite.prepare('SELECT progress_json FROM training_sessions').get().progress_json,before);
 });
 await check('prerequisites are shown before dependent exercises and offer navigation',async()=>{
  await navigate('finances');await panel.getByRole('combobox',{name:'Choose training lesson'}).selectOption('finance-edit');
  await panel.getByRole('heading',{name:'Complete prerequisites first'}).waitFor();
  await panel.getByRole('button',{name:'Record sample income',exact:true}).click();
  await panel.getByRole('heading',{name:'Record sample income'}).waitFor();
 });
 await check('left/right preference persists across reload; overlay never changes admin width',async()=>{
  const before=await page.locator('#workspaceCanvas').boundingBox();await button('Move training to left').click();
  assert.equal(await panel.getAttribute('data-position'),'left');const after=await page.locator('#workspaceCanvas').boundingBox();assert.equal(before.width,after.width);
  await page.reload();await button('Start / Resume Training').click();assert.equal(await panel.getAttribute('data-position'),'left');
 });
 await check('desktop, tablet, mobile, landscape and short keyboard viewport keep actions reachable',async()=>{
  for(const [width,height]of [[1440,960],[820,1180],[390,844],[844,390],[390,300]]){
   await page.setViewportSize({width,height});
   const box=await panel.boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=width&&box.y+box.height<=height,JSON.stringify({width,height,box}));
   for(const name of ['Minimize training','Reload saved progress']){await button(name).scrollIntoViewIfNeeded();const b=await button(name).boundingBox();assert.ok(b.y>=0&&b.y+b.height<=height);}
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  await page.setViewportSize({width:1440,height:960});await fs.mkdir('artifacts/training',{recursive:true});await page.screenshot({path:'artifacts/training/desktop.png'});
  await page.setViewportSize({width:390,height:844});await page.screenshot({path:'artifacts/training/mobile.png'});
 });
 await check('reset confirmation cancels safely, then resets only this participant',async()=>{
  const before=env.DB.sqlite.prepare('SELECT progress_json FROM training_sessions').get().progress_json;
  page.once('dialog',dialog=>dialog.dismiss());await button('Replay / reset my practice').click();
  assert.equal(env.DB.sqlite.prepare('SELECT progress_json FROM training_sessions').get().progress_json,before);
  page.once('dialog',dialog=>dialog.accept());await button('Replay / reset my practice').click();
  await panel.getByText('Your practice was reset.',{exact:false}).waitFor();
  assert.equal(env.DB.sqlite.prepare('SELECT progress_json FROM training_sessions').get().progress_json,'{}');
 });
 assert.ok(!requestedAssets.some(p=>/training-(lessons|curriculum|control-reference|reference-lessons)\.mjs$/.test(p)));
 assert.deepEqual(errors,[]);console.log('Authenticated preview training browser checks passed.');
}catch(error){console.error('BROWSER STATE',await panel.innerText().catch(()=>''),errors);await fs.mkdir('artifacts/training',{recursive:true});await page.screenshot({path:'artifacts/training/failure.png'});throw error;}finally{await browser.close();env.DB.sqlite.close();}
