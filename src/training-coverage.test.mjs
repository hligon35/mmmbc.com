import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {verifyTrainingCoverage,collectAdminInventory,coverageReport} from '../scripts/audit_training_coverage.mjs';
import {sourceControls} from '../scripts/training-audit/inventory.mjs';
import {controlTopics} from '../admin/public/workspace/training-control-reference.mjs';
import {trainingLessons} from '../admin/public/workspace/training-lessons.mjs';
import {ROLES} from './admin-rbac.js';
import {modules,canOpen} from '../admin/public/workspace/modules.mjs';
const html=fs.readFileSync('admin/public/index.html','utf8');
test('all displayed static fields, conditional control factories, prompts and HTML-template controls have reviewed guidance',()=>{
 const audit=verifyTrainingCoverage();assert.equal(audit.covered,415);assert.equal(audit.topics,37);
 assert.equal(fs.readFileSync('docs/admin-control-audit.md','utf8').replaceAll('\r\n','\n'),coverageReport(audit));
 assert.ok(audit.source.some(c=>c.kind==='promptText'));assert.ok(audit.source.some(c=>c.kind==='html-input'));assert.ok(audit.source.some(c=>c.kind==='interaction'));
 const windowsFile='admin/public/admin-directory.js';const windowsSource=fs.readFileSync(windowsFile,'utf8').replaceAll('\r\n','\n').replaceAll('\n','\r\n');
 assert.doesNotThrow(()=>verifyTrainingCoverage({overrides:{[windowsFile]:windowsSource}}));
 assert.ok(audit.static.some(c=>c.id==='appearanceSelect'&&!c.excluded));
});
test('new HTML fields, select choices, missing guidance and removed fields fail coverage even when accepting source hashes',()=>{
 const extra=html.replace('id="appearanceCard"','id="appearanceCard"').replace('<select class="select" id="appearanceSelect">','<input id="newSetting" type="text"><select class="select" id="appearanceSelect">');
 assert.throws(()=>verifyTrainingCoverage({overrides:{'admin/public/index.html':extra},acceptSource:true}),/Uncovered displayed HTML control/);
 const choices=html.replace('<option value="system">Use Device Setting</option>','<option value="system">Use Device Setting</option><option value="new">New setting</option>');
 assert.throws(()=>verifyTrainingCoverage({overrides:{'admin/public/index.html':choices},acceptSource:true}),/Changed select choices/);
 const constraints=html.replace('id="directoryContactFirstName" type="text" required','id="directoryContactFirstName" type="text" maxlength="12" required');
 assert.throws(()=>verifyTrainingCoverage({overrides:{'admin/public/index.html':constraints},acceptSource:true}),/Changed field constraints/);
 const removed=html.replace(/<select class="select" id="appearanceSelect">[\s\S]*?<\/select>/,'');
 assert.throws(()=>verifyTrainingCoverage({overrides:{'admin/public/index.html':removed},acceptSource:true}),/removed control/);
 const topics=structuredClone(controlTopics);topics.find(t=>t.id==='appearance').controls=[];
 assert.throws(()=>verifyTrainingCoverage({topics}),/Uncovered displayed HTML control/);
});
test('new JS controls and newly imported modules cannot bypass the source inventory',()=>{
 const file='admin/public/workspace/finance.mjs',source=fs.readFileSync(file,'utf8');
 assert.throws(()=>verifyTrainingCoverage({overrides:{[file]:source+"\nfunction newUi(){return button('Unreviewed setting',()=>{});}"},acceptSource:true}),/Unreviewed source declaration/);
 const added='admin/public/workspace/new-settings.mjs';
 assert.throws(()=>verifyTrainingCoverage({overrides:{[file]:source+"\nimport './new-settings.mjs';",[added]:"export const ui=el('input',{type:'text'});"},acceptSource:true}),/Unreviewed source declaration/);
 const moduleFile='admin/public/workspace/modules.mjs',moduleCode=fs.readFileSync(moduleFile,'utf8').replace("// {id:'profiles'","{id:'profiles'");
 assert.throws(()=>verifyTrainingCoverage({overrides:{[moduleFile]:moduleCode},acceptSource:true}),/Uncovered displayed HTML control|Unreviewed source declaration/);
 const unchanged=collectAdminInventory();assert.ok(unchanged.files['admin/public/workspace/modules.mjs']);
 assert.equal(unchanged.excludedFiles['admin/public/admin-ministry-profiles.js'].includes('disabled'),true);
});
test('the independent parser finds native dialogs, literal and interpolated HTML, and disabled/conditional controls',()=>{
 const source="function view(){if(canEdit){const disabled=button('Edit',save,{disabled:true});}root.innerHTML=`<input name=\"x\" value=\"${value}\"><button>Save</button>`;prompt('Group category:');}";
 const controls=sourceControls(source,'fixture.js');assert.ok(controls.some(c=>c.kind==='button'));assert.ok(controls.some(c=>c.kind==='html-input'));assert.ok(controls.some(c=>c.kind==='html-button'));assert.ok(controls.some(c=>c.kind==='native-dialog'));
});
test('reference lessons expose every audited field for Administrator and preserve role/module boundaries and old progress IDs',()=>{
 for(const role of Object.values(ROLES)){
  const lessons=trainingLessons({id:'audit-fixture',started_at:'2026-12-11'},role.permissions),references=lessons.filter(l=>l.id.startsWith('reference-'));
  assert.deepEqual(references.map(l=>l.module),modules.filter(m=>canOpen(m,role.permissions)).map(m=>m.id));
  for(const l of references)for(const [i,g]of l.guides.entries()){
   assert.equal(g.controlTargets.length,g.how.length);assert.equal(g.controlLabels.length,g.how.length);assert.ok(g.how.every(t=>t.length>20));assert.equal(l.steps[i][3],'knowledge');
  }
  if(role.key==='administrator')assert.deepEqual(new Set(references.flatMap(l=>l.guides.flatMap(g=>g.controlIds))),new Set(controlTopics.flatMap(t=>t.controls.map(c=>c.id))));
 }
 const old=trainingLessons({id:'audit-fixture',started_at:'2026-12-11'},ROLES.administrator.permissions).filter(l=>!l.id.startsWith('reference-'));
 assert.equal(old.length,32);assert.equal(old.find(l=>l.id==='mail').steps.length,3);
});
