import {trainingPrefix} from '../admin/public/workspace/training-navigation.mjs';
import {captureTrainingRecords,resetTrainingSession,acquireTrainingMutation,releaseTrainingMutation} from './training-reset.js';
import {authenticateAdminRequest,authErrorResponse} from './admin-auth.js';
import {trainingLessons,progressAfterCheck} from '../admin/public/workspace/training-lessons.mjs';
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export function trainingEnabled(request,env) {
 return env.ENVIRONMENT==='preview' && env.TRAINING_ENABLED==='true'
   && new URL(request.url).hostname==='mmmbc-preview.hligon.workers.dev';
}
const stamp=()=>new Date().toISOString();
const readProgress=row=>{try{return JSON.parse(row.progress_json)||{};}catch{return {};}};
export async function seedTrainingSession(env,actor,session) {
 const id='train-'+session.id,prefix=trainingPrefix(session),time=session.started_at;
 const date=new Date(Date.parse(time)+14*86400000).toISOString().slice(0,10);
 const site=[env.SITE_DB.prepare(`INSERT OR IGNORE INTO contact_messages(id,name,email,message,status,created_at,subject) VALUES(?,?,?,?,?,?,?)`)
  .bind(id+'-inquiry',prefix+' Avery Morgan','avery.morgan@example.com','Practice inquiry: please confirm the meeting time.','received',time,prefix+' inquiry')];
 for(const suffix of ['rental','booked']) {
  const rid=id+'-'+suffix;
  site.push(env.SITE_DB.prepare(`INSERT OR IGNORE INTO facility_rental_requests(id,audience,person_responsible,phone,purpose,date_of_use,time_from,time_to,contact_email,form_json,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`)
   .bind(rid,'member',prefix+' renter','270-555-0100',prefix+' '+suffix,date,'10:00','12:00','avery.morgan@example.com',JSON.stringify({facilities:[prefix+' Practice Room']}),'received',time));
  site.push(env.SITE_DB.prepare(`INSERT OR IGNORE INTO rental_workflow(rental_id,status,version,updated_by,updated_at) VALUES(?,?,?,?,?)`)
   .bind(rid,suffix==='booked'?'approved':'pending',0,actor,time));
 }
 await env.SITE_DB.batch(site);
 await env.DB.batch([
  env.DB.prepare(`INSERT OR IGNORE INTO directory_contacts(id,first_name,last_name,contact_type,status,primary_email,notes,created_by,updated_by,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)`)
   .bind(id+'-visitor',prefix,'Visitor','visitor','active','visitor-'+session.id+'@example.com','Fictional training record',actor,actor,time,time),
  env.DB.prepare(`INSERT OR IGNORE INTO newsletter_subscribers(id,contact_id,email,status,consent_source,consent_date,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?)`)
   .bind(id+'-subscriber',id+'-visitor','visitor-'+session.id+'@example.com','active','training-fixture',time,time,time),
  env.DB.prepare(`INSERT OR IGNORE INTO admin_users(id,email,full_name,role,status,invited_by,invited_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)`)
   .bind(id+'-account','practice-'+session.id+'@example.com',prefix+' Disposable Account','auditor','pending',actor,time,time,time)
 ]);
}
// Only fixed, session-derived identifiers are checked. Request bodies cannot choose another learner's record.
export async function checkTrainingStep(env,actor,session,check) {
 const id='train-'+session.id,prefix=trainingPrefix(session);
 if(['star','archive','restore'].includes(check)) {
  const row=await env.SITE_DB.prepare('SELECT * FROM mailbox_state WHERE item_key=?').bind('contact:'+id+'-inquiry').first();
  const ok=check==='star'?Boolean(row?.starred):check==='archive'?row?.folder==='archive':row?.folder==='inbox';
  return {ok,message:ok?'The saved conversation state is correct.':check==='star'?'Your inquiry is not starred yet. Open the assigned inquiry and choose Star.':check==='archive'?'Your inquiry is not in Archive. Choose Archive, then check again.':'Your inquiry is not back in Inbox. Open Archive and choose Restore.'};
 }
 if(check==='draft') {
  const row=await env.SITE_DB.prepare('SELECT * FROM mailbox_drafts WHERE actor=? AND draft_key=?').bind(actor,'contact:'+id+'-inquiry').first();
  const ok=row?.recipient==='avery.morgan@example.com' && /practice reply/i.test(row?.body||'');
  return {ok,message:ok?'Your reply is saved with the correct recipient and practice text. Reopen it to inspect the result; nothing was sent.':'Check To and include “Practice reply” in the body, then wait for Draft saved.'};
 }
 if(check==='contact') {
  const row=await env.DB.prepare('SELECT preferred_name FROM directory_contacts WHERE id=?').bind(id+'-visitor').first();
  const ok=row?.preferred_name==='Avery';return {ok,message:ok?'Preferred name is saved as Avery.':'The assigned visitor’s Preferred name is not Avery. Edit that exact contact and save.'};
 }
 if(check==='rental') {
  const row=await env.SITE_DB.prepare('SELECT status FROM rental_workflow WHERE rental_id=?').bind(id+'-rental').first();
  const baseline=await env.SITE_DB.prepare('SELECT status FROM rental_workflow WHERE rental_id=?').bind(id+'-booked').first();
  const ok=row?.status==='declined' && baseline?.status==='approved';return {ok,message:ok?'The conflicting practice request is declined. Compare the dates and room again if you are unsure why.':'This request conflicts with the approved practice booking. Review View Schedule, then decline the assigned request.'};
 }
 if(check==='newsletter') {
  const row=await env.DB.prepare("SELECT * FROM newsletter_records WHERE subject=? AND status='draft' ORDER BY updated_at DESC LIMIT 1").bind(prefix+' Weekly Update').first();
  const ok=/practice welcome/i.test(row?.message||'');return {ok,message:ok?'The newsletter is stored as a draft with the practice welcome. Reopen Drafts to inspect it.':'Save a draft with the exact assigned subject and “Practice welcome” in Welcome.'};
 }
 if(check==='photo') {
  const row=await env.DB.prepare('SELECT file_key FROM gallery_items WHERE album=? AND label=? ORDER BY created_at DESC LIMIT 1').bind(prefix+' Photos','Practice photo').first();
  const ok=Boolean(row && await env.GALLERY_BUCKET.head(row.file_key));return {ok,message:ok?'Your captioned gallery record and stored image both exist. Open the photo to verify its appearance.':'We could not find the assigned album, caption, and stored image together. Check the upload result and exact fields.'};
 }

 if(check==='event-create') {
  const rows=(await env.DB.prepare('SELECT event_date,event_time FROM events WHERE title=? ORDER BY created_at DESC LIMIT 2').bind(prefix+' Planning Meeting').all()).results;
  const row=rows.length===1?rows[0]:null;
  const ok=Boolean(row && /^\d{4}-\d{2}-\d{2}$/.test(row.event_date) && Number.isFinite(Date.parse(row.event_date)) && new Date(row.event_date).toISOString().slice(0,10)===row.event_date && row.event_date>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()) && /^10:00(?::00)?$/.test(row.event_time));return {ok,message:ok?'Exactly one assigned event is saved on a future church-local date at 10:00. Calendar appearance requires visual inspection.':'Create the event with the exact assigned title, date, and time, then save.'};
 }
 if(check==='announcement-create') {
  const rows=(await env.DB.prepare('SELECT body,created_at,expires_at FROM announcements WHERE title=? ORDER BY created_at DESC LIMIT 2').bind(prefix+' Welcome').all()).results;
  const row=rows.length===1?rows[0]:null;
  const ok=Boolean(row && /practice announcement/i.test(row.body||'') && Math.abs(Date.parse(row.expires_at)-Date.parse(row.created_at)-7*86400000)<60000 && Date.parse(row.expires_at)>Date.now());return {ok,message:ok?'Exactly one practice announcement is saved with a seven-day expiry. Inspect its public appearance with your trainer.':'Save exactly one assigned announcement with Practice announcement and Expires in days 7, leaving Never expires unchecked.'};
 }
 if(check==='bulletin-create') {
  const rows=(await env.DB.prepare('SELECT file_key,starts_at,ends_at FROM bulletins WHERE title=? ORDER BY created_at DESC LIMIT 2').bind(prefix+' Bulletin').all()).results;
  const row=rows.length===1?rows[0]:null;
  const ok=Boolean(row && Date.parse(row.starts_at)<=Date.now() && Date.now()<Date.parse(row.ends_at) && await env.GALLERY_BUCKET.head(row.file_key));
  return {ok,message:ok?'Exactly one bulletin has a stored file and a currently active display window. Public-page appearance requires trainer observation.':'Check the exact title, Show from/until window containing the current time, and successful file upload.'};
 }
 if(check==='group-create') {
  const row=await env.DB.prepare(`SELECT id FROM directory_groups WHERE name=? AND category='ministry' AND description='Practice group' AND status='active'`).bind(prefix+' Group').first();
  return {ok:Boolean(row),message:row?'Your active group has the assigned name, category ministry and description Practice group.':'Save the uniquely named group with Category ministry, Description Practice group and Status active. This view does not offer a group-membership editor.'};
 }
 if(check==='list-create') {
  const row=await env.DB.prepare(`SELECT l.id FROM newsletter_lists l JOIN newsletter_list_members m ON m.list_id=l.id JOIN newsletter_subscribers s ON s.id=m.subscriber_id WHERE l.name=? AND s.email=? AND m.removed_at IS NULL`).bind(prefix+' List','visitor-'+session.id+'@example.com').first();
  return {ok:Boolean(row),message:row?'Your list includes the fictional training subscriber.':'Prepare additional practice records, then add your fictional subscriber to the named training list.'};
 }
 if(check.startsWith('finance-')) {
  const expense=check==='finance-expense';
  const rows=(await env.DB.prepare(`SELECT e.*,COALESCE(s.status,'posted') AS status,s.void_reason FROM finance_entries e LEFT JOIN finance_entry_state s ON s.entry_id=e.id WHERE e.party=?`).bind(prefix+(expense?' Expense':' Income')).all()).results;
  const row=rows.length===1?rows[0]:null;
  const ok=Boolean(row && row.type===(expense?'expense':'income') && (check==='finance-void'?row.status==='voided' && /training cleanup/i.test(row.void_reason||''):row.status==='posted' && row.amount_cents===(expense?1000:check==='finance-edit'?3000:2500)));
  return {ok,message:ok?'Your saved transaction matches the task. Review its status and receipt.':'Check direction, exact From / To, amount, posted/voided status, and reason. There should be exactly one assigned entry; inspect possible duplicates before retrying a save.'};
 }
 if(check==='access-change' || check==='access-restore') {
  const row=await env.DB.prepare('SELECT role,status FROM admin_users WHERE id=? AND email=?').bind(id+'-account','practice-'+session.id+'@example.com').first();
  const ok=check==='access-change'?row?.role==='website_editor' && row?.status==='suspended':row?.role==='auditor' && ['pending','suspended'].includes(row?.status);
  return {ok,message:ok?'The disposable account has the expected non-active role/status. Review its audit trail.':'Prepare additional practice records, locate the exact disposable email, and apply only the assigned role/status changes.'};
 }
 throw new Error('Unknown training check.');
}
export async function handleTrainingRequest(request,env) {
 const url=new URL(request.url),path=url.pathname;
 if(!path.startsWith('/api/admin/training'))return null;
 if(!trainingEnabled(request,env))return json({error:'Training is available only in the enabled preview environment.'},404);
 try {
  const {user,permissions}=await authenticateAdminRequest(request,env,env.__ACCESS_JWKS?{jwks:env.__ACCESS_JWKS}:{});
  const actor=user.email.toLowerCase();
  if(!['/api/admin/training','/api/admin/training/start','/api/admin/training/check','/api/admin/training/reset'].includes(path))return json({error:'Training endpoint not found.'},404);
  if(request.method!==(path==='/api/admin/training'?'GET':'POST'))return json({error:'Method not allowed.'},405);
  let session=await env.DB.prepare('SELECT * FROM training_sessions WHERE actor=?').bind(actor).first();
  if(session?.resetting && request.method!=='GET' && !path.endsWith('/reset'))return json({error:'A practice reset is incomplete. Retry Replay / reset my practice to finish cleanup.'},409);
  if(path.endsWith('/reset')) {
   const body=await request.json();
   if(!session || !body || typeof body!=='object' || Array.isArray(body) || body.confirm!==session.id || Object.keys(body).some(k=>k!=='confirm'))return json({error:'Confirm reset of your own training session only.'},400);
   await resetTrainingSession(env,actor,session);
   await seedTrainingSession(env,actor,session);
   session=await env.DB.prepare('SELECT * FROM training_sessions WHERE actor=?').bind(actor).first();
  }
  if(path.endsWith('/start')) {
   if(!session){
    const id=crypto.randomUUID();
    await env.DB.prepare('INSERT OR IGNORE INTO training_sessions(actor,id,started_at,record_prefix) VALUES(?,?,?,?)').bind(actor,id,stamp(),'TRAINING '+id).run();
    session=await env.DB.prepare('SELECT * FROM training_sessions WHERE actor=?').bind(actor).first();
   }
   // Idempotent: repairs a partially completed setup; never overwrites learner edits.
   const lease=await acquireTrainingMutation(env,actor);
   if(!lease)return json({error:'Finish resetting practice before preparing more records.'},409);
   try{await seedTrainingSession(env,actor,session);}finally{await releaseTrainingMutation(env,lease);}
  }
  if(!session)return json({enabled:true,session:null,lessons:[]});
  await captureTrainingRecords(env,session);
  const lessons=trainingLessons(session,permissions),progress=readProgress(session);
  if(path.endsWith('/check')) {
   const body=await request.json();const lesson=lessons.find(l=>l.id===body.lesson);
   if(!lesson)return json({error:'This lesson is not available for your role.'},403);
   const index=progress[lesson.id]||0;
   if(body.step!==index)return json({error:'Progress changed. Resume training and try again.'},409);
   if(index>=lesson.steps.length)return json({ok:true,message:'Lesson already complete.',progress});
   if(lesson.requires?.some(id=>!lessons.some(l=>l.id===id) || (progress[id]||0)<lessons.find(l=>l.id===id).steps.length))return json({error:'Complete the prerequisite practice lesson before this check.'},409);
   const step=lesson.steps[index];
   const result=step[3]==='knowledge'
    ? {ok:Number.isInteger(body.answer)&&body.answer===step[4].answer,message:body.answer===step[4].answer?'Knowledge check correct. This confirms your answer, not an external delivery or every on-screen interaction.':'Review the directions and hint, then choose the best answer.',assessment:'knowledge'}
    : await checkTrainingStep(env,actor,session,step[3]);
   const updated=progressAfterCheck(progress,lesson,result);
   if(result.ok){
    // Optimistic concurrency prevents simultaneous tabs from losing completed steps.
    const saved=await env.DB.prepare('UPDATE training_sessions SET progress_json=?,revision=revision+1 WHERE actor=? AND progress_json=? AND revision=? AND resetting=0')
      .bind(JSON.stringify(updated),actor,session.progress_json,session.revision).run();
    if(!saved.meta.changes)return json({error:'Progress changed in another tab. Resume training.'},409);
   }
   return json({...result,progress:updated});
  }
  return json({enabled:true,resetting:Boolean(session.resetting),session:{id:session.id,started_at:session.started_at},progress,lessons:lessons.map(l=>({...l,steps:l.steps.map(s=>s[4]?s.slice(0,4).concat([{question:s[4].question,options:s[4].options}]):s)}))});
 }catch(error){
  if(error.name==='AdminAuthError')return authErrorResponse(error);
  if(error.status===409)return json({error:error.message},409);
  if(error instanceof SyntaxError)return json({error:'Invalid training request.'},400);
  console.error('Training unavailable',{name:error.name});
  return json({error:'We could not prepare or check your practice data. This is a technical problem, not a training mistake. Apply training migrations and try again.'},503);
 }
}
