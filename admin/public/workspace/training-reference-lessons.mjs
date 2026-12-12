import {controlTopics} from './training-control-reference.mjs';
import {modules,canOpen} from './modules.mjs';
function fieldRules(control){
 const labels={required:()=> 'Required field',maxlength:v=>'Up to '+v+' characters',minlength:v=>'At least '+v+' characters',min:v=>'Minimum value '+v,max:v=>'Maximum value '+v,step:v=>'Value increment '+v,accept:v=>'Allowed file types: '+v,multiple:()=> 'Multiple selections allowed',pattern:()=> 'Use the format shown with the field',readonly:()=> 'Read-only here'};
 return Object.entries(control.constraints||{}).map(([key,value])=>labels[key](value)).join('; ');
}
const workbook={mail:3,rentals:4,calendar:5,directory:6,newsletter:7,announcements:8,photos:9,finances:10,reports:11,access:12,settings:13};
// New IDs keep existing lesson completion intact. These are knowledge/reference
// lessons: no control visit, destructive operation or external delivery is certified.
export function controlReferenceLessons(permissions){
 const allowed=modules.filter(m=>canOpen(m,permissions));
 return allowed.map((module,index)=>{
  const topics=controlTopics.filter(t=>t.module===module.id||(index===0&&t.module==='global'));
  const guides=topics.map(t=>({
   where:t.where,
   how:['Open '+t.where+'. If a tab, dialog, disclosure or prompt is closed, open it yourself; no form is submitted automatically.',
    'Inspect only designated fictional records. Disabled or absent controls reflect permissions/state; do not borrow another account.',
    ...t.controls.map(c=>c.label+': '+c.how+(Object.keys(c.constraints||{}).length?' '+fieldRules(c)+'.':'')+(c.options?.length?' Displayed choices: '+c.options.map(o=>o.label).join('; ')+'.':'')),
    'Close or cancel unassigned edits. Saved state, public appearance, downloaded/printed output and independent performance require the separate checks or trainer observation. Answer the knowledge check below.'],
   controlLabels:['Open topic','Permissions and scope',...t.controls.map(c=>c.label),'Finish this topic'],
   controlTargets:[t.target,t.target,...t.controls.map(c=>c.selector||t.target),t.target],
   target:'Understand each listed field/control and its scope. This knowledge check does not verify that you changed every setting or completed an external operation.',
   controlIds:t.controls.map(c=>c.id)
  }));
  return {id:'reference-'+module.id,module:module.id,title:'Field reference: '+module.label,workbook:workbook[module.id],
   steps:topics.map(t=>[t.title,'Read each control explanation, inspect its location when available, and answer the scope question.','Expand Complete directions to search all control names and values in this topic.','knowledge',{question:t.question,options:t.options,answer:t.answer}]),
   guides,targets:topics.map(t=>({selector:t.target,help:'Open '+t.where+'. Use Next instruction to inspect individual fields and their scope.'})),requires:[]};
 });
}
