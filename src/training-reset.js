import {trainingPrefix} from '../admin/public/workspace/training-navigation.mjs';
// Preview-only registry keeps the scope of renamed, corrected and voided practice records.
const designations={events:['title',' Planning Meeting'],announcements:['title',' Welcome'],bulletins:['title',' Bulletin'],newsletter_records:['subject',' Weekly Update'],gallery_items:['album',' Photos'],directory_groups:['name',' Group'],newsletter_lists:['name',' List'],finance_entries:['party',' Income',' Expense']};
export async function acquireTrainingMutation(env,actor){
 const id=crypto.randomUUID(),expires=new Date(Date.now()+10*60*1000).toISOString();
 const result=await env.DB.prepare('INSERT INTO training_mutations(id,session_id,expires_at) SELECT ?,id,? FROM training_sessions WHERE actor=? AND resetting=0').bind(id,expires,actor).run();
 return result.meta.changes?id:null;
}
export const releaseTrainingMutation=(env,id)=>env.DB.prepare('DELETE FROM training_mutations WHERE id=?').bind(id).run();
export async function captureTrainingRecords(env,session) {
 const prefix=trainingPrefix(session),statements=[];
 const collision=await env.DB.prepare('SELECT id FROM training_sessions WHERE record_prefix=? AND id<>? LIMIT 1').bind(prefix,session.id).first();
 if(collision)throw Object.assign(Error('Conflicting legacy practice prefixes require trainer review before reset.'),{status:409});
 for(const [kind,[column,...suffixes]] of Object.entries(designations)){
  const rows=(await env.DB.prepare(`SELECT * FROM ${kind} WHERE (${column} IN (${suffixes.map(()=>'?').join(',')}) OR id IN (SELECT record_id FROM training_records WHERE session_id=? AND kind=?)) AND NOT EXISTS (SELECT 1 FROM training_records r WHERE r.kind=? AND r.record_id=${kind}.id AND r.session_id<>?)`).bind(...suffixes.map(s=>prefix+s),session.id,kind,kind,session.id).all()).results||[];
  for(const row of rows){
   statements.push(env.DB.prepare('INSERT OR IGNORE INTO training_records(session_id,kind,record_id) VALUES(?,?,?)').bind(session.id,kind,row.id));
   for(const key of [row.file_key,row.thumb_key].filter(Boolean))statements.push(env.DB.prepare('INSERT OR IGNORE INTO training_files(session_id,file_key) VALUES(?,?)').bind(session.id,key));
  }
 }
 if(statements.length)await env.DB.batch(statements);
}
export async function resetTrainingSession(env,actor,session) {
 // Persist recovery state before touching either store. A partial reset can safely be retried.
 const now=new Date().toISOString(),expires=new Date(Date.now()+10*60*1000).toISOString();
 const claimed=await env.DB.prepare('UPDATE training_sessions SET resetting=1,revision=revision+1,reset_lease=? WHERE actor=? AND id=? AND NOT EXISTS (SELECT 1 FROM training_mutations m WHERE m.session_id=training_sessions.id AND m.expires_at>?) AND (reset_lease IS NULL OR reset_lease<?)').bind(expires,actor,session.id,now,now).run();
 if(!claimed.meta.changes)throw Object.assign(Error('Practice changes or another reset are still running. Wait, reload, then retry reset.'),{status:409});
 try {
 await captureTrainingRecords(env,session);
 const records=(await env.DB.prepare('SELECT kind,record_id FROM training_records WHERE session_id=?').bind(session.id).all()).results||[];
 const statements=[];
 for(const {kind,record_id:id} of records){
  if(!Object.hasOwn(designations,kind))throw Error('Invalid training registry.');
  if(kind==='finance_entries')statements.push(env.DB.prepare('DELETE FROM finance_entry_state WHERE entry_id=?').bind(id));
  if(kind==='directory_groups')statements.push(env.DB.prepare('DELETE FROM directory_group_members WHERE group_id=?').bind(id));
  if(kind==='newsletter_lists')statements.push(env.DB.prepare('DELETE FROM newsletter_list_members WHERE list_id=?').bind(id));
  if(kind==='newsletter_records')statements.push(env.DB.prepare('DELETE FROM newsletter_deliveries WHERE campaign_id=?').bind(id));
  statements.push(env.DB.prepare(`DELETE FROM ${kind} WHERE id=?`).bind(id));
 }
 const id='train-'+session.id;
 // The disposable identity is always reconstructed as pending. Authenticated real users are untouched.
 statements.push(env.DB.prepare("UPDATE admin_users SET role='auditor',status='pending',updated_at=? WHERE id=? AND email=?").bind(new Date().toISOString(),id+'-account','practice-'+session.id+'@example.com'));
 statements.push(env.DB.prepare('DELETE FROM newsletter_list_members WHERE subscriber_id=?').bind(id+'-subscriber'));
 statements.push(env.DB.prepare('DELETE FROM newsletter_subscribers WHERE id=? AND email=?').bind(id+'-subscriber','visitor-'+session.id+'@example.com'));
 statements.push(env.DB.prepare('DELETE FROM directory_group_members WHERE contact_id=?').bind(id+'-visitor'));
 statements.push(env.DB.prepare('DELETE FROM directory_contacts WHERE id=?').bind(id+'-visitor'));
 if(statements.length)await env.DB.batch(statements);
 const site=[];
 for(const [kind,suffix]of [['contact','inquiry'],['facility_rental','rental'],['facility_rental','booked']]){
  const key=kind+':'+id+'-'+suffix;
  site.push(env.SITE_DB.prepare('DELETE FROM mailbox_state WHERE item_key=?').bind(key));
  site.push(env.SITE_DB.prepare('DELETE FROM mailbox_drafts WHERE actor=? AND draft_key=?').bind(actor,key));
  if(kind==='facility_rental')site.push(env.SITE_DB.prepare('DELETE FROM rental_workflow WHERE rental_id=?').bind(id+'-'+suffix));
  site.push(env.SITE_DB.prepare(`DELETE FROM ${kind==='contact'?'contact_messages':'facility_rental_requests'} WHERE id=?`).bind(id+'-'+suffix));
 }
 await env.SITE_DB.batch(site);
 // Never remove a storage object still referenced by another record.
 for(const {file_key:key}of (await env.DB.prepare('SELECT file_key FROM training_files WHERE session_id=?').bind(session.id).all()).results||[]){
  const used=await env.DB.prepare('SELECT id FROM gallery_items WHERE file_key=? OR thumb_key=? UNION ALL SELECT id FROM bulletins WHERE file_key=? UNION ALL SELECT id FROM profiles WHERE image_key=? LIMIT 1').bind(key,key,key,key).first();
  if(!used)await env.GALLERY_BUCKET.delete(key);
 }
 // Keep registry/files until all cleanup succeeds, allowing retries after uncertain storage outcomes.
 await env.DB.batch([
  env.DB.prepare('DELETE FROM training_records WHERE session_id=?').bind(session.id),
  env.DB.prepare('DELETE FROM training_files WHERE session_id=?').bind(session.id),
  env.DB.prepare("UPDATE training_sessions SET progress_json='{}',resetting=0,revision=revision+1 WHERE actor=? AND id=?").bind(actor,session.id)
 ]);
 }finally{await env.DB.prepare('UPDATE training_sessions SET reset_lease=NULL WHERE actor=? AND id=? AND reset_lease=?').bind(actor,session.id,expires).run();}
}
