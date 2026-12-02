import {configurationLessons} from './training-curriculum.mjs';
export function trainingLessons(session, permissions) {
  const prefix='TRAINING '+session.id.slice(0,8), id='train-'+session.id;
  const lessons = [
    {id:'mail',module:'mail',key:'contact:'+id+'-inquiry',permission:'submissions.manage',title:'Organize a message',workbook:3,
      steps:[
        ['Star your practice inquiry','Open '+prefix+' inquiry and choose Star.','Star marks a conversation for follow-up.','star'],
        ['Archive the inquiry','Choose Archive, then find your inquiry in Archive.','Archiving preserves the original record.','archive'],
        ['Restore the inquiry','In Archive, open your inquiry and choose Restore.','Restoring returns the conversation to Inbox.','restore']]},
    {id:'draft',module:'mail',key:'contact:'+id+'-inquiry',permission:'submissions.manage',title:'Save a reply draft',workbook:3,
      steps:[['Write and save a reply','Reply to your inquiry. Keep avery.morgan@example.com as To. Include “Practice reply” in the body. Wait for Draft saved, close, and reopen the reply. Do not send.','Check recipient and draft status; Close saves the draft.','draft']]},
    {id:'directory',module:'directory',permission:'directory.manage',title:'Correct a contact',workbook:6,
      steps:[['Update your practice visitor','Search for '+prefix+' Visitor. Edit Preferred name to “Avery”, save, then reopen the contact.','Search by your unique prefix so you do not edit another learner’s record.','contact']]},
    {id:'rental',module:'rentals',key:'facility_rental:'+id+'-rental',permission:'submissions.manage',title:'Review a rental conflict',workbook:4,
      steps:[['Check the schedule and decline a conflict','Open '+prefix+' rental, choose View Schedule, and compare it with your approved booking for the same room and times. Return to the request and choose Decline.','An approved booking already occupies this practice room. A decision does not send an email.','rental']]},
    {id:'newsletter',module:'newsletter',permission:'newsletter.manage',title:'Prepare a newsletter draft',workbook:7,
      steps:[['Save and inspect a draft','Set Subject line to “'+prefix+' Weekly Update”. Put “Practice welcome” in Welcome. Choose Save Draft, then View Records > Drafts and reopen your draft. Do not send or schedule.','Use the unique subject exactly. External delivery stays blocked.','newsletter']]},
    {id:'photos',module:'photos',permission:'photos.manage',title:'Upload a gallery photo',workbook:9,
      steps:[['Upload and verify a photo','Upload an approved synthetic image to Album name “'+prefix+' Photos” with Caption “Practice photo”. Open the saved photo to inspect it.','Use a JPG, PNG, GIF, or WebP up to 10 MB. Never upload private member information.','photo']]}
  ].concat(configurationLessons(session)).filter(lesson=>Array.isArray(lesson.permission)?lesson.permission.some(p=>permissions.includes(p)):permissions.includes(lesson.permission));
  const guides = {
    star: {where:'Menu → Mailbox → your practice inquiry', how:[
      'Select Open practice screen below. It opens your assigned inquiry directly.',
      'Find the action bar above the message. On a small screen, the actions may appear as icons.',
      'Choose Star (the outlined star icon). The control changes to Unstar when the message is starred.',
      'Return to this panel and choose Check My Work.'
    ], target:'The inquiry is starred.'},
    archive: {where:'Mailbox → action bar above your inquiry', how:[
      'Select Open practice screen to open your assigned inquiry.',
      'Choose Archive in the message action bar (the archive-box icon).',
      'Open Menu, then look under MAIL FOLDERS and choose Archive.',
      'Find your inquiry using its TRAINING subject. Leave it archived, then choose Check My Work.'
    ], target:'Your inquiry is stored in Archive.'},
    restore: {where:'Menu → MAIL FOLDERS → Archive → your inquiry', how:[
      'Open Menu and choose Archive under MAIL FOLDERS.',
      'Open your TRAINING inquiry. If needed, search using the unique prefix shown in this task.',
      'Choose Restore in the action bar above the message (the restore-arrow icon).',
      'Open Inbox to verify it has returned, then choose Check My Work.'
    ], target:'Your inquiry is back in Inbox.'},
    draft: {where:'Your inquiry → Reply → To, Subject, and Message', how:[
      'Select Open practice screen, then choose Reply in the action bar above your inquiry.',
      'In the reply window, check To is avery.morgan@example.com. Leave the reply subject in place.',
      'Click the Message field and type “Practice reply”, followed by a short sample response.',
      'Wait until the status beneath the fields says Draft saved. Choose Close at the top of the reply window.',
      'Choose Reply again and inspect the restored text. Do not choose Send. Use Check My Work when ready.'
    ], target:'A saved reply draft contains Practice reply and the assigned recipient.'},
    contact: {where:'Menu → Church Directory → Contacts → contact details → Edit contact', how:[
      'Select Open practice screen and choose Contacts if another directory tab is selected.',
      'Find the directory Search field and enter your unique TRAINING prefix from this task. Clear unrelated filters if no result appears.',
      'Open your Visitor record, then select Edit contact (the pencil icon at the top of the details window).',
      'Under Basic Information, find Preferred name and enter “Avery”. Leave the other contact fields unchanged.',
      'Use the form’s save button. Reopen the contact to verify Preferred name, then choose Check My Work.'
    ], target:'Your assigned Visitor has Preferred name Avery.'},
    rental: {where:'Menu → Facility Rentals → your request → rental decision controls', how:[
      'Select Open practice screen. Read the request date, start/end times, and practice room.',
      'Choose View Schedule in the rental details. Compare the request with the approved booking for the same practice room and times.',
      'Return through Menu → Facility Rentals and reopen your assigned request. Open practice screen also returns you to it.',
      'Choose Decline in the rental decision controls. Do not choose Approve for this overlapping request.',
      'Reopen the request to verify its declined status, then choose Check My Work. No reply email is required.'
    ], target:'The overlapping request is declined; the existing approved booking remains unchanged.'},
    newsletter: {where:'Menu → Newsletter → Step 2: Write Newsletter → View Records', how:[
      'Select Open practice screen. Under Step 2: Write Newsletter, find Subject line.',
      'Copy the exact subject from this task into Subject line, including your unique TRAINING prefix.',
      'Find 02. Welcome (left-aligned body) and enter “Practice welcome”. Leave real recipients and delivery controls alone.',
      'Scroll to Step 3: Review and Send and choose Save Draft, not Send Now or Schedule for Later. Confirm the save if asked.',
      'Below the editor, expand View Records and choose Drafts. Open your saved draft using its displayed record action and inspect the restored content.',
      'Choose Check My Work. This verifies saved draft content, not email delivery.'
    ], target:'Your uniquely named newsletter is a saved draft containing Practice welcome.'},
    photo: {where:'Menu → Photos → upload fields → Add Photos', how:[
      'Have an approved synthetic practice image ready on your device. Select Open practice screen.',
      'In the upload form, find Album name and copy the exact album name from this task.',
      'In Caption, enter “Practice photo”. Tags are optional for this exercise.',
      'Choose photos opens your device’s file picker. Select a JPG, PNG, GIF, or WebP no larger than 10 MB.',
      'Choose Add Photos near the top of the Photos section and wait for the upload result.',
      'Use Filter Album to find your album if needed. Open the uploaded thumbnail to inspect the image, then choose Check My Work.'
    ], target:'The image exists in storage and its gallery record has the assigned album and caption.'}
  };
  return lessons.map(lesson=>({...lesson,guides:lesson.guides||lesson.steps.map(step=>guides[step[3]]),requires:({'finance-edit':['finance-income'],'finance-void':['finance-edit'],'access-restore':['access-change']})[lesson.id]||[]}));
}
export function progressAfterCheck(progress, lesson, result) {
  if(!result.ok)return progress;
  const current=Number(progress[lesson.id]||0);
  return {...progress,[lesson.id]:Math.min(current+1,lesson.steps.length)};
}

export function lessonsForModule(lessons,module,currentId='') {
 const current=lessons.find(l=>l.id===currentId);
 if(module==='calendar' && current?.module==='rentals')return [current];
 return lessons.filter(l=>l.module===module);
}
// Keep a rental lesson active while its task opens the related calendar.
export function lessonForModule(lessons,progress,module,currentId='') {
 const current=lessons.find(l=>l.id===currentId);
 if(module==='calendar' && current?.module==='rentals')return current;
 const matches=lessonsForModule(lessons,module,currentId);
 return matches.find(l=>l.id===currentId)||matches.find(l=>(progress[l.id]||0)<l.steps.length)||matches[0]||null;
}
