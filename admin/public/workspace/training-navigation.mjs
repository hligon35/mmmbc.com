// Browser-only navigation helpers. Curriculum and answer keys stay on the Worker.
export function lessonsForModule(lessons,module,currentId='') {
 const current=lessons.find(l=>l.id===currentId);
 if(module==='calendar' && current?.module==='rentals')return [current];
 return lessons.filter(l=>l.module===module);
}
export function lessonForModule(lessons,progress,module,currentId='') {
 const matches=lessonsForModule(lessons,module,currentId);
 return matches.find(l=>l.id===currentId)||matches.find(l=>(progress[l.id]||0)<l.steps.length)||matches[0]||null;
}

// Existing sessions keep their assigned names; new sessions use the full UUID.
export const trainingPrefix=session=>session.record_prefix||'TRAINING '+session.id.slice(0,8);
