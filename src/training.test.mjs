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
 assert.equal(trainingLessons(session,['support.send']).length,0);
 assert.deepEqual(trainingLessons(session,['directory.manage']).map(l=>l.id),['directory']);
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
 let r=await (await request('a@example.com','/check',{lesson:'mail',step:0})).json();assert.equal(r.ok,false);assert.equal(r.progress.mail,undefined);
 DB.db.prepare('INSERT INTO mailbox_state(item_key,starred,updated_at,updated_by) VALUES(?,1,?,?)').run('contact:train-'+a.session.id+'-inquiry',session.started_at,'a@example.com');
 r=await(await request('a@example.com','/check',{lesson:'mail',step:0})).json();assert.equal(r.ok,true);assert.equal(r.progress.mail,1);
 assert.equal((await request('a@example.com','/check',{lesson:'mail',step:0})).status,409);
 r=await(await request('b@example.com','/check',{lesson:'mail',step:0})).json();assert.equal(r.ok,false);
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
 assert.deepEqual(lessonsForModule(lessons,'directory').map(l=>l.id),['directory']);
 assert.deepEqual(lessonsForModule(lessons,'reports'),[]);
});
