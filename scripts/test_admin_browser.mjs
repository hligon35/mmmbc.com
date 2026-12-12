// Full browser interactions against isolated, in-memory SQLite stores. The
// email provider is always mocked; this never connects to production bindings.
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import worker from '../src/worker-admin-api-wrapper.js';
import { workspaceEnv } from '../src/test-support/workspace-db.mjs';

const env=workspaceEnv();
env.GALLERY_BUCKET={get:async()=>null,put:async()=>{},list:async()=>({objects:[],truncated:false})};
let acceptedEmails=0,failList=false;
const originalFetch=globalThis.fetch;
globalThis.fetch=async(url,options)=>{
  if(String(url).startsWith('https://api.resend.com/')){
    assert.equal(env.RESEND_API_KEY,'mock');acceptedEmails++;
    return Response.json({id:'mock-provider-'+acceptedEmails});
  }
  return originalFetch(url,options);
};
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
env.ASSETS={async fetch(request){
  const url=new URL(request.url);let pathname=url.pathname;
  if(pathname==='/admin'||pathname==='/admin/')pathname='/admin/index.html';
  const filename=path.resolve('cf_site','.'+pathname);
  if(!filename.startsWith(path.resolve('cf_site')+path.sep))return new Response('Forbidden',{status:403});
  try{return new Response(await fs.readFile(filename),{headers:{'Content-Type':types[path.extname(filename)]||'text/plain'}});}catch{return new Response('Missing asset',{status:404});}
}};
const server=http.createServer(async(incoming,outgoing)=>{
  try {
    let body='';for await(const chunk of incoming)body+=chunk;
    const url='http://127.0.0.1:'+server.address().port+incoming.url;
    const request=new Request(url,{method:incoming.method,headers:incoming.headers,...(!['GET','HEAD'].includes(incoming.method)?{body}: {})});
    const response=failList&&incoming.url.startsWith('/api/gallery')?Response.json({error:'Mock list failure'},{status:503}):await worker.fetch(request,env,{waitUntil:()=>{}});
    outgoing.writeHead(response.status,Object.fromEntries(response.headers));outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch(error){console.error(error);outgoing.writeHead(500);outgoing.end(String(error));}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
const args=process.env.PLAYWRIGHT_EXECUTABLE_PATH?['--no-sandbox','--disable-gpu','--disable-software-rasterizer','--no-zygote','--single-process']:[];
const executablePath=process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined;
const browser=await chromium.launch({headless:true,executablePath,args});
const context=await browser.newContext({viewport:{width:1440,height:960}});
const page=await context.newPage(),errors=[];
page.setDefaultTimeout(10000);
page.on('pageerror',error=>errors.push(error.message));
page.on('dialog',dialog=>dialog.accept());
await page.route('https://fonts.googleapis.com/**',route=>route.fulfill({contentType:'text/css',body:''}));
await page.route('https://fonts.gstatic.com/**',route=>route.abort());
const check=async(label,action)=>{await action();console.log('PASS '+label);};
let apiRequests=[];
page.on('request',request=>{const url=new URL(request.url());if(url.pathname.startsWith('/api/'))apiRequests.push(url.pathname);});
const menu=page.getByRole('button',{name:'Menu',exact:true});
const link=id=>page.locator('#workspaceDrawer [data-module="'+id+'"]');
const views={
  mail:'.ws-list-head',rentals:'.ws-list-head',calendar:'.ws-calendar',reports:'.ws-report-section',
  announcements:'#tab-content',directory:'#tab-directory',newsletter:'#tab-newsletter',
  photos:'#tab-photos',access:'#tab-settings',settings:'#tab-support'
};
const expectSection=async id=>{
  await page.locator(views[id]).first().waitFor();
  assert.equal(await link(id).getAttribute('aria-current'),'page',id);
};
const openSection=async id=>{
  await page.goto(origin+'/admin/'+id);
  await expectSection(id);
  await page.waitForLoadState('networkidle');
};
const countApi=prefix=>apiRequests.filter(p=>p.startsWith(prefix)).length;
try {
  await page.goto(origin+'/admin/');
  await page.locator('#dashboardCard:not([hidden])').waitFor();
  await expectSection('mail');
  await page.waitForLoadState('networkidle');
  await check('mailbox workspace boots as the primary admin without runtime errors',async()=>{
    assert.equal(await page.evaluate(()=>window.MMWorkspaceEnabled),true);
    assert.equal(await page.locator('.ws-shell').count(),1);
    assert.equal(await page.locator('script[src*="workspace/shell.mjs"]').count(),1);
    assert.equal(await page.locator('#adminLayoutRefinementStyles').count(),1);
    assert.deepEqual(errors,[]);
  });
  await check('served assets match the deployment fingerprint',async()=>{
    const info=await page.evaluate(async()=> (await fetch('/api/build-info')).json());
    assert.equal(info.adminBuild.layout,'mailbox-workspace');
    assert.equal(info.adminBuild.fingerprint,await page.locator('meta[name="mmmbc-admin-build"]').getAttribute('content'));
    const entryAssets=await page.locator('script[src^="/admin/"],link[rel=stylesheet][href^="/admin/"]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('src')||n.getAttribute('href')));
    assert.ok(entryAssets.length>=6);
    assert.ok(entryAssets.every(url=>/\?v=[a-f0-9]{14}$/.test(url)));
  });
  await check('operational sections remain reachable and disabled profiles stay hidden',async()=>{
    for(const id of Object.keys(views))await openSection(id);
    assert.equal(await link('profiles').count(),0);
    assert.equal(await page.locator('#tab-ministries').isVisible(),false);
    assert.equal(await page.locator('#tab-finances').count(),0);
    assert.equal(await page.locator('#tab-site-editor').count(),0);
    assert.deepEqual(errors,[]);
  });
  await check('one navigation click activates and loads only the selected section',async()=>{
    await openSection('mail');
    await page.evaluate(()=>{window.__activations=[];window.addEventListener('workspace:navigated',e=>window.__activations.push(e.detail.module));});
    apiRequests=[];
    await link('announcements').click();
    await expectSection('announcements');
    await page.waitForLoadState('networkidle');
    assert.deepEqual(await page.evaluate(()=>window.__activations),['announcements']);
    assert.equal(countApi('/api/announcements'),1);
    assert.equal(countApi('/api/bulletins'),1);
    assert.equal(countApi('/api/events'),1);
    for(const unrelated of ['/api/me','/api/csrf','/api/gallery','/api/admin/mail','/api/subscribers','/api/newsletter','/api/dashboard'])assert.equal(countApi(unrelated),0,unrelated+' was requested');
    apiRequests=[];await link('announcements').click();
    await page.waitForLoadState('networkidle');
    assert.equal(apiRequests.length,0,'re-selecting the active panel must not reload');
  });
  await check('Back and Forward preserve unsaved values without session reloads',async()=>{
    const title=page.locator('#announceForm input').first();
    await title.fill('Unsaved announcement');
    await link('settings').click();await expectSection('settings');
    apiRequests=[];
    await page.goBack();await expectSection('announcements');
    assert.equal(await title.inputValue(),'Unsaved announcement');
    await page.goForward();await expectSection('settings');
    assert.equal(countApi('/api/me'),0);assert.equal(countApi('/api/csrf'),0);
  });
  await check('Manage church events opens the legacy event editor without runtime errors',async()=>{
    await page.goto(origin+'/admin/calendar');
    await page.locator('.ws-module').filter({hasText:'Calendar / Schedule'}).waitFor();
    await page.getByRole('button',{name:'Manage church events',exact:true}).click();
    await page.locator('#tab-content .contentEventsSplit__pane--events').waitFor();
    await page.waitForLoadState('networkidle');
    assert.equal(await page.locator('#eventsPrintMenu').count(),1);
    assert.equal(await page.locator('#printEventsGroupTitle option').count()>0,true);
    assert.equal(await page.locator('#printEventId option').count()>0,true);
    assert.deepEqual(errors,[]);
  });

  await check('modular finance workflow records, reviews, and reports inside the mailbox shell',async()=>{
    await page.goto(origin+'/admin/finances');
    await page.locator('.ws-finance-recorder').waitFor();
    await page.getByRole('tab',{name:'Record Money',exact:true}).waitFor();
    await page.locator('.ws-finance-visual').filter({hasText:'Income vs Expenses'}).waitFor();

    await page.getByRole('button',{name:'Continue',exact:true}).click();
    await page.locator('.ws-finance-wizard-panel').getByLabel('Category').selectOption('Offering');
    await page.locator('.ws-finance-wizard-panel').getByLabel('Fund').selectOption('General Fund');
    await page.locator('.ws-finance-wizard-panel').getByLabel('Amount').fill('42.50');
    await page.getByRole('button',{name:'Continue',exact:true}).click();
    await page.getByRole('button',{name:'Review Entry',exact:true}).click();
    await page.getByRole('button',{name:'Save Entry',exact:true}).click();
    await page.locator('.ws-finance-saved').filter({hasText:'$42.50'}).waitFor();
    assert.equal(env.DB.sqlite.prepare("SELECT amount_cents FROM finance_entries ORDER BY created_at DESC LIMIT 1").get().amount_cents,4250);

    await page.getByRole('tab',{name:'Review Transactions',exact:true}).click();
    await page.locator('.ws-finance-review-view').waitFor();
    await page.locator('.ws-finance-table').filter({hasText:'Offering'}).waitFor();
    await page.getByLabel('Search transactions').fill('Offering');
    await page.getByLabel('Search transactions').press('Enter');
    await page.locator('.ws-finance-table tbody tr').first().waitFor();

    await page.getByRole('tab',{name:'Reports & Printing',exact:true}).click();
    await page.locator('.ws-finance-reports').waitFor();
    const moneyFlow=page.locator('[data-finance-chart="money-flow"]');
    const givingBreakdown=page.locator('[data-finance-chart="giving-breakdown"]');
    await moneyFlow.filter({hasText:'Money Flow'}).waitFor();
    await givingBreakdown.filter({hasText:'Giving Breakdown'}).waitFor();
    await moneyFlow.filter({hasText:'$42.50'}).waitFor();
    assert.match(await moneyFlow.locator('.ws-finance-donut').getAttribute('aria-label'),/Money Flow.*\$42\.50.*\$0\.00/i);
    assert.equal(await givingBreakdown.getByText('This Week',{exact:true}).count(),1);
    assert.equal(await page.locator('.ws-shell').count(),1);
    assert.deepEqual(errors,[]);
  });

  await check('historical hashes resolve to current sections and survive reload',async()=>{
    for(const [hash,id] of [['events','calendar'],['submissions','mail'],['settings','access'],['support','settings'],['content','announcements']]){
      await page.goto(origin+'/admin/#'+hash);
      await expectSection(id);
      await page.waitForURL(origin+'/admin/'+id);
      await page.reload();await expectSection(id);
      assert.equal(await page.locator('.ws-shell').count(),1);
    }
    await openSection('rentals');
    assert.equal(await page.locator('.ws-message').count(),3);
    assert.equal(await page.locator('.ws-message').filter({hasText:'Ada Brown'}).count(),0);
  });
  await check('more than 300 submissions page on the server and rapid searches never show stale results',async()=>{
    const sql=env.SITE_DB.sqlite,insert=sql.prepare('INSERT INTO contact_messages(id,name,email,subject,message,created_at) VALUES(?,?,?,?,?,?)');
    sql.exec('BEGIN');
    for(let i=0;i<354;i++)insert.run('bulk-'+i,'Sender '+i,'sender'+i+'@example.com',i===5?'L'+'ong subject '.repeat(40):'Subject '+i,'Body '+i,new Date(Date.UTC(2026,0,1,0,0,i)).toISOString());
    sql.exec('COMMIT');
    await openSection('mail');
    const rows=page.locator('.ws-message'),pager=page.locator('.ws-pager');
    await page.locator('.ws-list-head').filter({hasText:'358 conversations'}).waitFor();
    assert.equal(await rows.count(),40);
    await pager.getByRole('button',{name:'Next',exact:true}).click();
    await pager.filter({hasText:'Page 2 of 9'}).waitFor();
    const search=page.getByLabel('Search conversations',{exact:true});
    await search.pressSequentially('Sender 353',{delay:5});
    await rows.filter({hasText:'Sender 353'}).waitFor();
    assert.equal(await rows.count(),1);
    await search.fill('');
    await pager.filter({hasText:'Page 1 of 9'}).waitFor();
  });
  await check('large galleries load one bounded page at a time',async()=>{
    const sql=env.DB.sqlite,insert=sql.prepare('INSERT INTO gallery_items(id,album,label,tags_json,file_key,thumb_key,original_name,created_at,position) VALUES(?,?,?,?,?,?,?,?,?)');
    sql.exec('BEGIN');
    for(let i=0;i<1200;i++)insert.run('bg'+i,i%2?'Easter':'Choir','Label '+i,'[]','k'+i+'.jpg',null,'img'+i+'.jpg',new Date(Date.UTC(2026,0,1,0,0,i)).toISOString(),i);
    sql.exec('COMMIT');
    const sizes=[];
    const onResponse=async response=>{const url=new URL(response.url());if(url.pathname==='/api/gallery'&&response.request().method()==='GET')sizes.push((await response.json()).items.length);};
    page.on('response',onResponse);
    await openSection('photos');
    await page.locator('#photoPageInfo').filter({hasText:'1200 photo'}).waitFor();
    page.off('response',onResponse);
    assert.ok(sizes.length>0&&sizes.every(n=>n<=200),'gallery list must be bounded: '+sizes);
    assert.ok(await page.locator('#photoGrid > *').count()<=200);
  });
  await check('long content does not overflow desktop, tablet, or phone layouts',async()=>{
    for(const [width,height] of [[1440,960],[1024,768],[820,1180],[768,1024],[430,932],[390,844],[360,800],[320,568]]){
      await page.setViewportSize({width,height});
      for(const id of ['mail','announcements','photos']){
        await openSection(id);
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
        assert.ok(overflow<=1,id+' overflows by '+overflow+'px at '+width);
      }
    }
    await page.setViewportSize({width:1440,height:960});
  });
  await check('toasts are dismissible and last about five seconds',async()=>{
    await page.evaluate(()=>showToast('Saved for testing'));
    const toast=page.locator('.toast').filter({hasText:'Saved for testing'});
    await toast.waitFor();
    await toast.locator('.toast__dismiss').click();
    await toast.waitFor({state:'detached'});
    assert.equal(await page.evaluate(()=>TOAST_DEFAULT_MS),5000);
  });
  await check('individual API failure does not replace the admin or disconnect navigation',async()=>{
    failList=true;await openSection('photos');
    await page.locator('.ws-toast.ws-error').waitFor();
    await link('announcements').click();await expectSection('announcements');
    await link('mail').click();await expectSection('mail');failList=false;
  });
  await check('phone menu and current layout remain usable',async()=>{
    await page.setViewportSize({width:390,height:844});
    await menu.click();
    assert.equal(await menu.getAttribute('aria-expanded'),'true');
    await link('announcements').click();
    await expectSection('announcements');
    assert.equal(await menu.getAttribute('aria-expanded'),'false');
    assert.equal(await page.locator('#adminLayoutRefinementStyles').count(),1);
    assert.equal(await page.locator('.ws-shell').count(),1);
    assert.deepEqual(errors,[]);
  });
  assert.equal(acceptedEmails,0,'No email sent during deployment verification');
  console.log('Mailbox workspace browser verification passed.');
}finally{
  await browser.close();await new Promise(resolve=>server.close(resolve));globalThis.fetch=originalFetch;
}
