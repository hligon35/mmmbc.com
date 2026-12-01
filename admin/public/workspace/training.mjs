import {el,button,api} from './shared.mjs';
export async function mountTraining(shell,ctx) {
 let data;
 try{data=await api('/api/admin/training');}catch{return;}
 if(!data.enabled)return;
 let expanded=false,opened=false,busy=false,lessonId='',feedback='',error=false;
 const panel=el('aside',{class:'ws-training', 'aria-label':'Guided practice'});
 shell.append(panel);
 const clearTarget=()=>document.querySelectorAll('.ws-training-target').forEach(n=>n.classList.remove('ws-training-target'));
 function close(){expanded=false;clearTarget();shell.classList.remove('ws-training-open');draw();}
 async function action(work){if(busy)return;busy=true;draw();try{await work();}catch(e){feedback=e.message;error=true;}finally{busy=false;draw();}}
 function draw(){
  panel.replaceChildren();
  const toggle=button(expanded?'Minimize training':opened?'Reopen training':'Start / Resume Training',()=>{if(expanded)close();else{expanded=true;opened=true;shell.classList.add('ws-training-open');draw();}},{symbol:expanded?'minimize':'school','aria-expanded':String(expanded),'aria-controls':'trainingContent'});
  panel.append(toggle);if(!expanded)return;
  panel.append(el('h2',{id:'trainingContent',text:'Guided practice'}),el('p',{class:'ws-muted',text:'Preview only · fictional records · no real email or payments'}));
  if(!data.session){panel.append(el('p',{text:'Prepare your personal practice records to begin. This does not change real learner accounts.'}),button('Prepare practice records',()=>action(async()=>{data=await api('/api/admin/training/start',{method:'POST',body:'{}'});feedback='Your practice records are ready.';error=false;}),{disabled:busy?'':null}));}
  else {
   const lessons=data.lessons||[];
   if(!lessons.length)panel.append(el('p',{text:'No starter lessons match your current permissions. Ask your trainer about the workbook for your role.'}));
   else {
    if(!lessons.some(l=>l.id===lessonId))lessonId=lessons.find(l=>(data.progress[l.id]||0)<l.steps.length)?.id||lessons[0].id;
    const lesson=lessons.find(l=>l.id===lessonId),index=data.progress[lesson.id]||0;
    const choice=el('select',{'aria-label':'Choose training lesson',disabled:busy?'':null});
    for(const l of lessons)choice.append(el('option',{value:l.id,text:((data.progress[l.id]||0)>=l.steps.length?'✓ ':'')+l.title,selected:l.id===lessonId?'':null}));
    choice.addEventListener('change',()=>{lessonId=choice.value;feedback='';clearTarget();draw();});
    panel.append(choice,el('p',{text:'Workbook section '+lesson.workbook+' · Step '+Math.min(index+1,lesson.steps.length)+' of '+lesson.steps.length}));
    if(index>=lesson.steps.length){
     panel.append(el('p',{role:'status',text:'Lesson complete: saved results verified. Your trainer can assess independent performance separately.'}));
     const next=lessons.find(l=>(data.progress[l.id]||0)<l.steps.length);
     if(next)panel.append(button('Continue to next lesson',()=>{lessonId=next.id;feedback='';draw();}));
     else panel.append(el('p',{text:'All starter lessons complete. Review your workbook questions with your trainer.'}));
    }else{
     const step=lesson.steps[index];
     panel.append(el('h3',{text:step[0]}),el('p',{text:step[1]}));
     const guide=lesson.guides?.[index];
     if(guide){
      panel.append(el('h4',{text:'Where to find it'}),el('p',{text:guide.where}),el('h4',{text:'How to do it'}),el('ol',{},...guide.how.map(text=>el('li',{text}))),el('h4',{text:'What you should see'}),el('p',{text:guide.target}));
     }
     panel.append(button('Open practice screen',()=>action(async()=>{
      await ctx.navigate(lesson.module,lesson.key||'');clearTarget();
      const selectors={mail:'.ws-reader-toolbar',draft:'.ws-reader-toolbar',directory:'#directoryContactsSearch',rental:'.ws-rental-actions',newsletter:'#newsletterSubject',photos:'#photoUploadForm'};
      const target=[...document.querySelectorAll(selectors[lesson.id]||'#workspaceCanvas h1')].find(n=>n.getClientRects().length)||[...document.querySelectorAll('#workspaceCanvas h1, #workspaceCanvas .sectionHeader__title')].find(n=>n.getClientRects().length);
      if(target){target.classList.add('ws-training-target');target.scrollIntoView({block:'nearest',behavior:'smooth'});}
     }),{symbol:'open_in_new',disabled:busy?'':null}));
     panel.append(button('Hint',()=>{feedback=step[2];error=false;draw();},{disabled:busy?'':null}));
     panel.append(button(error?'Try Again / Check My Work':'Check My Work',()=>action(async()=>{
      const result=await api('/api/admin/training/check',{method:'POST',body:JSON.stringify({lesson:lesson.id,step:index})});
      data.progress=result.progress;feedback=result.message;error=!result.ok;clearTarget();
     }),{primary:true,disabled:busy?'':null}));
    }
    panel.append(button('Reload saved progress',()=>action(async()=>{data=await api('/api/admin/training');feedback='Progress reloaded.';error=false;}),{disabled:busy?'':null}));
   }
  }
  if(busy)panel.append(el('p',{role:'status',text:'Working…'}));
  if(feedback)panel.append(el('p',{class:error?'ws-error':'',role:error?'alert':'status',text:feedback}));
  panel.append(el('a',{href:'https://docs.google.com/document/d/1UmPujYlPNyBsrCGfdBlruUfNwV2MW0ROo4Z941mDj9s/edit',target:'_blank',rel:'noopener',text:'Open Administrator workbook'}));
 }
 draw();
}
