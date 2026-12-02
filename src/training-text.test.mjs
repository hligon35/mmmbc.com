import test from 'node:test';
import assert from 'node:assert/strict';
import {trainingTextParts} from '../admin/public/workspace/training-text.mjs';
test('control names and quoted values stand out without changing the direction text',()=>{
 const text='Choose Save Draft, then View Records. Set Preferred name to “Avery”.';
 const parts=trainingTextParts(text);
 assert.equal(parts.map(p=>p.text).join(''),text);
 assert.deepEqual(parts.filter(p=>p.kind==='control').map(p=>p.text),['Save Draft','View Records','Preferred name']);
 assert.deepEqual(parts.filter(p=>p.kind==='value').map(p=>p.text),['“Avery”']);
 assert.equal(trainingTextParts('Starred records are restored.').filter(p=>p.kind==='control').length,0);
});
test('HTML-like input remains plain text and repeated tokenization is deterministic',()=>{
 const text='<img src=x onerror=alert(1)> Choose Reply.';
 assert.equal(trainingTextParts(text).map(p=>p.text).join(''),text);
 assert.deepEqual(trainingTextParts(text),trainingTextParts(text));
});
