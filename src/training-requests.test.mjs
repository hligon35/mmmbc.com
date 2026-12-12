import test from 'node:test';
import assert from 'node:assert/strict';
import {trainingRequests} from '../admin/public/workspace/training-requests.mjs';
test('navigation cancels reads and suppresses responses from previous lesson generations',async()=>{
 let resolve,signal;
 const requests=trainingRequests((path,options)=>{signal=options.signal;return new Promise(r=>resolve=r);});
 const pending=requests.run('/read');requests.invalidate();assert.equal(signal.aborted,true);resolve({lesson:'old'});
 assert.equal((await pending).current,false);
});
test('read timeouts abort, retries work, and uncertain mutations are not aborted or replayed',async()=>{
 let signal,calls=0;
 const requests=trainingRequests((path,options)=>{calls++;signal=options.signal;return calls===2?Promise.resolve({ok:true}):new Promise(()=>{});},10);
 await assert.rejects(requests.run('/read'),/timed out/);assert.equal(signal.aborted,true);
 assert.equal((await requests.run('/retry')).result.ok,true);
 const mutation=requests.run('/save',{method:'POST'});requests.invalidate();
 await assert.rejects(mutation,/uncertain/);assert.equal(signal,undefined);assert.equal(calls,3);
});
