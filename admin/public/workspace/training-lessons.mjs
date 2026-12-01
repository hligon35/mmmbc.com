export function trainingLessons(session, permissions) {
  const prefix='TRAINING '+session.id.slice(0,8), id='train-'+session.id;
  return [
    {id:'mail',module:'mail',key:'contact:'+id+'-inquiry',permission:'submissions.manage',title:'Organize a message',workbook:3,
      steps:[
        ['Star your practice inquiry','Open '+prefix+' inquiry and choose Star.','Star marks a conversation for follow-up.','star'],
        ['Archive the inquiry','Choose Archive, then find your inquiry in Archive.','Archiving preserves the original record.','archive'],
        ['Restore the inquiry','In Archive, open your inquiry and choose Restore.','Restoring returns the conversation to Inbox.','restore']]},
    {id:'draft',module:'mail',key:'contact:'+id+'-inquiry',permission:'submissions.manage',title:'Save a reply draft',workbook:3,
      steps:[['Write and save a reply','Reply to your inquiry. Keep avery.morgan@example.com as To. Include “Practice reply” in the body. Wait for Draft saved, close, and reopen the reply. Do not send.','Check recipient and draft status; Close saves the draft.','draft']]},
    {id:'directory',module:'directory',permission:'directory.manage',title:'Correct a contact',workbook:6,
      steps:[['Update your practice visitor','Search for '+prefix+' Visitor. Edit Preferred name to Avery, save, then reopen the contact.','Search by your unique prefix so you do not edit another learner’s record.','contact']]},
    {id:'rental',module:'rentals',key:'facility_rental:'+id+'-rental',permission:'submissions.manage',title:'Review a rental conflict',workbook:4,
      steps:[['Check the schedule and decline a conflict','Open '+prefix+' rental, choose View Schedule, and compare it with your approved booking for the same room and times. Return to the request and choose Decline.','An approved booking already occupies this practice room. A decision does not send an email.','rental']]},
    {id:'newsletter',module:'newsletter',permission:'newsletter.manage',title:'Prepare a newsletter draft',workbook:7,
      steps:[['Save and inspect a draft','Set Subject line to “'+prefix+' Weekly Update”. Put “Practice welcome” in Welcome. Choose Save Draft, then View Records > Drafts and reopen your draft. Do not send or schedule.','Use the unique subject exactly. External delivery stays blocked.','newsletter']]},
    {id:'photos',module:'photos',permission:'photos.manage',title:'Upload a gallery photo',workbook:9,
      steps:[['Upload and verify a photo','Upload an approved synthetic image to Album name “'+prefix+' Photos” with Caption “Practice photo”. Open the saved photo to inspect it.','Use a JPG, PNG, GIF, or WebP up to 10 MB. Never upload private member information.','photo']]}
  ].filter(lesson=>permissions.includes(lesson.permission));
}
export function progressAfterCheck(progress, lesson, result) {
  if(!result.ok)return progress;
  const current=Number(progress[lesson.id]||0);
  return {...progress,[lesson.id]:Math.min(current+1,lesson.steps.length)};
}
