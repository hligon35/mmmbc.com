import {trainingTextParts} from './training-text.mjs';
import {lessonForModule,lessonsForModule} from './training-navigation.mjs';
import {trainingRequests} from './training-requests.mjs';
import {el,button as baseButton,api} from './shared.mjs';
function directions(tag,text,attrs={}) {
 return el(tag,attrs,...trainingTextParts(text).map(p=>p.kind==='text'?document.createTextNode(p.text):el(p.kind==='control'?'strong':'code',{text:p.text})));
}
const iconPaths={school:'M2 9l10-5 10 5-10 5z M6 12v5l6 3 6-3v-5 M22 9v8',swap_horiz:'M4 7h16l-4-4 M20 17H4l4 4',minimize:'M5 12h14',playlist_add:'M3 6h12 M3 11h12 M3 16h7 M18 13v8 M14 17h8',open_in_new:'M14 3h7v7 M21 3L10 14 M10 3H3v18h18v-7',lightbulb_outline:'M9 18h6 M9 21h6 M8 14a6 6 0 1 1 8 0l-1 3H9z',fact_check:'M13 7h7 M13 12h7 M13 17h7 M3 6l2 2 4-4 M3 16l2 2 4-4',sync:'M3 11a9 9 0 0 1 16-5l2 3 M21 3v6h-6 M21 13a9 9 0 0 1-16 5l-2-3 M3 21v-6h6',restart_alt:'M4 10a8 8 0 1 1 0 6 M4 3v7h7',menu_book:'M12 5v16 M12 5C8 2 4 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-2-1-6-2-10 1'};
function icon(name){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');for(const [key,value]of Object.entries({viewBox:'0 0 24 24',width:'24',height:'24',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))svg.setAttribute(key,value);const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',iconPaths[name]||iconPaths.school);svg.append(path);return svg;}
function labelControl(control,label){for(const key of ['aria-label','title','data-tooltip'])control.setAttribute(key,label);}
function actionButton(label,symbol,action) {
 const control=baseButton('',action,{symbol,title:label,'aria-label':label,'data-tooltip':label,class:'ws-button ws-training-icon-button'});
 control.replaceChildren(icon(symbol));return control;
}
export async function mountTraining(shell,ctx) {
 if(!document.querySelector('link[data-training-style]'))document.head.append(el('link',{rel:'stylesheet',href:'/admin/workspace/training.css','data-training-style':''}));
 const requests=trainingRequests(api);
 let loading=false,reloadAfterRead=false;
 let data,unavailable=false,expanded=false,opened=false,busy=false,lessonId='',review=null,renderKey='',lastFocus,instructionPosition=0;
 let activeModule=ctx.getActiveModule?.()||location.pathname.split('/')[2]||'mail';
 let position='right';try{position=localStorage.getItem('training-position')==='left'?'left':'right';}catch{}
 const panel=el('aside',{class:'ws-training','aria-label':'Guided practice','data-position':position});
 const launcher=actionButton('Start / Resume Training','school',()=>setExpanded(true));
 launcher.setAttribute('aria-controls','trainingContent');launcher.setAttribute('aria-expanded','false');
 const minimize=actionButton('Minimize training','minimize',()=>setExpanded(false));
 const move=actionButton('Move training to left','swap_horiz',()=>{
  position=position==='left'?'right':'left';panel.dataset.position=position;
  try{localStorage.setItem('training-position',position);}catch{}updatePosition();
 });
 function updatePosition(){const label='Move training to '+(position==='left'?'right':'left');for(const attr of ['title','aria-label','data-tooltip'])move.setAttribute(attr,label);}
 updatePosition();
 const heading=el('h2',{text:'Guided practice',tabindex:'-1'});
 const header=el('header',{class:'ws-training-header'},el('div',{},el('span',{class:'ws-training-eyebrow',text:'LEARN BY DOING'}),heading),move,minimize);
 const choice=el('select',{'aria-label':'Choose training lesson'});
 const body=el('div',{class:'ws-training-instructions',tabindex:'-1'});
 const feedback=el('div',{class:'ws-training-feedback',hidden:'',role:'status','aria-live':'polite','aria-atomic':'true'});
 const actions=el('div',{class:'ws-training-actions',role:'group','aria-label':'Training actions'});
 const legend=el('details',{class:'ws-training-legend'},el('summary',{text:'Action legend'}));
 const content=el('div',{id:'trainingContent',class:'ws-training-content'},header,choice,body,feedback,actions,legend);
 panel.append(launcher,content);document.body.append(panel);
 const tooltip=el('span',{id:'trainingTooltip',class:'ws-training-tooltip',role:'tooltip',hidden:''});panel.append(tooltip);
 function showTooltip(event){const control=event.target.closest('[data-tooltip]');if(!control)return;tooltip.textContent=control.dataset.tooltip;tooltip.hidden=false;control.setAttribute('aria-describedby','trainingTooltip');const r=control.getBoundingClientRect();tooltip.style.left=Math.max(8,Math.min(r.left,innerWidth-230))+'px';tooltip.style.top=Math.max(8,r.top-62)+'px';}
 panel.addEventListener('focusin',showTooltip);panel.addEventListener('pointerover',showTooltip);
 for(const name of ['focusout','pointerout'])panel.addEventListener(name,()=>{tooltip.hidden=true;});
 const controls={};
 function add(id,label,symbol,action){const b=actionButton(label,symbol,action);controls[id]=b;actions.append(b);return b;}
 const prepare=add('prepare','Prepare practice records','playlist_add',()=>mutate('/start',{}));
 const open=add('open','Open practice screen','open_in_new',openTarget);
 const hint=add('hint','Show hint','lightbulb_outline',()=>{
  const n=body.querySelector('#trainingHint');if(!n)return;n.hidden=!n.hidden;
  const label=n.hidden?'Show hint':'Hide hint';for(const a of ['title','aria-label','data-tooltip'])hint.setAttribute(a,label);
  hint.setAttribute('aria-expanded',String(!n.hidden));
 });
 hint.setAttribute('aria-controls','trainingHint');hint.setAttribute('aria-expanded','false');
 const check=add('check','Check my work','fact_check',()=>{
  const l=current(),index=stepIndex(),answer=body.querySelector('input[name="training-answer"]:checked');
  if(l)mutate('/check',{lesson:l.id,step:index,...(answer?{answer:Number(answer.value)}:{})});
 });
 add('reload','Reload saved progress','sync',()=>load(true));
 add('reset','Replay / reset my practice','restart_alt',()=>{
  if(busy)return;
  if(confirm('Reset your designated fictional practice records and all your training progress? Your real account, other participants, and shared settings are preserved. Close practice editors first.'))mutate('/reset',{confirm: data.session.id});
 });
 const workbook=el('a',{href:'https://docs.google.com/document/d/1UmPujYlPNyBsrCGfdBlruUfNwV2MW0ROo4Z941mDj9s/edit',target:'_blank',rel:'noopener',title:'Open Administrator workbook in a new tab','aria-label':'Open Administrator workbook in a new tab','data-tooltip':'Open Administrator workbook in a new tab',class:'ws-training-icon-button ws-training-workbook-link'},icon('menu_book'));actions.append(workbook);
 legend.append(el('ul',{},...Object.values(controls).map(b=>el('li',{},b.querySelector('svg').cloneNode(true),el('span',{text:b.getAttribute('aria-label')}))),el('li',{text:'Book: open the Administrator workbook. Arrows in the header move the panel; minus minimizes it.'})));
 function current(){return data?.lessons?.find(l=>l.id===lessonId);}
 function stepIndex(){return review??(data?.progress?.[lessonId]||0);}
 function clearTarget(){document.querySelectorAll('.ws-training-target').forEach(n=>n.classList.remove('ws-training-target'));}
 function say(text,technical=false,corrective=false){feedback.hidden=!text;feedback.classList.toggle('ws-training-feedback-error',technical);feedback.classList.toggle('ws-training-feedback-corrective',corrective);feedback.setAttribute('role',technical?'alert':'status');feedback.replaceChildren(directions('p',text));}
 function setExpanded(value){
  if(!value){lastFocus=content.contains(document.activeElement)?document.activeElement:null;clearTarget();}
  expanded=value;opened||=value;content.hidden=!value;launcher.hidden=value;
  launcher.setAttribute('aria-expanded',String(value));
  for(const a of ['aria-label','title','data-tooltip'])launcher.setAttribute(a,opened?'Reopen training':'Start / Resume Training');
  panel.classList.toggle('is-expanded',value);
  if(value)(lastFocus?.isConnected&&!lastFocus.closest('[hidden]')?lastFocus:heading).focus({preventScroll:true});else launcher.focus({preventScroll:true});
 }
 function setBusy(value){busy=value;panel.setAttribute('aria-busy',String(value));for(const b of Object.values(controls))b.setAttribute('aria-disabled',String(value));}
 function follow(){lessonId=lessonForModule(data?.lessons||[],data?.progress||{},activeModule,lessonId)?.id||'';}
 function changeLesson(id,navigate=false){
  requests.invalidate();lessonId=id;review=null;renderKey='';clearTarget();say('');render(true);
  if(navigate){const l=current();if(l)ctx.navigate(l.module,l.key||'');}
 }
 choice.addEventListener('change',()=>changeLesson(choice.value,true));
 window.addEventListener('workspace:navigated',event=>{
  const previous=lessonId;activeModule=event.detail.module;follow();requests.invalidate();if(loading)reloadAfterRead=true;
  if(previous!==lessonId){review=null;clearTarget();say('');renderKey='';render();}
 });
 function render(focus=false){
  const l=current(),index=stepIndex(),key=unavailable?'unavailable':!data?'loading':!data.session?'start':(l?.id||'empty')+':'+index+':'+(review!==null)+':'+(l?.requires||[]).map(id=>data.progress[id]||0).join(',');
  const options=lessonsForModule(data?.lessons||[],activeModule,lessonId);
  const optionKey=options.map(l=>l.id+':'+(data.progress[l.id]||0)).join('|');
  if(choice.dataset.key!==optionKey){choice.replaceChildren(...options.map(l=>el('option',{value:l.id,text:((data.progress[l.id]||0)>=l.steps.length?'✓ ':'')+l.title})));choice.dataset.key=optionKey;}
  choice.value=lessonId;choice.hidden=!data?.session||!options.length;
  const missing=(l?.requires||[]).filter(id=>{const required=data.lessons.find(l=>l.id===id);return !required||(data.progress[id]||0)<required.steps.length;});
  const blocked=review===null && l && index<l.steps.length && missing.length>0;
  for(const [id,b]of Object.entries(controls))b.hidden=unavailable?id!=='reload':!data?.session?!['prepare','reload'].includes(id):['open','hint','check'].includes(id)?!l||index>=l.steps.length||blocked||(id==='check'&&review!==null):false;
  labelControl(prepare,data?.session?'Prepare additional practice records':'Prepare practice records');
  labelControl(controls.reload,unavailable?'Retry training':'Reload saved progress');
  if(key===renderKey)return;renderKey=key;
  const hadFocus=body.contains(document.activeElement);
  body.replaceChildren();body.scrollTop=0;
  if(unavailable){body.append(el('h3',{tabindex:'-1',text:'Training unavailable'}),el('p',{text:'This is a technical problem, not a learner mistake. Retry training. Your saved progress is preserved.'}));}
  else if(!data){body.append(el('p',{text:'Loading training…'}));}
  else if(!data.session){body.append(el('p',{text:'Preview practice only. No real email or payments. Prepare your personal practice records to begin.'}));}
  else if(!l){body.append(el('p',{text:'There is no starter lesson for this page yet. Open a module available to your role.'}));}
  else {
   if(data.resetting)body.append(el('p',{role:'alert',text:'A previous reset is incomplete. Close practice editors and use Replay / reset my practice to finish cleanup.'}));
   body.append(el('p',{class:'ws-training-safety',text:'Preview practice · Email, payments and external sync blocked.'}));
   body.append(el('div',{class:'ws-training-progress',text:'Workbook '+l.workbook+' · '+(review!==null?'Review · ':'')+'Step '+Math.min(index+1,l.steps.length)+' of '+l.steps.length}),el('progress',{max:l.steps.length,value:data.progress[l.id]||0,'aria-label':'Completed lesson steps'}));
   if(blocked){
    body.append(el('h3',{tabindex:'-1',text:'Complete prerequisites first'}));
    for(const id of missing){const required=data.lessons.find(l=>l.id===id);body.append(required?baseButton(required.title,()=>changeLesson(id,true)):el('p',{text:'This prerequisite is unavailable for your role. Ask your trainer: '+id}));}
   }else if(index>=l.steps.length){
    body.append(el('h3',{tabindex:'-1',text:'Lesson complete'}),el('p',{text:'Saved results and knowledge checks are recorded. Independent performance requires trainer observation.'}),baseButton('Review lesson',()=>{review=0;render(true);}));
   }else{
    const step=l.steps[index],guide=l.guides?.[index];instructionPosition=0;
    body.append(el('h3',{tabindex:'-1',text:step[0]}));if(!guide)body.append(directions('p',step[1]));
    if(guide){
     body.append(el('h4',{text:'Where to find it'}),directions('p',guide.where));
     let instruction=0;const task=directions('p',guide.how[0]),count=el('span',{text:'1 / '+guide.how.length});
     const back=baseButton('Previous instruction',()=>advance(-1)),next=baseButton('Next instruction',()=>advance(1));
     function advance(delta){instruction=Math.max(0,Math.min(guide.how.length-1,instruction+delta));instructionPosition=instruction;task.replaceChildren(...directions('span',guide.how[instruction]).childNodes);if(controlChoice)controlChoice.value=String(instruction);count.textContent=(instruction+1)+' / '+guide.how.length;back.disabled=instruction===0;next.disabled=instruction===guide.how.length-1;}
     const controlChoice=guide.controlLabels?el('select',{'aria-label':'Choose a control explanation',onchange:e=>advance(Number(e.target.value)-instruction)},...guide.controlLabels.map((text,i)=>el('option',{value:String(i),text:(i+1)+'. '+text}))):null;
     back.disabled=true;
     body.append(el('h4',{text:'How to do it'}),controlChoice,task,el('div',{class:'ws-training-instruction-nav'},back,count,next),el('details',{},el('summary',{text:'Complete directions'}),el('h4',{text:'Assigned task and example values'}),directions('p',step[1]),el('ol',{},...guide.how.map(t=>directions('li',t)))));
    }
    body.append(el('section',{id:'trainingHint',class:'ws-training-hint','aria-label':'Training hint',hidden:''},el('strong',{text:'Helpful hint'}),directions('p',step[2])));
    hint.setAttribute('aria-expanded','false');for(const a of ['title','aria-label','data-tooltip'])hint.setAttribute(a,'Show hint');
    if(guide)body.append(el('h4',{text:'What you should see'}),directions('p',guide.target));
    body.append(el('p',{class:'ws-training-assessment',text:step[3]==='knowledge'?'Knowledge check: confirms your answer. Screen interactions, printing, downloads, public appearance and external delivery require trainer observation.':'Saved-result verification: checks designated stored fields only. Reopening, visual inspection and independent performance require trainer observation.'}));
    if(step[3]==='knowledge')body.append(el('fieldset',{class:'ws-training-question'},el('legend',{text:step[4].question}),...step[4].options.map((text,i)=>el('label',{},el('input',{type:'radio',name:'training-answer',value:String(i)}),el('span',{text})))));
    if(review!==null)body.append(baseButton('Next review step',()=>{review=review+1<l.steps.length?review+1:null;render(true);}),baseButton('Exit review',()=>{review=null;render(true);}));
   }
  }
  if((focus||hadFocus)&&expanded)(body.querySelector('h3')||body).focus({preventScroll:true});
 }
 async function load(notify=false){
  if(busy)return;loading=true;setBusy(true);
  try{const {result,current:valid}=await requests.run('/api/admin/training');if(!valid)return;
   data=result;unavailable=false;if(!data.enabled){panel.remove();return;}follow();render();if(notify)say('Saved progress reloaded. Inspect saved records before retrying an uncertain save.');
  }catch(e){if(e.name==='AbortError'||e.current===false)return;unavailable=true;render();say(e.message,true);}
  finally{loading=false;setBusy(false);if(reloadAfterRead){reloadAfterRead=false;load();}}
 }
 async function mutate(path,payload){
  if(busy)return;const ownerLesson=lessonId,ownerStep=stepIndex();setBusy(true);say('Working…');
  try{
   const {result,current:valid}=await requests.run('/api/admin/training'+path,{method:'POST',body:JSON.stringify(payload)});
   if(path==='/check'){
    if(valid){data.progress=result.progress;say(result.message,false,!result.ok);render(result.ok);clearTarget();}
    else {const fresh=await requests.run('/api/admin/training');if(fresh.current){data=fresh.result;follow();render();}}
   }else if(valid){data=result;review=null;follow();render(true);say(path==='/reset'?'Your practice was reset. Shared settings and other participants were preserved.':'Practice records are ready. Existing saved work was preserved.');}
   else {const fresh=await requests.run('/api/admin/training');if(fresh.current){data=fresh.result;follow();render();}}
  }catch(e){
   // A lost mutation response never proves rollback. Read the saved state, never replay automatically.
   try{const fresh=await requests.run('/api/admin/training');if(fresh.current){data=fresh.result;follow();render();}}catch(readError){if(readError.current===false||readError.name==='AbortError')return;unavailable=true;render();}
   if(lessonId!==ownerLesson||stepIndex()!==ownerStep)return;
   say('Technical problem: '+e.message+' Saved state may have changed. Reload and inspect your records before retrying.',true);
  }finally{setBusy(false);}
 }
 async function openTarget(){
  if(busy)return;const l=current(),index=stepIndex();if(!l)return;
  await ctx.navigate(l.module,l.key||'');if(current()?.id!==l.id||stepIndex()!==index)return;
  clearTarget();const guide=l.guides?.[index];const target=guide?.controlTargets?{selector:guide.controlTargets[instructionPosition],help:guide.how[instructionPosition]+' Location: '+guide.where}:l.targets?.[index];
  if(!target){say('Training target is unavailable. Retry loading training or ask your trainer.',true);return;}
  const node=[...document.querySelectorAll(target.selector)].find(n=>n.getClientRects().length&&!n.closest('[hidden]')&&!n.closest('dialog:not([open])'));
  if(node){node.classList.add('ws-training-target');node.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});say(target.help);}
  else say(target.help+' Open the indicated tab or dialog, then choose Open practice screen again. No form is submitted automatically.');
 }
 // Track the visible viewport when the mobile keyboard opens, without changing the admin layout.
 function viewport(){const v=window.visualViewport;panel.style.setProperty('--training-height',(v?.height||innerHeight)+'px');panel.style.setProperty('--training-bottom',Math.max(0,innerHeight-(v?.height||innerHeight)-(v?.offsetTop||0))+'px');}
 window.visualViewport?.addEventListener('resize',viewport);window.visualViewport?.addEventListener('scroll',viewport);viewport();
 content.hidden=true;render();await load();
}
