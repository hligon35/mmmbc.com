import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {controlTopics} from '../admin/public/workspace/training-control-reference.mjs';
import {ROLES} from '../src/admin-rbac.js';
import {modules,canOpen} from '../admin/public/workspace/modules.mjs';
import {coverageBrowser} from './training-audit/browser-fixture.mjs';
const fixture=await coverageBrowser(),{page,env,origin}=fixture,seen=new Set(),states=[];
const contracts=controlTopics.flatMap(t=>t.controls),ids=new Set(contracts.map(c=>c.id));
async function audit(label){
 const observed=await page.evaluate(contracts=>{
  const result=[];
  for(const n of document.querySelectorAll('button,input:not([type="hidden"]),select,textarea,a[href],summary,[role="button"],[role="tab"]')){
   if(n.closest('.ws-training,[inert]')||!n.getClientRects().length||getComputedStyle(n).visibility==='hidden'||n.getAttribute('aria-hidden')==='true')continue;
   const keys=[n.dataset.trainingControl&&'source:'+n.dataset.trainingControl,n.dataset.trainingControl&&'static:'+n.dataset.trainingControl,n.id&&'static:'+n.id].filter(Boolean);
   const matched=contracts.filter(c=>keys.includes(c.id)||(c.selector&&n.matches(c.selector)));
   result.push({ids:matched.map(c=>c.id),html:n.outerHTML.slice(0,350)});
  }return result;
 },contracts);
 const missing=observed.filter(c=>!c.ids.length);assert.deepEqual(missing,[],label+' has uncovered visible controls: '+JSON.stringify(missing));
 for(const c of observed)for(const id of c.ids)seen.add(id);states.push({label,controls:observed.length});console.log('PASS field coverage: '+label+' ('+observed.length+' visible controls)');
}
const navigate=async(module,params={})=>{await page.evaluate(({module,params})=>window.MMWorkspace.navigate(module,'',params),{module,params});};
const closeDialog=async()=>{await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('dialog[open]'));};
async function clickVisible(selector){await page.locator(selector).filter({visible:true}).first().click();}
try{
 await page.goto(origin+'/admin/mail');await page.locator('.ws-mailbox').waitFor();await audit('mail collection and workspace header');
 await page.evaluate(id=>window.MMWorkspace.navigate('mail','contact:train-'+id+'-inquiry'),fixture.started.session.id);await audit('assigned message actions');
 await page.locator('[data-training-target="mail-reply"]').click();await audit('compose fields and actions');await closeDialog();
 await navigate('rentals');await page.locator('.ws-message').first().click();await audit('rental decisions and complete form');
 await navigate('calendar');await audit('schedule and agenda');
 await navigate('calendar',{editEvents:true});await audit('event form and time picker');await page.locator('#eventsPrintMenu').evaluate(n=>n.open=true);await audit('event print scopes');
 await page.getByRole('button',{name:'Edit event',exact:true}).first().click();await audit('event edit fields');await page.getByRole('button',{name:'Cancel',exact:true}).filter({visible:true}).first().click();
 await navigate('directory');await audit('directory desktop filters and rows');
 await page.locator('#directoryAddContactBtn').click();await audit('full contact editor');await closeDialog();
 await page.locator('#directoryImportBtn').click();await audit('import dialog');await closeDialog();
 await page.locator('#directoryExportBtn').click();await audit('export scope choices');await closeDialog();
 await page.locator('#subTabBtn-directory-subscribers').click();await audit('subscriber filters and row actions');
 await page.locator('#subTabBtn-directory-groups').click();await audit('group and list actions');
 const prompts=[];
 async function prompted(button,answers){let index=0;const handler=async dialog=>{prompts.push(dialog.message());await dialog.accept(answers[index++]??'');};page.on('dialog',handler);try{await button.click();await page.waitForFunction(()=>document.getElementById('directoryGroupsList').textContent.includes('Audit prompted group'));}finally{page.off('dialog',handler);}assert.equal(index,answers.length);}
 await prompted(page.locator('#directoryAddGroupBtn'),['Audit prompted group','ministry','Practice group','active']);
 assert.deepEqual(prompts.slice(0,4),['Directory group name:','Group category:','Group description (optional):','Group status (active, inactive, archived):']);
 await audit('native group fields saved through actual prompt workflow');
 await navigate('photos');await audit('photo library and visibility');await page.locator('#advancedPhotoTools').evaluate(n=>n.open=true);await audit('photo storage tools');
 await page.getByRole('button',{name:'Edit photo',exact:true}).first().click({trial:true});
 await page.getByRole('button',{name:'View photo',exact:true}).first().click();await audit('photo preview dialog');await closeDialog();
 await navigate('announcements');await audit('announcement form and records');await page.getByRole('button',{name:'Edit announcement',exact:true}).first().click();await audit('announcement editing including unsupported start field');await page.getByRole('button',{name:'Cancel',exact:true}).filter({visible:true}).first().click();
 await page.locator('#subTabBtn-content-bulletins').click();await audit('bulletin file, timing and matching announcement');await page.getByRole('button',{name:'Edit bulletin',exact:true}).first().click();await audit('bulletin editing');await page.getByRole('button',{name:'Cancel',exact:true}).filter({visible:true}).first().click();
 await navigate('newsletter');await audit('newsletter recipients, eight sections and schedule');await page.locator('#newsletterRecordsToggle').click();for(const tab of ['Drafts','Scheduled','History']){await page.locator('#newsletterRecordsTab'+tab).click();await audit('newsletter '+tab+' record actions');}
 await navigate('reports');await audit('operational reports');
 await navigate('access');await audit('accounts in each lifecycle state');await page.locator('#settingsRolesBtn').click();await audit('role permission matrix');await closeDialog();
 await page.locator('[data-training-control="admin.js:renderSettingsUsers:button:button:1"]').filter({hasText:'Suspend'}).first().click();await audit('account change confirmation');await page.locator('#settingsConfirmCancelBtn').click();
 await navigate('settings');await audit('appearance, diagnostics and support');
 await navigate('finances');await audit('finance type and step controls');await page.getByRole('button',{name:'Continue',exact:true}).click();await audit('finance details');
 await page.getByRole('button',{name:'Manage Categories & Funds',exact:true}).click();await audit('category/fund editor');await closeDialog();
 await page.locator('.ws-finance-wizard input[type="number"]').fill('25');await page.locator('.ws-finance-wizard select').nth(0).selectOption({index:1});await page.locator('.ws-finance-wizard select').nth(1).selectOption({index:1});await page.getByRole('button',{name:'Continue',exact:true}).click();await audit('finance payment fields');await page.getByRole('button',{name:'Review Entry',exact:true}).click();await audit('finance review before save');
 await page.locator('[data-finance-tab="review"]').click();await page.getByRole('button',{name:'Discard',exact:true}).click();await audit('finance transaction history');await page.locator('.ws-finance-filters').evaluate(n=>n.open=true);await audit('finance date and category filters');
 await page.getByRole('button',{name:'Void',exact:true}).filter({visible:true}).filter({hasNot:page.locator('[disabled]')}).first().click();await audit('void reason and confirmation');await closeDialog();
 await page.locator('[data-finance-tab="reports"]').click();await audit('finance report period and exports');await page.getByRole('button',{name:'Print Selected Receipts',exact:true}).click();await audit('receipt picker');await closeDialog();
 await page.locator('[data-finance-tab="zeffy"]').click();await audit('Zeffy disabled preview connection, filters and paging');
 for(const [width,height]of [[390,844],[844,390]]){await page.setViewportSize({width,height});await navigate('directory');await page.locator('#directoryContactsFiltersDrawer').evaluate(n=>n.open=true);await audit('directory responsive '+width+'x'+height);await navigate('finances');await page.locator('[data-finance-tab="review"]').click();await audit('finance responsive history '+width+'x'+height);}
 await page.setViewportSize({width:1440,height:1000});
 for(const role of Object.values(ROLES)){
  env.DB.sqlite.prepare("UPDATE admin_users SET role=? WHERE id='tester'").run(role.key);await page.reload();await page.waitForFunction(()=>window.MMWorkspace?.navigate);const allowed=modules.filter(m=>canOpen(m,role.permissions));for(const m of allowed){await navigate(m.id);await audit(role.key+' '+m.id);}
 }
 env.DB.sqlite.prepare("UPDATE admin_users SET role='administrator' WHERE id='tester'").run();await page.reload();await page.waitForFunction(()=>window.MMWorkspace?.navigate);await navigate('settings');
 const panel=page.locator('.ws-training');await panel.getByRole('button',{name:'Start / Resume Training',exact:true}).click();await panel.getByLabel('Choose training lesson').selectOption('reference-settings');
 await panel.getByLabel('Choose a control explanation').selectOption(await panel.getByLabel('Choose a control explanation').evaluate(n=>[...n.options].find(o=>o.text.endsWith('. Subject line')).value));await panel.getByRole('button',{name:'Open practice screen',exact:true}).click();assert.equal(await page.locator('#supportForm [name="subject"].ws-training-target').count(),1);
 await navigate('finances');await panel.getByLabel('Choose training lesson').selectOption('reference-finances');
 await panel.getByText('Complete directions',{exact:true}).click();
 for(const [width,height]of [[390,844],[844,390],[390,300]]){
  await page.setViewportSize({width,height});const box=await panel.boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=width&&box.y+box.height<=height);
  await panel.getByLabel('Choose a control explanation').selectOption({index:4});
  await panel.getByRole('button',{name:'Show hint',exact:true}).click();assert.equal(await panel.getByLabel('Choose a control explanation').inputValue(),'4');await panel.getByRole('button',{name:'Hide hint',exact:true}).click();
  await panel.getByRole('button',{name:'Minimize training',exact:true}).focus();assert.equal(await panel.getByRole('button',{name:'Minimize training',exact:true}).evaluate(n=>document.activeElement===n),true);
 }
 await fs.mkdir('artifacts/training',{recursive:true});await page.setViewportSize({width:1280,height:900});await page.screenshot({path:'artifacts/training/field-reference-desktop.png'});await page.setViewportSize({width:390,height:844});await page.screenshot({path:'artifacts/training/field-reference-mobile.png'});
 await fs.mkdir('artifacts/training',{recursive:true});await fs.writeFile('artifacts/training/control-coverage.json',JSON.stringify({seen:seen.size,seenIds:[...seen].sort(),totalContracts:ids.size,notObserved:contracts.filter(c=>!seen.has(c.id)).map(c=>({id:c.id,label:c.label})),states},null,2));
 assert.ok(!fixture.requests.some(p=>/training-(control-reference|reference-lessons|lessons|curriculum)\.mjs$/.test(p)));
 assert.deepEqual(fixture.errors,[]);assert.ok(seen.size>=180,'Expected broad coverage across conditional UI states');
 console.log(`PASS ${states.length} UI states, ${seen.size}/${ids.size} declarations observed; remaining declaration families are covered by the source/prompt audit.`);
}catch(error){console.error('COVERAGE FAILURE',page.url(),fixture.errors);await fs.mkdir('artifacts/training',{recursive:true});await page.screenshot({path:'artifacts/training/coverage-failure.png'});throw error;}finally{await fixture.close();}
