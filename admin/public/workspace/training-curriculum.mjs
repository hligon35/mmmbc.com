import {trainingPrefix} from './training-navigation.mjs';
// Additional configuration walkthroughs. Questions check understanding, not external delivery.
export function configurationLessons(session) {
 const p=trainingPrefix(session);
 const result=[];
 const quiz=(title,where,how,question,options,answer,hint)=>({title,where,how,question,options,answer,hint});
 function add(id,module,permission,title,workbook,topics){
  result.push({id,module,permission,title,workbook,
   steps:topics.map(t=>[t.title,t.how[0],t.hint,'knowledge',{question:t.question,options:t.options,answer:t.answer}]),
   guides:topics.map(t=>({where:t.where,how:t.how,target:'Review the displayed result, then answer the knowledge check. This checks understanding; it does not verify every screen interaction.'}))});
 }
 function practice(id,module,permission,title,workbook,where,how,target,check){
  result.push({id,module,permission,title,workbook,steps:[[title,how[0],'Use only records with your unique training prefix.',check]],guides:[{where,how,target}]});
 }
 add('mail-controls','mail','submissions.view','Mailbox search, folders, and delivery status',3,[
  quiz('Find and filter a message','Menu → Mailbox → search and list controls',[
   'Open Menu, then Mailbox. Locate the search field and enter your unique prefix: “'+p+'”.',
   'Compare All, Unread, and Starred. Open Menu and compare Inbox, Unread, Starred, Sent, Archive, and Deleted under MAIL FOLDERS.',
   'Compare Contact messages and Facility rentals under SUBMISSIONS. Use Refresh and Previous/Next page controls.',
   'Open a result and inspect sender, subject, conversation history, and previous/next conversation controls. Clear the search when finished.'
  ],'A message is missing. What should you check first?',['Delete the other messages.','Check the search, folder, category, filters, and page.','Create another account.'],1,'Folders and filters can hide an existing record.'),
  quiz('Understand compose and delivery controls','Mailbox → New Message or Reply',[
   'If your role permits writing, locate New Message and Reply; inspect To, Subject, Message, Send, Close, and Discard draft. Read-only roles should observe these in the workbook instead.',
   'Explain Draft saved versus a failed draft save. Locate Retry only when an actual failed draft offers it; do not induce a technical failure.',
   'Inspect Sent/history and available Retry send. Only the original sender can retry eligible outgoing messages.',
   'Keep external email blocked. Do not repeatedly press Send to resolve an uncertain status.'
  ],'Does “Accepted by email service” prove delivery?',['Yes, it proves the recipient read it.','No. It only records provider acceptance.'],1,'Saved, accepted, delivered, and read are different outcomes.')
 ]);
 add('rental-controls','rentals','submissions.view','Rental details, decisions, and follow-up',4,[
  quiz('Inspect the entire rental workflow','Menu → Facility Rentals → assigned request',[
   'Open the assigned request. Inspect requester, contact details, audience, purpose, event date, start/end times, facilities, and submitted form details.',
   'Use View Schedule to compare events and bookings. Return using Open Rental Record or Facility Rentals.',
   'Where permitted, inspect Approve, Decline, and Reopen. Use only assigned practice decisions; refresh if the record changed.',
   'Inspect Reply and mailbox organization actions. A saved decision requires separate approved communication; no real mail is sent in preview.'
  ],'What does Reopen do?',['Returns the rental decision to pending.','Deletes the request.','Sends a confirmation email.'],0,'Decision status and message delivery are separate.')
 ]);
 add('calendar-controls','calendar',['events.view','submissions.view'],'Calendar and agenda controls',5,[
  quiz('Browse church events and rentals','Menu → Calendar / Schedule',[
   'Select the month containing your practice rentals. Use Refresh, then read the calendar grid and Agenda.',
   'Open a rental entry and inspect its status. Return to Calendar / Schedule and compare a church event.',
   'Read times in Paducah Central time. Check the date and month before assuming an entry is missing.',
   'Locate Manage church events if your role permits editing. Do not assume an item visible on the calendar is an approved rental.'
  ],'A rental appears on the calendar. Is it necessarily approved?',['Yes.','No. Check its decision status.'],1,'The calendar includes requested rentals as well as approved bookings.')
 ]);
 practice('calendar-create','calendar','events.manage','Create a church event',5,'Calendar / Schedule → Manage church events',[
  'Open Calendar / Schedule, then Manage church events.',
  'Enter Title “'+p+' Planning Meeting”. Choose a future Date and Time “10:00”.',
  'Save the event, return to the month containing it, and choose Refresh.',
  'Reopen the event or inspect its agenda entry, then check your work.'
 ],'Your uniquely named event is stored with a date and time.','event-create');
 add('calendar-edit','calendar','events.manage','Correct and remove a practice event',5,[
  quiz('Use event management actions','Calendar / Schedule → Manage church events',[
   'Find only your “'+p+' Planning Meeting” event. Inspect the edit and remove actions offered for that event.',
   'If the event lesson is complete, change its time using the available editor, save, and verify the corrected calendar entry.',
   'Remove only that disposable event if the trainer approves cleanup. Read the confirmation and refresh the calendar.',
   'If an action is unavailable in the deployed release, note it for the trainer rather than modifying another event.'
  ],'How should you verify an event correction?',['Assume clicking Save worked.','Reopen the event and refresh the correct calendar month.'],1,'Check the stored result and the date/month you are viewing.')
 ]);
 add('directory-fields','directory','directory.manage','Contact fields and subscription consent',6,[
  quiz('Review the full contact editor','Church Directory → Contacts → Edit contact',[
   'Search for your Visitor, open details, and choose Edit contact. In Basic Information inspect First name, Last name, Preferred name, Account number, Contact type, and Status.',
   'Inspect Primary/Secondary email, Mobile/Home phone, Preferred contact method, Membership status, Member since, Ministry or group, and Role.',
   'Inspect Address lines, City, State, Postal code, Birth month/day, Anniversary month/day, and Internal notes. Use fictional values only; leave unknown optional details blank.',
   'Inspect Newsletter status, Consent source, and Consent date. Cancel unassigned changes. Contact membership does not establish subscription consent or administrator access.'
  ],'Does setting Contact type to Member authorize newsletter delivery?',['Yes.','No. Subscription consent is separate.'],1,'Keep directory membership, newsletter consent, and administrator access separate.'),
  quiz('Use details, subscribers, and filters','Church Directory → Contacts / Subscribers',[
   'Read Personal Information, Contact Information, Church Information, Communication Preferences, and Recent Activity in the contact drawer.',
   'Return to Contacts, compare the visible type/status filters and Clear filters, and use Previous/Next when available.',
   'Open Subscribers; inspect email and subscription status. Search for the assigned fictional subscriber.',
   'Do not reactivate an unsubscribed/suppressed address without new approved consent. Close the drawer and clear exercise filters.'
  ],'What should you do with an unsubscribed address?',['Reactivate it to increase recipient count.','Preserve its status unless valid new consent is provided.'],1,'A larger recipient count is not a reason to change consent.')
 ]);
 practice('directory-group','directory','directory.manage','Create a directory group',6,'Church Directory → Groups → Add Directory Group',[
  'Open Groups in Church Directory, then Add Directory Group.',
  'Enter name “'+p+' Group”, review its category/description/status fields, and save.',
  'In the prompts set Category to “ministry”, Description to “Practice group”, and Status to “active”. This release has no group-membership editor in this view.',
  'Choose Edit group to inspect the saved name, category, description and status. Cancel unassigned changes, then check your work.'
 ],'Your uniquely named active group has category ministry and description Practice group.','group-create');
 practice('directory-list','directory','directory.manage','Create an email list',6,'Church Directory → Groups → Add Email List',[
  'Use the wizard’s Prepare additional practice records action first to create your fictional active subscriber.',
  'Open Groups, then Add Email List. Enter name “'+p+' List”, inspect description/status, and save.',
  'Open Subscribers and find “visitor-'+session.id+'@example.com”. Choose Add to List and enter the displayed number or exact name of your training list.',
  'Return to Subscribers and choose Check My Work. The saved-result check verifies list membership; Edit list opens metadata prompts, not a membership table.'
 ],'Your training email list contains your fictional subscriber.','list-create');
 add('directory-files','directory','directory.manage','Import and export contacts',6,[
  quiz('Understand import validation and export scope','Church Directory → Import Contacts / Export',[
   'Choose Import Contacts. Read the displayed CSV requirements and inspect Choose file. Use a trainer-provided fictional CSV only; cancel if none is available.',
   'Inspect any column mapping, duplicate handling, validation, and result summary offered. After a valid practice import, search for two imported people before retrying.',
   'Choose Export. Compare All contacts, Current filtered contacts, and Selected contacts where offered; select only the intended scope.',
   'Open the downloaded CSV, inspect its headings and rows, and keep it on the approved training device.'
  ],'An import result is uncertain. What is the next step?',['Import repeatedly.','Check results and search for the records before retrying.'],1,'Verify saved rows before creating duplicates.')
 ]);
 add('newsletter-controls','newsletter','newsletter.manage','Configure the newsletter editor and records',7,[
  quiz('Configure recipients and all eight sections','Newsletter → Steps 1 and 2',[
   'Compare Filter by group, Subscriber list, and the recipient summary. Use fictional consenting subscribers only.',
   'Inspect Subject line, Week of date, Header, Welcome, Announcements, Events, Ministry updates, Pastor message, Contact line, and Footer line.',
   'Inspect Live Email Template Preview for content, alignment, links, dates, and footers. Expand Advanced: raw message body only to understand its purpose.',
   'Use Save Draft for an assigned draft and reopen it from View Records → Drafts. Avoid changing another learner’s content.'
  ],'Which is the preferred routine editor?',['The structured section fields with preview.','An unfamiliar raw template overwritten without checking.'],0,'Structured fields keep the intended layout and section order.'),
  quiz('Review scheduling, tests, and record states','Newsletter → Step 3 and View Records',[
   'Inspect Date to send, Time to send, and Time zone. Select America/Chicago for church-local scheduling unless instructed otherwise.',
   'Inspect Test email address(es), Send Test, Send Now, Save Draft, and Schedule for Later. Do not send/schedule real delivery in preview.',
   'Expand View Records and compare Drafts, Scheduled, and History. Inspect available reopen/edit/cancel actions on designated examples only.',
   'Explain recipient consent, provider acceptance, and the extra checks needed before a supervised production send. No real delivery is certified by this lesson.'
  ],'Your browser selects another timezone. What should you do?',['Leave it without checking.','Verify and select the intended church-local timezone.'],1,'A date and time without the right timezone can schedule the wrong instant.')
 ]);
 practice('announcement-create','announcements','announcements.manage','Publish a practice announcement',8,'Announcements & Bulletins → Announcements',[
  'Open Announcements. Enter Title “'+p+' Welcome” and Message “Practice announcement”.',
  'Inspect Expires in days and Never expires. Set Expires in days to “7”, leave Never expires unchecked, and check Live Preview.',
  'Choose Post Announcement. Open the corresponding public page on the preview hostname and inspect the result.',
  'Return to the admin and check your work before cleanup.'
 ],'Exactly one uniquely titled announcement is stored with the practice message and a seven-day expiry.','announcement-create');
 practice('bulletin-create','announcements','announcements.manage','Upload a practice bulletin',8,'Announcements & Bulletins → Bulletins',[
  'Select Bulletins. Enter Bulletin title “'+p+' Bulletin”. Choose a synthetic PDF or supported image no larger than 19 MB.',
  'Set Show from and Show until with an end later than the start. Choose a window containing the current time.',
  'Inspect Create matching announcement and its optional title/message fields. Keep it unchecked for this first upload.',
  'Choose Upload Bulletin, inspect the saved record and preview display, then check your work.'
 ],'Exactly one titled bulletin has a currently active display window and an actual stored file. Public appearance requires trainer observation.','bulletin-create');
 add('content-management','announcements','announcements.manage','Expiration, matching announcements, and cleanup',8,[
  quiz('Manage content after publication','Announcements & Bulletins → existing practice records',[
   'Inspect the saved announcement’s expiry and available correction/removal controls. Work only on your unique TRAINING records.',
   'In Bulletins, inspect Create matching announcement and the Announcement title/message fields. Explain when the generated announcement should appear.',
   'Compare Show from/until with the current time and the preview public page. A future bulletin may correctly be absent.',
   'After state-checked lessons are complete, correct or remove your disposable items as assigned. Inspect the separate matching announcement rather than assuming it was removed automatically.'
  ],'A bulletin is scheduled for next month and is absent today. Is that necessarily a failure?',['Yes.','No. Check its display window.'],1,'Publication timing determines when content is visible.')
 ]);
 add('photo-controls','photos','photos.manage','Photo metadata, sorting, display, and storage',9,[
  quiz('Organize and arrange an album','Photos → library toolbar',[
   'Inspect Album name, Caption, Tags, Choose photos, and Add Photos. Use only approved synthetic images.',
   'Compare Sort by date/name and Manual (arranged). Select your album in Arrange Album and use the offered ordering controls.',
   'Use Filter Album, Search tags, Previous/Next pages, and photo preview. Select only your photos and inspect Edit selected photos.',
   'Inspect Show image names on live gallery and Refresh Website Gallery. Restore shared display preferences after an assigned test.'
  ],'Does turning off image names hide the images?',['Yes.','No. It changes displayed names, not image existence.'],1,'Image display preferences are different from deleting or hiding an image.'),
  quiz('Inspect storage and destructive actions','Photos → Photo Storage',[
   'In Photo Storage, inspect Refresh, Up, the path field with Go, and Refresh This Folder.',
   'Browse only your practice folder. Refresh This Folder updates its gallery connection; it does not upload a new file.',
   'Inspect Delete selected photos only with a disposable selection. Check selection scope and confirmation before deleting.',
   'If a separate visibility control is offered, inspect its actual preview effect. Do not treat deletion as a reversible visibility switch.'
  ],'Before deleting selected photos, what matters most?',['Checking that only your disposable images are selected.','Selecting every image to simplify cleanup.'],0,'Bulk actions affect the selection, not just the open image.')
 ]);
 practice('finance-income','finances','finance.record','Record sample income',10,'Church Finances → Record Money',[
  'Choose Money Received, then Continue. In Details choose a date, category, fund, and Amount “25.00”.',
  'In Payment choose a method, enter From / To “'+p+' Income”, and add a fictional memo.',
  'Use Review Entry and Back to inspect or correct details. Choose Save Entry once.',
  'Open Review Transactions and find the entry before retrying any uncertain save. Check your work.'
 ],'One posted income entry for your unique practice name has amount $25.00.','finance-income');
 practice('finance-expense','finances','finance.record','Record a sample expense',10,'Church Finances → Record Money',[
  'Choose Money Spent, then Continue. Set a date, category, fund, and Amount “10.00”.',
  'Choose a payment method, set From / To to “'+p+' Expense”, and add a fictional memo.',
  'Review the direction and amount, then choose Save Entry once.',
  'Use Review Transaction or Review Transactions to locate it. Check your work.'
 ],'One posted expense entry for your unique practice name has amount $10.00.','finance-expense');
 practice('finance-edit','finances','finance.edit_void','Correct a practice transaction',10,'Church Finances → Review Transactions',[
  'Complete Record sample income first. Search for “'+p+' Income”.',
  'Inspect All, Money Received, Money Spent, Search, and Filters. Compare Last 7/30/90 Days, All Dates, From, Through, Category, Fund, Payment method, Apply Filters, and Reset.',
  'Open View transaction on the exact practice entry, then Edit transaction. Change its amount to “30.00”.',
  'Review and choose Save Changes. Reopen it and check your work.'
 ],'Your posted practice income is corrected to $30.00.','finance-edit');
 practice('finance-void','finances','finance.edit_void','Void a disposable transaction',10,'Church Finances → Review Transactions → Void',[
  'Complete the income correction lesson first. Find “'+p+' Income” and inspect its current posted details.',
  'Choose Void on this disposable entry only. Enter Reason for voiding “Training cleanup”.',
  'Read the confirmation and choose Void Transaction.',
  'Verify the entry remains in history with its reason but is excluded from posted totals. Check your work.'
 ],'Your designated income entry is voided with the training reason.','finance-void');
 add('finance-lists','finances','finance.manage_lists','Configure categories and funds',10,[
  quiz('Manage finance lists','Church Finances → Record Money → Details → Manage Categories & Funds',[
   'Open Details in Record Money and choose Manage Categories & Funds.',
   'Inspect Categories and Funds. Use Add only for a trainer-approved uniquely named practice item; remove only that disposable item.',
   'Choose Save Lists to persist an assigned change, or close/cancel if you were only inspecting.',
   'Reopen the manager and category/fund selectors to verify the result. Lists are shared by learners; leave baseline choices intact.'
  ],'Which list item may you remove during training?',['A baseline item used by others.','Only your designated disposable practice item.'],1,'Finance lists are shared configuration.')
 ]);
 add('finance-reports','finances','finance.view','Finance reports, receipts, and giving overview',10,[
  quiz('Read summary and print controls','Church Finances → Reports & Printing',[
   'Inspect Money Flow and Giving Breakdown. Compare This Week and This Month. Money Flow covers all recorded transactions; Giving Breakdown uses the selected period.',
   'Inspect Print Transaction History and Print Selected Receipts. In the receipt picker compare Search, Select All, Clear, Cancel, and Print Selected.',
   'Open an individual transaction’s Receipt/Print Receipt action and inspect the browser print or Save as PDF flow using fictional records.',
   'Explain why a record count or a different date range can produce different results. Do not assume a printed receipt certifies payment processing.'
  ],'Why can the two finance charts differ?',['They can use different time scopes.','Both must always show identical totals.'],0,'Compare scope before interpreting totals.'),
  quiz('Inspect Zeffy status without synchronization','Church Finances → Zeffy Donations',[
   'Open Zeffy Donations. Inspect the displayed connection/status, available date/search controls, and Previous/Next pages.',
   'Read donation details without entering real donor information. If View Campaign IDs and More campaigns are offered, inspect their purpose.',
   'Locate Sync Now when permitted, but keep preview synchronization disabled. Do not add production integration credentials.',
   'Explain how imported gifts, directory contacts, and manual ledger entries differ, and how duplicate counting should be avoided.'
  ],'Should you add production credentials to make sandbox Sync Now run?',['Yes.','No. Keep external synchronization disabled.'],1,'This walkthrough teaches the controls without contacting production providers.')
 ]);
 add('finance-export','finances','finance.export','Export financial records',10,[
  quiz('Choose and verify an export','Church Finances → Reports & Printing → Export Transactions',[
   'Choose This Week or This Month and inspect the rows included in the current range.',
   'Inspect CSV and Google Sheets. Use CSV for a fictional practice download and open it to inspect headings and rows.',
   'Google Sheets is a separate handoff. Review what it will create/open before using it; this lesson does not require publishing or sharing a sheet.',
   'Compare date, type, status, category, fund, payment method, From / To, memo, and amount in the export with the selected records.'
  ],'What should you verify after exporting?',['Only that the button was clicked.','The scope, headings, and actual downloaded rows.'],1,'A download click alone does not establish export correctness.')
 ]);
 add('report-controls','reports',['submissions.view','newsletter.view','finance.view'],'Operational reports and CSV',11,[
  quiz('Configure report scope','Menu → Reports',[
   'Open the main-menu Reports page, which is separate from finance Reports & Printing.',
   'Choose a date preset or enter From date and Through date. Choose Refresh.',
   'Expand/collapse available sections. Inspect Type, Status, Count, and Accepted recipients where shown. Compare one count with its underlying practice records.',
   'Choose Export CSV and inspect its scope, headings, and rows. Missing results should first prompt checking dates and filters.'
  ],'Does an Accepted recipients count prove the messages were delivered?',['No. It records acceptance, not confirmed delivery.','Yes, it proves they were read.'],0,'Reporting counts and actual delivery outcomes are different.')
 ]);
 practice('access-change','access','users.manage','Change a disposable account’s role and status',12,'Access Management → account list',[
  'Use Prepare additional practice records to create the disposable account “practice-'+session.id+'@example.com”. Do not change yourself or a real trainee.',
  'Open Standard role permissions to review the mapping. Find the disposable email using Search by name or email, Role/Status filters, Apply filters, and paging.',
  'Change only that disposable account to Website Manager and Suspended. Read each confirmation and use Confirm change.',
  'Refresh and inspect the saved role/status and recent audit entries. Check your work.'
 ],'Your disposable account is Website Manager and Suspended.','access-change');
 practice('access-restore','access','users.manage','Restore the disposable account',12,'Access Management → your disposable account',[
  'Complete the previous account-change lesson first. Find “practice-'+session.id+'@example.com”.',
  'Return its role to Support Viewer and its status to Pending using the available status actions.',
  'If the UI does not offer a return to Pending, restore Support Viewer and leave it Suspended. Either non-active baseline is acceptable.',
  'Refresh, inspect the saved state and audit, then check your work. Never activate a fictional sign-in identity.'
 ],'Your disposable account is Support Viewer and remains non-active.','access-restore');
 add('access-controls','access','users.manage','Add accounts, review permissions, and confirm changes',12,[
  quiz('Inspect all access-management controls','Menu → Access Management',[
   'Inspect Add administrator: Full name, Email, Role, Status, the role summary, and Add administrator. Use only a trainer-designated disposable identity if creating another record.',
   'Review Standard role permissions and close the dialog. Inspect Search by name or email, Role, Status, Apply filters, Refresh, and Previous/Next.',
   'On your disposable record inspect the offered Activate, Suspend, Reactivate, and Revoke actions. Cancel an unneeded confirmation rather than changing a real account.',
   'Read recent account activity. An application record does not create an identity-provider account or configure Cloudflare Access. Preserve a separate active Administrator.'
  ],'Does adding an example.com administrator record let that person sign in?',['Yes.','No. Identity-provider and Access setup are separate.'],1,'Record creation and identity provisioning are separate steps.')
 ]);
 add('support-controls','settings','support.send','Diagnostics, support, and safe troubleshooting',13,[
  quiz('Inspect diagnostics and compose a support report','Menu → Settings & Support',[
   'Open Settings & Support. If Admin Diagnostics is visible, inspect database/storage status and choose Refresh Diagnostics.',
   'Inspect the support topic and message fields. Draft a fictional issue with the module, time, actions, expected result, and exact error.',
   'Locate Send Message but leave external delivery blocked. Do not include passwords, verification codes, member records, or payment details.',
   'If diagnostics is unavailable for your role, note the limitation and ask your trainer rather than borrowing another account.'
  ],'What belongs in a support report?',['A password and private member records.','Steps, expected result, exact error, and time without secrets.'],1,'A useful report can explain the problem without disclosing private information.'),
  quiz('Respond to errors without creating duplicates','Settings & Support → troubleshooting practice',[
   'For missing records, inspect page, search, filters, date range, pagination, and Refresh.',
   'For an uncertain save/send, inspect the saved record and history before retrying.',
   'For access errors, verify your identity and ask the administrator to check active status and role.',
   'For Preview configuration mismatch or a production redirect, stop practice and report the address. Do not continue training on production.'
  ],'A save response is uncertain. What should you do first?',['Click Save repeatedly.','Inspect the record/history before trying again.'],1,'Avoid duplicate records by checking the actual stored result.')
 ]);
 return result;
}
