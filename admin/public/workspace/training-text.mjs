// Tokenize plain directions, never HTML. Longest control labels take precedence.
const controls=['Open practice screen','Check My Work','Check my work','Show hint','Hide hint','View Records','Save Draft','Draft saved','Subject line','Week of date','Filter by group','Subscriber list','Schedule for Later','Send Now','Send Test','Preferred name','Basic Information','Edit contact','Church Directory','Facility Rentals','View Schedule','Open Rental Record','Album name','Filter Album','Search tags','Choose photos','Add Photos','Contact type','Reply','To','Subject','Message','Welcome','Caption','Tags','Archive','Inbox','Deleted','Sent','Restore','Unstar','Star','Decline','Approve','Reopen','Contacts','Drafts','History','Scheduled','Newsletter','Photos','Mailbox','Open Menu','Menu','Close','Send'];
const escaped=controls.sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
const pattern=new RegExp('“[^”]+”|\\b(?:'+escaped.join('|')+')\\b','g');
export function trainingTextParts(value){
 const text=String(value??''),parts=[];let at=0;
 for(const match of text.matchAll(pattern)){
  if(match.index>at)parts.push({kind:'text',text:text.slice(at,match.index)});
  parts.push({kind:match[0].startsWith('“')?'value':'control',text:match[0]});at=match.index+match[0].length;
 }
 if(at<text.length)parts.push({kind:'text',text:text.slice(at)});
 return parts;
}
