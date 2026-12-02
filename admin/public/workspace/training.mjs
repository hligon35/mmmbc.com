import {trainingTextParts} from './training-text.mjs';
import {lessonForModule,lessonsForModule} from './training-lessons.mjs';
import {el,button as baseButton,icon,api} from './shared.mjs';
const actionIcons={'Prepare practice records':'playlist_add','Continue to next lesson':'arrow_forward','Open practice screen':'open_in_new','Show hint':'lightbulb_outline','Hide hint':'lightbulb','Check my work':'fact_check','Try again':'refresh','Reload saved progress':'sync','Prepare additional practice records':'playlist_add','Check answer':'quiz'};
function button(label,action,options={}){
 const accessible=options['aria-label']||label;
 return baseButton('',action,{symbol:actionIcons[label]||'school',title:accessible,'aria-label':accessible,...options,class:(options.class||'ws-button')+' ws-training-icon-button'});
}
function directions(tag,text,attrs={}){
 return el(tag,attrs,...trainingTextParts(text).map(part=>part.kind==='text'?document.createTextNode(part.text):el(part.kind==='control'?'strong':'code',{text:part.text})));
}
export async function mountTraining(shell,ctx) {
 let data;
 try{data=await api('/api/admin/training');}catch{return;}
 if(!data.enabled)return;
 let expanded=false,opened=false,busy=false,lessonId='',feedback='',hint='',error=false;
 let activeModule=ctx.getActiveModule?.()||location.pathname.split('/')[2]||'mail';
 const panel=el('aside',{class:'ws-training', 'aria-label':'Guided practice'});
 document.body.append(panel);
 const clearTarget=()=>document.querySelectorAll('.ws-training-target').forEach(n=>n.classList.remove('ws-training-target'));
 function close(){expanded=false;clearTarget();shell.classList.remove('ws-training-open');document.body.classList.remove('ws-training-open');draw();}
 async function action(work){if(busy)return;busy=true;draw();try{await work();}catch(e){feedback=e.message;error=true;}finally{busy=false;draw();}}
 function followModule(){
  const match=lessonForModule(data.lessons||[],data.progress||{},activeModule,lessonId);
  lessonId=match?.id||'';
 }
 window.addEventListener('workspace:navigated',event=>{
  activeModule=event.detail.module;feedback='';hint='';error=false;clearTarget();followModule();draw();
 });
 function draw(){
  activeModule=ctx.getActiveModule?.()||activeModule;
  followModule();
  panel.replaceChildren();
  if(!expanded){
   panel.append(button(opened?'Reopen training':'Start / Resume Training',()=>{expanded=true;opened=true;followModule();shell.classList.add('ws-training-open');document.body.classList.add('ws-training-open');draw();},{symbol:'school','aria-expanded':'false','aria-controls':'trainingContent'}));return;
  }
  const minimize=button('',close,{symbol:'minimize',class:'ws-button ws-training-minimize','aria-label':'Minimize training',title:'Minimize training','aria-expanded':'true','aria-controls':'trainingContent'});
  panel.append(el('header',{class:'ws-training-header'},el('div',{},el('span',{class:'ws-training-eyebrow',text:'LEARN BY DOING'}),el('h2',{id:'trainingContent',text:'Guided practice'})),minimize),el('p',{class:'ws-training-safety',text:'Preview practice only. No real email or payments.'}));
  if(!data.session){panel.append(el('p',{text:'Prepare your personal practice records to begin. This does not change real learner accounts.'}),button('Prepare practice records',()=>action(async()=>{data=await api('/api/admin/training/start',{method:'POST',body:'{}'});feedback='Your practice records are ready.';error=false;}),{disabled:busy?'':null}));}
  else {
   const lessons=data.lessons||[];
   if(!lessons.length)panel.append(el('p',{text:'No starter lessons match your current permissions. Ask your trainer about the workbook for your role.'}));
   else {
    if(!lessons.some(l=>l.id===lessonId))followModule();
    const lesson=lessons.find(l=>l.id===lessonId),index=lesson?(data.progress[lesson.id]||0):0;
    const choice=el('select',{'aria-label':'Choose training lesson',disabled:busy?'':null});
    if(!lesson){choice.disabled=true;choice.append(el('option',{value:'',text:'No starter lesson for this page',selected:''}));}
    for(const l of lessonsForModule(lessons,activeModule,lessonId))choice.append(el('option',{value:l.id,text:((data.progress[l.id]||0)>=l.steps.length?'✓ ':'')+l.title,selected:l.id===lessonId?'':null}));
    choice.addEventListener('change',()=>{lessonId=choice.value;feedback='';hint='';clearTarget();const selected=lessons.find(l=>l.id===lessonId);if(selected)action(()=>ctx.navigate(selected.module,selected.key||''));else draw();});
    panel.append(choice);
    if(!lesson)panel.append(el('p',{class:'ws-training-empty',text:'There is no starter lesson for this page yet. Navigate to Mailbox, Church Directory, Facility Rentals, Newsletter, or Photos to see the lessons available for your role.'}));
    else {
    panel.append(el('div',{class:'ws-training-progress'},el('span',{text:'Workbook '+lesson.workbook}),el('span',{text:'Step '+Math.min(index+1,lesson.steps.length)+' of '+lesson.steps.length})),el('progress',{max:lesson.steps.length,value:index,'aria-label':'Completed lesson steps'}));
    if(index>=lesson.steps.length){
     panel.append(el('p',{role:'status',text:'Lesson complete. Saved-state checks verify records; knowledge checks verify answers. Your trainer assesses independent performance separately.'}));
     const next=lessons.find(l=>(data.progress[l.id]||0)<l.steps.length);
     if(next)panel.append(button('Continue to next lesson',()=>{lessonId=next.id;feedback='';hint='';action(()=>ctx.navigate(next.module,next.key||''));}));
     else panel.append(el('p',{text:'All starter lessons complete. Review your workbook questions with your trainer.'}));
    }else{
     const step=lesson.steps[index];
     const answer=step[3]==='knowledge'?el('select',{'aria-label':step[4].question},el('option',{value:'',text:'Choose an answer…'}),...step[4].options.map((text,i)=>el('option',{value:String(i),text}))):null;
     panel.append(el('h3',{text:step[0]}),directions('p',step[1]));
     const guide=lesson.guides?.[index];
     if(guide){
      panel.append(el('h4',{text:'Where to find it'}),directions('p',guide.where.endsWith('.')?guide.where:guide.where+'.'),el('h4',{text:'How to do it'}),el('ol',{},...guide.how.map(text=>directions('li',text))));
     }
     if(hint)panel.append(el('section',{id:'trainingHint',class:'ws-training-hint','aria-label':'Training hint'},el('div',{class:'ws-training-hint-heading'},icon('lightbulb'),el('strong',{text:'Helpful hint'})),directions('p',hint,{role:'status'})));
     if(guide)panel.append(el('h4',{text:'What you should see'}),directions('p',guide.target));
     panel.append(button('Open practice screen',()=>action(async()=>{
      await ctx.navigate(lesson.module,lesson.key||'');clearTarget();
      const selectors={mail:'.ws-reader-toolbar',draft:'.ws-reader-toolbar',directory:'#directoryContactsSearch',rental:'.ws-rental-actions',newsletter:'#newsletterSubject',photos:'#photoUploadForm'};
      const target=[...document.querySelectorAll(selectors[lesson.id]||'#workspaceCanvas h1')].find(n=>n.getClientRects().length)||[...document.querySelectorAll('#workspaceCanvas h1, #workspaceCanvas .sectionHeader__title')].find(n=>n.getClientRects().length);
      if(target){target.classList.add('ws-training-target');target.scrollIntoView({block:'nearest',behavior:'smooth'});}
     }),{symbol:'open_in_new',disabled:busy?'':null}));
     panel.append(button(hint?'Hide hint':'Show hint',()=>{hint=hint?'':step[2];draw();},{disabled:busy?'':null,'aria-expanded':String(Boolean(hint)),'aria-controls':'trainingHint'}));
     if(answer)panel.append(el('label',{class:'ws-training-question'},el('strong',{text:'Knowledge check: '+step[4].question}),answer));
     panel.append(button(error?'Try again':answer?'Check answer':'Check my work',()=>action(async()=>{
      const result=await api('/api/admin/training/check',{method:'POST',body:JSON.stringify({lesson:lesson.id,step:index,...(answer&&answer.value!==''?{answer:Number(answer.value)}:{})})});
      data.progress=result.progress;hint='';feedback=result.message;error=!result.ok;clearTarget();
     }),{primary:true,disabled:busy?'':null}));
    }
    }
    panel.append(button('Prepare additional practice records',()=>action(async()=>{data=await api('/api/admin/training/start',{method:'POST',body:'{}'});feedback='Missing practice fixtures are prepared. Existing work was preserved.';error=false;}),{disabled:busy?'':null}));
    panel.append(button('Reload saved progress',()=>action(async()=>{data=await api('/api/admin/training');feedback='Progress reloaded.';error=false;}),{disabled:busy?'':null}));
   }
  }
  const actions=el('div',{class:'ws-training-actions',role:'toolbar','aria-label':'Training actions'});
  for(const control of [...panel.querySelectorAll(':scope > button')])actions.append(control);
  actions.append(el('a',{href:'https://docs.google.com/document/d/1UmPujYlPNyBsrCGfdBlruUfNwV2MW0ROo4Z941mDj9s/edit',target:'_blank',rel:'noopener',title:'Open the Administrator workbook in a new tab','aria-label':'Open Administrator workbook in a new tab',class:'ws-training-workbook-link'},icon('menu_book')));
  panel.append(actions);
  if(busy)panel.append(el('p',{role:'status',text:'Working…'}));
  if(feedback)panel.append(el('div',{class:'ws-training-feedback '+(error?'ws-training-feedback-error':'ws-training-feedback-success'),role:error?'alert':'status'},icon(error?'info_outline':'check_circle_outline'),directions('p',feedback)));
 }
 followModule();
 draw();
}
