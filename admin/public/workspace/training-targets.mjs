// Explicit control contracts, shared with the server curriculum; no heading fallbacks.
const targets={
 mail:[['[data-training-target="mail-star"]','Open your assigned inquiry; choose Star or Unstar in its message actions.'],['[data-training-target="mail-archive"]','Open your inquiry in Inbox; choose Archive.'],['[data-training-target="mail-restore"]','Open Archive and your inquiry; choose Restore.']],
 draft:[['[data-training-target="mail-reply"]','Open your inquiry and choose Reply. In the reply dialog use To and Message; Close saves the draft.']],
 directory:[['#directoryContactsSearchDesktop, #directoryContactsSearch','#1 Open Contacts. If needed expand Filters to use Search; open your Visitor, then Edit contact → Preferred name.']],
 rental:[['[data-training-target="rental-schedule"]','Open your assigned rental and choose View Schedule. Return to the request to Decline.']],
 newsletter:[['#newsletterSubject','Open the newsletter editor and use Subject line.']],
 photos:[['#photoUploadForm input[name="album"]','Select the Photos tab, then Album name in the upload form.']],
 'mail-controls':[['[data-training-target="mail-search"]','Open Mailbox and use Search conversations.'],['[data-training-target="mail-compose"], [data-training-target="mail-reply"]','Choose New Message or open your assigned inquiry, then Reply. Read-only roles should observe the workbook.']],
 'rental-controls':[['[data-training-target="rental-schedule"]','Open your assigned rental, then View Schedule.']],
 'calendar-controls':[['[data-training-target="schedule-month"]','Use Schedule month, then Refresh.']],
 'calendar-create':[['[data-training-target="manage-events"]','Choose Manage church events, then enter Title, Date, and Time.']],
 'calendar-edit':[['[data-training-target="manage-events"]','Choose Manage church events and find your assigned title.']],
 'directory-fields':[['#directoryContactPreferredName, #directoryContactsSearchDesktop, #directoryContactsSearch','Open Contacts, search for your Visitor, open it and choose Edit contact.'],['#subTabBtn-directory-subscribers','Choose Subscribers to inspect the fictional subscriber.']],
 'directory-group':[['#directoryAddGroupBtn, #subTabBtn-directory-groups','Open Groups, then Add Directory Group.']],
 'directory-list':[['#directoryAddListBtn, #subTabBtn-directory-groups','Open Groups, then Add Email List.']],
 'directory-files':[['#directoryImportBtn','Choose Import Contacts to inspect the file dialog; cancel unassigned imports.']],
 'newsletter-controls':[['#newsletterSubject','Use Subject line in Step 2.'],['#newsletterScheduleTimezone','Inspect the scheduling controls in Step 3, including Time zone.']],
 'announcement-create':[['#announceForm input[name="title"], #subTabBtn-content-announcements','Choose Announcements, then Title.']],
 'bulletin-create':[['#bulletinForm input[name="title"], #subTabBtn-content-bulletins','Choose Bulletins, then Bulletin title.']],
 'content-management':[['#subTabBtn-content-announcements','Choose Announcements to inspect expiry; choose Bulletins to inspect display timing.']],
 'photo-controls':[['#photoSort','Open Photos to inspect Sort and album controls.'],['#r2PrefixInput','Expand Advanced tools, then Photo Storage to inspect its path field.']],
 'finance-income':[['[data-finance-tab="record"]','Choose Record Money, then Money Received.']],
 'finance-expense':[['[data-finance-tab="record"]','Choose Record Money, then Money Spent.']],
 'finance-edit':[['[data-finance-tab="review"]','Choose Review Transactions; find your assigned Income and open Edit transaction.']],
 'finance-void':[['[data-finance-tab="review"]','Choose Review Transactions; find your assigned Income and choose Void.']],
 'finance-lists':[['[data-finance-tab="record"]','Choose Record Money → Details → Manage Categories & Funds.']],
 'finance-reports':[['[data-finance-tab="reports"]','Choose Reports & Printing.'],['[data-finance-tab="zeffy"]','Choose Zeffy Donations to inspect connection status without synchronization.']],
 'finance-export':[['[data-finance-tab="reports"]','Choose Reports & Printing → Export Transactions.']],
 'report-controls':[['[data-training-target="report-range"]','Choose the report date range, then Refresh.']],
 'access-change':[['#settingsUserSearch','Search for the disposable practice email; use its role/status controls.']],
 'access-restore':[['#settingsUserSearch','Search for the disposable practice email and restore its non-active baseline.']],
 'access-controls':[['#settingsAddUserForm input[type="email"]','Inspect Add administrator; open Standard role permissions for the role mapping.']],
 'support-controls':[['#supportForm [name="message"]','Open Settings & Support and inspect the support Message field.'],['#supportForm [name="message"]','Use the support Message field to describe an error without private information.']]
};
export function trainingTargets(lesson){
 const entries=targets[lesson.id];
 if(!entries || entries.length!==lesson.steps.length)throw Error('Missing explicit training target: '+lesson.id);
 return entries.map(([selector,help])=>({selector,help:help.replace('#1 ','')}));
}
