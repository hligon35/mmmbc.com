import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync} from 'node:fs';
import {generateKeyPair,SignJWT} from 'jose';
import {trainingLessons} from '../admin/public/workspace/training-lessons.mjs';
import {trainingEnabled,seedTrainingSession,checkTrainingStep,handleTrainingRequest} from './worker-training.js';
function d1(){
 const db=new DatabaseSync(':memory:');
 for(const file of readdirSync(new URL('../migrations/',import.meta.url)).filter(n=>n.endsWith('.sql')).sort())db.exec(readFileSync(new URL('../migrations/'+file,import.meta.url),'utf8'));
 return {db,prepare(sql){let args=[];return {bind(...v){args=v;return this;},async first(){return db.prepare(sql).get(...args)||null;},async all(){return {results:db.prepare(sql).all(...args)};},async run(){return {meta:{changes:Number(db.prepare(sql).run(...args).changes)}};}};},async batch(statements){db.exec('BEGIN');try{const r=[];for(const s of statements)r.push(await s.run());db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}}};
}
const origin='https://mmmbc-preview.hligon.workers.dev';
const session={id:'11111111-1111-4111-8111-111111111111',started_at:'2026-12-01T12:00:00Z'};
test('training requires preview hostname and explicit feature flag; roles receive only permitted lessons',()=>{
 assert.equal(trainingEnabled(new Request(origin),{ENVIRONMENT:'production',TRAINING_ENABLED:'true'}),false);
 assert.equal(trainingEnabled(new Request('https://mmmbc.com'),{ENVIRONMENT:'preview',TRAINING_ENABLED:'true'}),false);
 assert.equal(trainingEnabled(new Request(origin),{ENVIRONMENT:'preview'}),false);
 assert.deepEqual([...new Set(trainingLessons(session,['support.send']).map(l=>l.module))],['settings']);
 assert.ok(trainingLessons(session,['directory.manage']).every(l=>l.module==='directory'));
});
test('fixtures apply to real migrated schema, are idempotent and retain edits; check saved states and R2',async()=>{
 const DB=d1(),env={DB,SITE_DB:DB,GALLERY_BUCKET:{head:async()=>null}};
 await seedTrainingSession(env,'learner@example.com',session);
 const id='train-'+session.id;
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'star')).ok,false);
 DB.db.prepare('INSERT INTO mailbox_state(item_key,folder,starred,is_read,updated_at,updated_by) VALUES(?,?,?,?,?,?)').run('contact:'+id+'-inquiry','archive',1,1,session.started_at,'learner@example.com');
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'star')).ok,true);
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'archive')).ok,true);
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'restore')).ok,false);
 DB.db.prepare('UPDATE directory_contacts SET preferred_name=? WHERE id=?').run('Avery',id+'-visitor');
 await seedTrainingSession(env,'learner@example.com',session);
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'contact')).ok,true);
 assert.equal(DB.db.prepare('SELECT count(*) AS n FROM facility_rental_requests').get().n,2);
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'rental')).ok,false);
 DB.db.prepare("UPDATE rental_workflow SET status='declined' WHERE rental_id=?").run(id+'-rental');
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'rental')).ok,true);
 DB.db.prepare('INSERT INTO mailbox_drafts(actor,draft_key,recipient,subject,body,idempotency_key,updated_at) VALUES(?,?,?,?,?,?,?)').run('learner@example.com','contact:'+id+'-inquiry','avery.morgan@example.com','Re: Training','Practice reply','draft-key',session.started_at);
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'draft')).ok,true);
 assert.equal((await checkTrainingStep(env,'other@example.com',session,'draft')).ok,false);
 const other={...session,id:'33333333-3333-4333-8333-333333333333'};
 await seedTrainingSession(env,'other@example.com',other);
 assert.equal((await checkTrainingStep(env,'other@example.com',other,'contact')).ok,false);

 DB.db.prepare('INSERT INTO newsletter_records(id,subject,message,status,created_at,updated_at) VALUES(?,?,?,?,?,?)').run('draft-1','TRAINING 11111111 Weekly Update','Practice welcome','draft',session.started_at,session.started_at);
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'newsletter')).ok,true);
 DB.db.prepare('INSERT INTO gallery_items(id,album,label,file_key,created_at) VALUES(?,?,?,?,?)').run('photo','TRAINING 11111111 Photos','Practice photo','test.jpg',session.started_at);
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'photo')).ok,false);
 env.GALLERY_BUCKET.head=async()=>({size:10});
 assert.equal((await checkTrainingStep(env,'learner@example.com',session,'photo')).ok,true);
 DB.db.close();
});
test('authenticated progress is per learner; failed checks do not advance; role and stale-step enforcement',async()=>{
 const DB=d1(),keys=await generateKeyPair('RS256'),issuer='https://training-test.cloudflareaccess.com',aud='training-test';
 const env={DB,SITE_DB:DB,ENVIRONMENT:'preview',TRAINING_ENABLED:'true',CF_ACCESS_TEAM_DOMAIN:issuer,CF_ACCESS_AUD:aud,__ACCESS_JWKS:keys.publicKey};
 for(const [id,email,role]of [['a','a@example.com','administrator'],['b','b@example.com','website_editor'],['c','c@example.com','auditor']])DB.db.prepare(`INSERT INTO admin_users(id,email,full_name,role,status,invited_at,created_at,updated_at) VALUES(?,?,?,?,'active',?,?,?)`).run(id,email,id,role,session.started_at,session.started_at,session.started_at);
 async function request(email,path='',body){
 const jwt=await new SignJWT({email}).setProtectedHeader({alg:'RS256'}).setIssuer(issuer).setAudience(aud).setIssuedAt().setExpirationTime('5m').sign(keys.privateKey);
 return handleTrainingRequest(new Request(origin+'/api/admin/training'+path,{method:body?'POST':'GET',headers:{'Cf-Access-Jwt-Assertion':jwt,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined}),env);
 }
 assert.equal((await handleTrainingRequest(new Request(origin+'/api/admin/training'),env)).status,401);
 const a=await (await request('a@example.com','/start',{})).json(),b=await (await request('b@example.com','/start',{})).json();
 assert.notEqual(a.session.id,b.session.id);
 assert.ok(a.lessons.find(l=>l.id==='mail-controls').steps[0][4].question);
 assert.equal(a.lessons.find(l=>l.id==='mail-controls').steps[0][4].answer,undefined);
 assert.equal((await(await request('a@example.com','/check',{lesson:'mail-controls',step:0,answer:0})).json()).ok,false);
 assert.equal((await(await request('a@example.com','/check',{lesson:'mail-controls',step:0,answer:1})).json()).ok,true);
 let r=await (await request('a@example.com','/check',{lesson:'mail',step:0})).json();assert.equal(r.ok,false);assert.equal(r.progress.mail,undefined);
 DB.db.prepare('INSERT INTO mailbox_state(item_key,starred,updated_at,updated_by) VALUES(?,1,?,?)').run('contact:train-'+a.session.id+'-inquiry',session.started_at,'a@example.com');
 r=await(await request('a@example.com','/check',{lesson:'mail',step:0})).json();assert.equal(r.ok,true);assert.equal(r.progress.mail,1);
 assert.equal((await request('a@example.com','/check',{lesson:'mail',step:0})).status,409);
 r=await(await request('b@example.com','/check',{lesson:'mail',step:0})).json();assert.equal(r.ok,false);
 assert.equal((await request('a@example.com','/check',{lesson:'finance-edit',step:0})).status,409);
 assert.equal((await request('a@example.com','/reset',{confirm:b.session.id})).status,400);
 assert.equal((await request('a@example.com','/reset',{confirm:a.session.id,ids:['b']})).status,400);
 const reset=await request('a@example.com','/reset',{confirm:a.session.id});assert.equal(reset.status,200);
 assert.deepEqual((await reset.json()).progress,{});
 assert.equal((await request('a@example.com')).status,200);
 // A check that verified before reset must not advance the freshly reset session.
 const originalPrepare=DB.prepare.bind(DB);let release,arrived;
 const ready=new Promise(resolve=>arrived=resolve);
 DB.prepare=sql=>{const statement=originalPrepare(sql);if(sql.startsWith('UPDATE training_sessions SET progress_json=?')){const run=statement.run.bind(statement);statement.run=async()=>{arrived();await new Promise(resolve=>release=resolve);return run();};}return statement;};
 const pending=request('a@example.com','/check',{lesson:'mail-controls',step:0,answer:1});await ready;
 assert.equal((await request('a@example.com','/reset',{confirm:a.session.id})).status,200);
 release();assert.equal((await pending).status,409);DB.prepare=originalPrepare;
 assert.deepEqual((await(await request('a@example.com')).json()).progress,{});

 assert.equal((await handleTrainingRequest(new Request(origin+'/api/admin/training/reset',{method:'POST',body:'{}'}),{...env,ENVIRONMENT:'production'})).status,404);
 await request('c@example.com','/start',{});
 assert.equal((await request('c@example.com','/check',{lesson:'mail',step:0})).status,403);
 DB.db.close();
});

test('every lesson step explains location, numbered actions and expected outcome',()=>{
 for(const lesson of trainingLessons(session,['submissions.manage','directory.manage','newsletter.manage','photos.manage'])) {
  assert.equal(lesson.guides.length,lesson.steps.length);
  for(const guide of lesson.guides){assert.ok(guide.where);assert.ok(guide.how.length>=4);assert.ok(guide.target);}
 }
});

test('training follows the active module without losing the current mail task or related rental calendar',async()=>{
 const {lessonForModule}=await import('../admin/public/workspace/training-lessons.mjs');
 const lessons=trainingLessons(session,['submissions.manage','directory.manage','newsletter.manage','photos.manage']);
 assert.equal(lessonForModule(lessons,{},'rentals','mail').id,'rental');
 assert.equal(lessonForModule(lessons,{},'directory','rental').id,'directory');
 assert.equal(lessonForModule(lessons,{},'mail','draft').id,'draft');
 assert.equal(lessonForModule(lessons,{mail:3},'mail').id,'draft');
 assert.equal(lessonForModule(lessons,{},'calendar','rental').id,'rental');
 assert.equal(lessonForModule(lessons,{},'reports','mail'),null);
 assert.equal(lessonForModule(lessons,{},'photos').id,'photos');
});

test('lesson dropdown choices are restricted to the active page',async()=>{
 const {lessonsForModule}=await import('../admin/public/workspace/training-lessons.mjs');
 const lessons=trainingLessons(session,['submissions.manage','directory.manage','photos.manage']);
 assert.deepEqual(lessonsForModule(lessons,'mail').map(l=>l.id),['mail','draft']);
 assert.deepEqual(lessonsForModule(lessons,'rentals').map(l=>l.id),['rental']);
 assert.ok(lessonsForModule(lessons,'directory').every(l=>l.module==='directory'));
 assert.ok(lessonsForModule(lessons,'directory').length>1);
 assert.deepEqual(lessonsForModule(lessons,'reports'),[]);
});

test('every visible module has role-appropriate lessons and every knowledge step has a valid answer key',async()=>{
 const {modules,canOpen}=await import('../admin/public/workspace/modules.mjs');
 const {ROLES}=await import('./admin-rbac.js');
 for(const role of Object.values(ROLES)){
  const lessons=trainingLessons(session,role.permissions);
  for(const module of modules.filter(m=>canOpen(m,role.permissions)))assert.ok(lessons.some(l=>l.module===module.id),role.key+': '+module.id);
  for(const l of lessons)for(const step of l.steps)if(step[3]==='knowledge')assert.ok(Number.isInteger(step[4].answer)&&step[4].options[step[4].answer]);
 }
});
test('new configuration checks use real migrated tables for content, membership, finance and disposable accounts',async()=>{
 const DB=d1(),env={DB,SITE_DB:DB,GALLERY_BUCKET:{head:async()=>({size:1})}},actor='learner@example.com',prefix='TRAINING 11111111',id='train-'+session.id,time=new Date().toISOString();
 await seedTrainingSession(env,actor,session);
 for(const check of ['event-create','announcement-create','bulletin-create','group-create','list-create','finance-income','finance-expense','finance-edit','finance-void','access-change'])assert.equal((await checkTrainingStep(env,actor,session,check)).ok,false,check);
 DB.db.prepare('INSERT INTO events(id,title,event_date,event_time,created_at,updated_at) VALUES(?,?,?,?,?,?)').run('event',prefix+' Planning Meeting',new Date(Date.now()+7*86400000).toISOString().slice(0,10),'10:00',time,time);
 DB.db.prepare('INSERT INTO announcements(id,title,body,created_at,expires_at) VALUES(?,?,?,?,?)').run('announcement',prefix+' Welcome','Practice announcement',time,new Date(Date.parse(time)+7*86400000).toISOString());
 DB.db.prepare('INSERT INTO bulletins(id,title,file_key,starts_at,ends_at,created_at) VALUES(?,?,?,?,?,?)').run('bulletin',prefix+' Bulletin','practice.pdf',time,new Date(Date.now()+86400000).toISOString(),time);
 DB.db.prepare('INSERT INTO directory_groups(id,name,description,created_at,updated_at) VALUES(?,?,?,?,?)').run('group',prefix+' Group','Practice group',time,time);
 DB.db.prepare('INSERT INTO directory_group_members(id,group_id,contact_id,joined_at) VALUES(?,?,?,?)').run('member','group',id+'-visitor',time);
 DB.db.prepare('INSERT INTO newsletter_lists(id,name,created_at,updated_at) VALUES(?,?,?,?)').run('list',prefix+' List',time,time);
 DB.db.prepare('INSERT INTO newsletter_list_members(id,list_id,subscriber_id,added_at) VALUES(?,?,?,?)').run('list-member','list',id+'-subscriber',time);
 DB.db.prepare('INSERT INTO finance_entries(id,entry_date,type,party,amount_cents,created_at,updated_at) VALUES(?,?,?,?,?,?,?)').run('income','2026-12-01','income',prefix+' Income',2500,time,time);
 DB.db.prepare('INSERT INTO finance_entries(id,entry_date,type,party,amount_cents,created_at,updated_at) VALUES(?,?,?,?,?,?,?)').run('expense','2026-12-01','expense',prefix+' Expense',1000,time,time);
 for(const check of ['event-create','announcement-create','bulletin-create','group-create','list-create','finance-income','finance-expense'])assert.equal((await checkTrainingStep(env,actor,session,check)).ok,true,check);
 DB.db.prepare('UPDATE finance_entries SET amount_cents=3000 WHERE id=?').run('income');
 assert.equal((await checkTrainingStep(env,actor,session,'finance-edit')).ok,true);
 DB.db.prepare('INSERT INTO finance_entry_state(entry_id,status,void_reason,updated_at) VALUES(?,?,?,?)').run('income','voided','Training cleanup',time);
 assert.equal((await checkTrainingStep(env,actor,session,'finance-void')).ok,true);
 DB.db.prepare('UPDATE admin_users SET role=?,status=? WHERE id=?').run('website_editor','suspended',id+'-account');
 assert.equal((await checkTrainingStep(env,actor,session,'access-change')).ok,true);
 DB.db.prepare('UPDATE admin_users SET role=? WHERE id=?').run('auditor',id+'-account');
 assert.equal((await checkTrainingStep(env,actor,session,'access-restore')).ok,true);
 DB.db.close();
});

test('result checks reject past/invalid dates, wrong times, absent expiry and inactive bulletin windows',async()=>{
 const DB=d1(),env={DB,SITE_DB:DB,GALLERY_BUCKET:{head:async()=>({})}},p='TRAINING 11111111',now=Date.now(),time=new Date(now).toISOString();
 const event=DB.db.prepare('INSERT INTO events(id,title,event_date,event_time,created_at,updated_at) VALUES(?,?,?,?,?,?)');
 event.run('event',p+' Planning Meeting','2020-01-01','10:00',time,time);
 assert.equal((await checkTrainingStep(env,'a',session,'event-create')).ok,false);
 DB.db.prepare('UPDATE events SET event_date=?,event_time=?').run(new Date(now+86400000*7).toISOString().slice(0,10),'11:00');
 assert.equal((await checkTrainingStep(env,'a',session,'event-create')).ok,false);
 DB.db.prepare("UPDATE events SET event_time='10:00'").run();
 assert.equal((await checkTrainingStep(env,'a',session,'event-create')).ok,true);
 event.run('duplicate-event',p+' Planning Meeting',new Date(now+86400000*7).toISOString().slice(0,10),'10:00',time,time);
 assert.equal((await checkTrainingStep(env,'a',session,'event-create')).ok,false);
 DB.db.prepare("DELETE FROM events WHERE id='duplicate-event'").run();
 DB.db.prepare('INSERT INTO announcements(id,title,body,created_at) VALUES(?,?,?,?)').run('ann',p+' Welcome','Practice announcement',time);
 assert.equal((await checkTrainingStep(env,'a',session,'announcement-create')).ok,false);
 DB.db.prepare('UPDATE announcements SET expires_at=?').run(new Date(now+86400000).toISOString());
 assert.equal((await checkTrainingStep(env,'a',session,'announcement-create')).ok,false);
 DB.db.prepare('UPDATE announcements SET expires_at=?').run(new Date(now+86400000*7).toISOString());
 assert.equal((await checkTrainingStep(env,'a',session,'announcement-create')).ok,true);
 DB.db.prepare('INSERT INTO bulletins(id,title,file_key,starts_at,ends_at,created_at) VALUES(?,?,?,?,?,?)').run('b',p+' Bulletin','b.pdf',new Date(now+10000).toISOString(),new Date(now+86400000).toISOString(),time);
 assert.equal((await checkTrainingStep(env,'a',session,'bulletin-create')).ok,false);
 DB.db.prepare('UPDATE bulletins SET starts_at=?').run(new Date(now-1000).toISOString());
 assert.equal((await checkTrainingStep(env,'a',session,'bulletin-create')).ok,true);
 env.GALLERY_BUCKET.head=async()=>null;
 assert.equal((await checkTrainingStep(env,'a',session,'bulletin-create')).ok,false);
 DB.db.close();
});

test('replay isolates learners, retains scope after corrections, removes uploads and voided records, and is retryable',async()=>{
 const {captureTrainingRecords,resetTrainingSession}=await import('./training-reset.js');
 const DB=d1(),deleted=[],env={DB,SITE_DB:DB,GALLERY_BUCKET:{delete:async key=>deleted.push(key)}};
 const other={...session,id:'33333333-3333-4333-8333-333333333333'},actor='a@example.com';
 for(const [a,s]of [[actor,session],['b@example.com',other]]){
  DB.db.prepare('INSERT INTO training_sessions(actor,id,started_at,progress_json) VALUES(?,?,?,?)').run(a,s.id,s.started_at,'{"mail":3}');
  await seedTrainingSession(env,a,s);
  DB.db.prepare('INSERT INTO finance_entries(id,entry_date,type,party,amount_cents,created_at,updated_at) VALUES(?,?,?,?,?,?,?)').run(s.id,'2026-12-01','income','TRAINING '+s.id.slice(0,8)+' Income',3000,s.started_at,s.started_at);
  DB.db.prepare('INSERT INTO finance_entry_state(entry_id,status,void_reason,updated_at) VALUES(?,?,?,?)').run(s.id,'voided','Training cleanup',s.started_at);
  DB.db.prepare('INSERT INTO gallery_items(id,album,label,file_key,thumb_key,created_at) VALUES(?,?,?,?,?,?)').run('photo-'+s.id,'TRAINING '+s.id.slice(0,8)+' Photos','Practice photo',s.id+'.jpg','shared.jpg',s.started_at);
  await captureTrainingRecords(env,s);
 }
 // Renaming cannot escape the immutable registry. A shared thumbnail must survive reset.
 DB.db.prepare("UPDATE finance_entries SET party='corrected name' WHERE id=?").run(session.id);
 DB.db.prepare("UPDATE gallery_items SET album='corrected album' WHERE id=?").run('photo-'+session.id);
 await resetTrainingSession(env,actor,session);
 assert.equal(DB.db.prepare('SELECT count(*) AS n FROM finance_entries').get().n,1);
 assert.equal(DB.db.prepare('SELECT id FROM finance_entries').get().id,other.id);
 assert.equal(DB.db.prepare('SELECT count(*) AS n FROM finance_entry_state').get().n,1);
 assert.deepEqual(deleted,[session.id+'.jpg']);
 assert.equal(DB.db.prepare('SELECT progress_json FROM training_sessions WHERE actor=?').get(actor).progress_json,'{}');
 assert.equal(DB.db.prepare('SELECT progress_json FROM training_sessions WHERE actor=?').get('b@example.com').progress_json,'{"mail":3}');
 assert.ok(DB.db.prepare('SELECT id FROM directory_contacts WHERE id=?').get('train-'+other.id+'-visitor'));
 await resetTrainingSession(env,actor,session);await seedTrainingSession(env,actor,session);
 assert.ok(DB.db.prepare('SELECT id FROM directory_contacts WHERE id=?').get('train-'+session.id+'-visitor'));
 assert.equal(DB.db.prepare('SELECT status FROM admin_users WHERE id=?').get('train-'+session.id+'-account').status,'pending');
 DB.db.close();
});

test('every role-filtered step has an explicit control target and no page-heading fallback',()=>{
 const {permissions}= {permissions:['submissions.manage','submissions.view','directory.manage','newsletter.manage','photos.manage','events.manage','events.view','announcements.manage','finance.record','finance.edit_void','finance.view','finance.manage_lists','finance.export','users.manage','support.send']};
 for(const l of trainingLessons(session,permissions)){
  assert.equal(l.targets.length,l.steps.length);
  for(const t of l.targets){assert.ok(t.selector);assert.ok(t.help);assert.doesNotMatch(t.selector,/h1|sectionHeader/);}
 }
});

test('reset leases exclude concurrent writes/resets, recover after storage failure, and preserve real accounts and baseline settings',async()=>{
 const {resetTrainingSession,acquireTrainingMutation,releaseTrainingMutation}=await import('./training-reset.js');
 const DB=d1(),actor='a@example.com';let fail=true;
 const env={DB,SITE_DB:DB,GALLERY_BUCKET:{delete:async()=>{if(fail)throw Error('Storage temporarily unavailable');}}};
 DB.db.prepare('INSERT INTO training_sessions(actor,id,started_at,progress_json) VALUES(?,?,?,?)').run(actor,session.id,session.started_at,'{"mail":3}');
 DB.db.prepare("INSERT INTO admin_users(id,email,full_name,role,status,invited_at,created_at,updated_at) VALUES('real',?,'Real learner','administrator','active',?,?,?)").run(actor,session.started_at,session.started_at,session.started_at);
 await seedTrainingSession(env,actor,session);
 const lease=await acquireTrainingMutation(env,actor);
 await assert.rejects(resetTrainingSession(env,actor,session),/still running/);
 await releaseTrainingMutation(env,lease);
 DB.db.prepare('INSERT INTO gallery_items(id,album,label,file_key,created_at) VALUES(?,?,?,?,?)').run('upload','TRAINING 11111111 Photos','Practice photo','owned.jpg',session.started_at);
 await assert.rejects(resetTrainingSession(env,actor,session),/Storage temporarily/);
 assert.equal(DB.db.prepare('SELECT resetting FROM training_sessions').get().resetting,1);
 assert.equal(await acquireTrainingMutation(env,actor),null);
 assert.equal(DB.db.prepare('SELECT count(*) AS n FROM training_files').get().n,1);
 fail=false;await resetTrainingSession(env,actor,session);
 assert.equal(DB.db.prepare('SELECT resetting FROM training_sessions').get().resetting,0);
 assert.equal(DB.db.prepare("SELECT status FROM admin_users WHERE id='real'").get().status,'active');
 assert.equal(DB.db.prepare("SELECT role FROM admin_users WHERE id='real'").get().role,'administrator');
 assert.equal(DB.db.prepare('SELECT count(*) AS n FROM finance_meta').get().n,1);
 assert.equal(DB.db.prepare('SELECT count(*) AS n FROM training_files').get().n,0);
 DB.db.close();
});
