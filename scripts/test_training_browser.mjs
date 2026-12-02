import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {trainingLessons} from '../admin/public/workspace/training-lessons.mjs';
const session={id:'22222222-2222-4222-8222-222222222222',started_at:new Date().toISOString()};
let checks=0,progress={};
const server=createServer(async(req,res)=>{
 if(req.url.startsWith('/api/admin/training')){
  let body='';for await(const c of req)body+=c;
  res.setHeader('Content-Type','application/json');
  if(req.url.endsWith('/check')){
   checks++;const step=JSON.parse(body).step;
   if(checks===1)return res.end(JSON.stringify({ok:false,message:'Your inquiry is not starred yet.',progress}));
   progress={mail:step+1};return res.end(JSON.stringify({ok:true,message:'Saved conversation state verified.',progress}));
  }
  return res.end(JSON.stringify({enabled:true,session,progress,lessons:trainingLessons(session,['submissions.manage'])}));
 }
 if(req.url.startsWith('/workspace/')){
  try{res.setHeader('Content-Type',req.url.endsWith('.css')?'text/css':'application/javascript');res.end(await readFile(new URL('../admin/public'+req.url,import.meta.url)));}catch{res.statusCode=404;res.end();}return;
 }
 res.setHeader('Content-Type','text/html');res.end(`<!doctype html><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="/workspace/workspace.css"><div class="ws-shell" id="shell"><main class="ws-canvas" id="workspaceCanvas"><h1>Mailbox</h1><div class="ws-reader-toolbar">Message actions</div></main></div><script type="module">import {mountTraining} from '/workspace/training.mjs';await mountTraining(document.getElementById('shell'),{navigate:async()=>{window.opened=true;}});</script>`);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE_PATH?{executablePath:process.env.BROWSER_EXECUTABLE_PATH}:{})});
try{
 const page=await browser.newPage({viewport:{width:1280,height:850}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.getByRole('button',{name:'Start / Resume Training'}).click();
 assert.equal(await page.getByRole('option').count(),2);
 await page.getByRole('button',{name:'Open practice screen'}).click();assert.equal(await page.evaluate(()=>window.opened),true);
 await page.getByRole('button',{name:'Show hint'}).click();
 await page.getByRole('region',{name:'Training hint'}).waitFor();
 assert.equal(await page.getByRole('button',{name:'Hide hint'}).getAttribute('title'),'Hide hint');
 await page.getByRole('button',{name:'Hide hint'}).click();
 await page.getByRole('button',{name:'Check my work',exact:true}).click();
 await page.getByRole('alert').filter({hasText:'not starred'}).waitFor();
 assert.match(await page.locator('.ws-training').innerText(),/Step 1 of 3/);
 await page.getByRole('button',{name:'Try again'}).click();
 await page.getByRole('heading',{name:'Archive the inquiry'}).waitFor();
 await page.getByRole('button',{name:'Minimize training'}).click();
 assert.equal(await page.getByRole('heading',{name:'Archive the inquiry'}).count(),0);
 await page.getByRole('button',{name:'Reopen training'}).click();
 await page.getByRole('heading',{name:'Archive the inquiry'}).waitFor();
 await page.setViewportSize({width:390,height:844});
 const box=await page.locator('.ws-training').boundingBox();assert.ok(box.x>=0&&box.x+box.width<=390&&box.height<=844*.43);
 await page.reload();await page.getByRole('button',{name:'Start / Resume Training'}).click();
 await page.getByRole('heading',{name:'Archive the inquiry'}).waitFor();

 await page.evaluate(()=>window.dispatchEvent(new CustomEvent('workspace:navigated',{detail:{module:'rentals'}})));
 await page.getByRole('heading',{name:'Check the schedule and decline a conflict'}).waitFor();
 assert.equal(await page.getByRole('button',{name:'Minimize training'}).getAttribute('title'),'Minimize training');
 await page.getByRole('button',{name:'Minimize training'}).click();
 await page.evaluate(()=>window.dispatchEvent(new CustomEvent('workspace:navigated',{detail:{module:'mail'}})));
 await page.getByRole('button',{name:'Reopen training'}).click();
 await page.getByRole('heading',{name:'Archive the inquiry'}).waitFor();
 await page.evaluate(()=>window.dispatchEvent(new CustomEvent('workspace:navigated',{detail:{module:'reports'}})));
 await page.getByText('There is no starter lesson for this page yet.',{exact:false}).waitFor();
 assert.deepEqual(errors,[]);console.log('Training panel: role-filtered lessons, corrective feedback, progression, pause/resume, reload persistence, and mobile bounds passed.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
