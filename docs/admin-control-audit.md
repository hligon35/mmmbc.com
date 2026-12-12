# Admin field and control audit

Scope: the authenticated mailbox workspace and all currently reachable tabs, menus, record states, prompts and dialogs. Repeated rows, desktop/mobile mirrors and parameterized controls are documented as control families; this is not a count of church records. Read-only diagnostics and status explanations are included in the associated topics.

The audit maps **415 control declarations** to **37 reference topics**. These appear as eleven new Field reference lessons, alongside the existing exercises. Every field/control below has an individual explanation in the wizard. Knowledge completion does not certify every UI interaction.

## Workspace navigation and recovery

Module: global. Location: Header, Menu and workspace notices.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Skip to content | Use this keyboard-focus link to bypass repeated navigation and move to the main admin content. It does not change settings or save a form. |  | static:adminSkipLink |
| Close menu | Close the mobile workspace menu and return focus to its toggle. |  | source:workspace/shell.mjs:start:back:button:1 |
| Menu | Open or close workspace navigation; Escape closes the mobile drawer and returns focus to Menu. |  | source:workspace/shell.mjs:start:toggle:button:1 |
| Undo | Reverse the offered mailbox organization change; inspect the restored record afterward. |  | source:workspace/shell.mjs:notice:button:button:1 |
| Dismiss | Dismiss the current notice without changing any record. |  | source:workspace/shell.mjs:notice:button:button:2 |
| Search messages and rental requests | Enter a search and press Enter to open Mailbox results; this searches messages/rentals, not every admin module. |  | source:workspace/shell.mjs:start:search:input:1 |
| New Message | Open a blank compose dialog; use fictional addresses and keep real delivery blocked in preview. |  | source:workspace/shell.mjs:start:button:button:1 |
| Workspace module | Choose an authorized workspace module. Changing modules preserves mounted forms; inspect unsaved changes before signing out. |  | source:workspace/shell.mjs:start:link:a:1 |
| Folder choice | Compare Inbox, Unread, Starred, Sent, Archive and Deleted. Folder selection changes the view, not delivery status. |  | source:workspace/shell.mjs:start:button:button:2 |
| Submission category | Compare Contact messages, Facility rentals, Member rentals and Non-member rentals without altering records. |  | source:workspace/shell.mjs:start:button:button:3 |
| Try Again | Retry loading the failed module; this does not automatically repeat its record mutation. |  | source:workspace/shared.mjs:showError:button:button:1 |
| Dismiss notice | Dismiss the toast; dismissing an error does not retry or roll back the operation. |  | source:admin.js:showToast:dismiss:button:1 |

## Session and unsaved changes

Module: global. Location: Header → Sign out; session warning.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Sign out | Inspect unsaved-change warnings before leaving. Sign in again through the normal protected admin address. |  | source:workspace/shell.mjs:start:header:button:1 |
| Sign out | Inspect unsaved-change warnings before leaving. Sign in again through the normal protected admin address. |  | source:workspace/shell.mjs:start:button:button:4 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:confirmUnsavedChanges:native-dialog:native-dialog:1 |
| Session refresh | Try refreshing session state first. If authentication expired, sign in again through the protected admin address and inspect saved state. |  | source:admin.js:ensureSessionWarningUi:html-button:1 |
| Sign in again | Return to normal authentication; do not borrow another learner’s identity or assume an interrupted save rolled back. |  | source:admin.js:ensureSessionWarningUi:html-button:2 |

## Mailbox collection controls

Module: mail. Location: Mailbox → conversation list.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Sort conversations | Choose Newest first or Oldest first; sorting does not change stored creation times. |  | source:workspace/mailbox.mjs:load:sort:select:1 |
| All / Unread / Starred | Apply the collection filter in addition to the current folder/category/search; reset it before assuming a conversation is missing. |  | source:workspace/mailbox.mjs:load:chips:button:1 |
| Search conversations | Search the current folder/category and reset other filters before assuming a message is missing. |  | source:workspace/mailbox.mjs:load:search:input:1 |
| Open conversation | Open the selected sender/subject row to read its source details, history and available actions. |  | source:workspace/mailbox.mjs:load:row:button:1 |
| Refresh | Reload the current page’s stored data; it does not submit unsaved form values. |  | source:workspace/mailbox.mjs:load:button:button:1 |
| Previous | Go to the previous page/result in the current scope; unavailable page controls are disabled. |  | source:workspace/mailbox.mjs:load:button:button:2 |
| Next | Go to the next page/result within the current scope; this does not create a record. |  | source:workspace/mailbox.mjs:load:button:button:3 |

## Conversation actions and history

Module: mail. Location: Open your assigned inquiry.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Back | Return to the message list or an earlier entry step without submitting a new operation. |  | source:workspace/mailbox.mjs:read:toolbar:button:1 |
| Reply | Open a reply to the assigned inquiry; verify To, Subject and Message and wait for Draft saved. |  | source:workspace/mailbox.mjs:read:button:button:1 |
| Star / Unstar | Toggle the selected conversation’s follow-up marker; it does not send or archive it. |  | source:workspace/mailbox.mjs:read:button:button:2 |
| Mark unread / Mark read | Change the selected conversation’s read marker; unread counts reflect this organization state. |  | source:workspace/mailbox.mjs:read:button:button:3 |
| Archive | Move the conversation to Archive without deleting its original church record. |  | source:workspace/mailbox.mjs:read:button:button:4 |
| Restore | Return an archived/deleted conversation to Inbox and verify it in that folder. |  | source:workspace/mailbox.mjs:read:button:button:5 |
| Delete | Inspect the target and confirmation. In Mailbox this moves organization state to Deleted; content/photo deletion has different effects and is limited to disposable records. |  | source:workspace/mailbox.mjs:read:button:button:6 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:workspace/mailbox.mjs:read:native-dialog:native-dialog:1 |
| Previous | Go to the previous page/result in the current scope; unavailable page controls are disabled. |  | source:workspace/mailbox.mjs:read:button:button:7 |
| Next | Go to the next page/result within the current scope; this does not create a record. |  | source:workspace/mailbox.mjs:read:button:button:8 |
| Retry send | Only the original sender can retry an eligible failed/uncertain outgoing item. Inspect its history; acceptance does not prove delivery, and preview email is blocked. |  | source:workspace/mailbox.mjs:read:button:button:9 |
| Retry send | Only the original sender can retry an eligible failed/uncertain outgoing item. Inspect its history; acceptance does not prove delivery, and preview email is blocked. |  | source:workspace/mailbox.mjs:read:button:button:10 |

## Reply fields, autosave and delivery recovery

Module: mail. Location: Mailbox → New Message or assigned inquiry → Reply.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Confirmation text | Open Review Transactions, then Void on the assigned posted entry. Enter its required Reason for voiding. A reason is required before Void Transaction. |  | source:workspace/mailbox.mjs:compose:input:input:1 |
| Confirmation text | Open Review Transactions, then Void on the assigned posted entry. Enter its required Reason for voiding. A reason is required before Void Transaction. |  | source:workspace/mailbox.mjs:compose:input:input:2 |
| Message | Enter the assigned fictional reply Message; wait for Draft saved and reopen it to inspect. |  | source:workspace/mailbox.mjs:compose:textarea:textarea:1 |
| Close | Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes. |  | source:workspace/mailbox.mjs:compose:form:button:1 |
| Send message | Inspect the recipient, subject, content and saved draft. Preview sends remain blocked; do not use production delivery credentials. |  | source:workspace/mailbox.mjs:compose:button:button:1 |
| Discard draft | Confirm discarding this unsent draft only. This differs from closing, which saves the reply draft. |  | source:workspace/mailbox.mjs:compose:discard:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:workspace/mailbox.mjs:compose:discard:native-dialog:1 |
| Retry | Retry the failed read or draft save offered here only after inspecting the error and saved state. Never assume cancellation rolled a mutation back. |  | source:workspace/mailbox.mjs:saveDraft:button:button:1 |

## Rental decisions and submitted details

Module: rentals. Location: Facility Rentals → assigned request.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Rental decision | Approve, Decline or Reopen only the assigned practice rental after comparing facilities/date/times; Reopen returns the decision to pending. Each decision has a confirmation and does not send mail. |  | source:workspace/mailbox.mjs:renderRental:button:button:1 |
| View Schedule | Open the rental date’s calendar month and compare requested facilities/times and booking statuses. |  | source:workspace/mailbox.mjs:renderRental:button:button:2 |
| Open Rental Record | Return to that rental’s normal record; inspect identity and status before deciding. |  | source:workspace/mailbox.mjs:renderRental:button:button:3 |
| Complete submitted form | Expand the full submitted details. Do not interpret a visible request as an approved booking. |  | source:workspace/mailbox.mjs:renderRental:summary:summary:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:workspace/mailbox.mjs:decide:native-dialog:native-dialog:1 |

## Schedule navigation and record links

Module: calendar. Location: Calendar / Schedule.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Schedule month | Choose the month containing the assigned event/rental, then inspect the grid and Agenda; church times are America/Chicago. |  | source:workspace/views.mjs:calendar:month:input:1 |
| Calendar item | Open the exact grid entry: a rental opens its record; a church event opens event management. Inspect the title/date/time before editing. |  | source:workspace/views.mjs:load:button:button:1 |
| Agenda record | Open Rental or Edit Event according to the row’s type. Grid/agenda presence is not proof of rental approval. |  | source:workspace/views.mjs:load:button:button:2 |
| Refresh | Reload the current page’s stored data; it does not submit unsaved form values. |  | source:workspace/views.mjs:calendar:button:button:1 |
| Manage church events | Open the event create/edit/print controls; return through Calendar navigation to inspect its month. |  | source:workspace/views.mjs:calendar:button:button:2 |

## Event fields, corrections and removal

Module: calendar. Location: Calendar → Manage church events.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Title | Enter the exact assigned fictional title and keep it distinguishable from other learners’ records. Constraints: required. |  | static:eventForm:input:title:Title |
| Date | Choose the assigned event date; the creation exercise requires a future church-local date. Constraints: required. |  | static:eventForm:input:date:Date |
| Time | Use the event time picker and verify AM/PM. The creation exercise requires 10:00; event and newsletter scheduling are separate. |  | static:eventTime |
| Add Event | Save the assigned event once, inspect its date/time, then refresh the correct calendar month. |  | static:eventForm:button:Add Event |
| Hour | Enter a 12-hour value from 1 through 12. Inspect the paired minutes and AM/PM before saving the event or newsletter schedule. |  | source:admin.js:initTimePicker:hour:input:1 |
| Minute | Enter minutes from 00 through 59 and inspect the paired hour and AM/PM. |  | source:admin.js:initTimePicker:minute:input:1 |
| AM/PM | Choose AM or PM explicitly; 12 AM is midnight and 12 PM is noon. Verify the full time and timezone. |  | source:admin.js:initTimePicker:ampm:input:1 |
| Title | Enter the exact assigned fictional title and keep it distinguishable from other learners’ records. |  | source:admin.js:renderEvents:titleInput:input:1 |
| Date | Choose the assigned event date; the creation exercise requires a future church-local date. |  | source:admin.js:renderEvents:dateInput:input:1 |
| Time | Use the event time picker and verify AM/PM. The creation exercise requires 10:00; event and newsletter scheduling are separate. |  | source:admin.js:renderEvents:timeInput:input:1 |
| Expand saved record | Expand the saved event/announcement/bulletin summary and inspect its title, timing and content before editing. |  | source:admin.js:renderEvents:summary:summary:1 |
| Save | Inspect the exact edited record and confirmation; save once, reload and verify supported stored fields before retrying an uncertain result. |  | source:admin.js:renderEvents:save:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:renderEvents:native-dialog:native-dialog:1 |
| Cancel | Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state. |  | source:admin.js:renderEvents:cancel:button:1 |
| Edit | Open the selected posted transaction for correction. Editing is disabled for voided entries and roles lacking finance.edit_void. |  | source:admin.js:renderEvents:edit:button:1 |
| Delete | Inspect the target and confirmation. In Mailbox this moves organization state to Deleted; content/photo deletion has different effects and is limited to disposable records. |  | source:admin.js:renderEvents:del:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:renderEvents:native-dialog:native-dialog:2 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:native-dialog:native-dialog:9 |

## Event printing scopes

Module: calendar. Location: Manage church events → Print events.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Print events | Expand print scope choices. Printing/Save as PDF output requires trainer inspection. |  | static:eventsPrintMenu:summary:Print events |
| All events | Open a print view of all events; check the scope before using browser print controls. |  | static:printEventsAllBtn |
| Group (same title) | Choose an event title to print the events sharing that title; inspect dates and included rows. |  | static:printEventsGroupTitle |
| Print group | Print events matching the chosen title; inspect which dates/rows are included. |  | static:printEventsGroupBtn |
| Single event | Choose the exact event to print; check its title/date before opening print preview. |  | static:printEventId |
| Print event | Open a print view for the selected event; output is not automatically verified by training. |  | static:printEventBtn |

## Contact search, filters, selection and actions

Module: directory. Location: Church Directory → Contacts.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Add Contact | Open the contact editor for a designated fictional record. Inspect duplicate warnings and consent fields before saving. |  | static:directoryAddContactBtn |
| Contacts | Open ordinary contact records; directory membership, subscriptions and administrator accounts remain separate. |  | static:subTabBtn-directory-contacts |
| Filters | Expand the full contact filters on a small screen; desktop and mobile controls mirror the same filter state. |  | static:directoryContactsFiltersToggle |
| Search | Enter an identifying practice name/address, then inspect filters and page if no match appears. |  | static:directoryContactsSearch |
| Status | Select the intended record status. Active, inactive and archived affect directory use; subscription and administrator statuses are separate. | All = all; Active = active; Inactive = inactive; Archived = archived | static:directoryContactsStatus |
| Contact type | Choose the directory classification: Member, Visitor, One-Time Donor, Repeat Donor, Sponsor, Volunteer, Staff, Ministry Leader or Other. This does not grant account permissions. | All = all; Member = member; Visitor = visitor; One-Time Donor = one_time_donor; Repeat Donor = repeat_donor; Sponsor = sponsor; Volunteer = volunteer; Staff = staff; Ministry Leader = ministry_leader; Other = other | static:directoryContactsType |
| Group | Filter contacts by actual group membership; this is different from the descriptive Ministry or group text. | All = all | static:directoryContactsGroup |
| Newsletter | Filter contacts by newsletter status without changing subscription consent. | All = all; Subscribed = subscribed; Pending = pending; Unsubscribed = unsubscribed; Not Subscribed = not_subscribed | static:directoryContactsNewsletter |
| Missing information | Choose the missing-data category to find incomplete records; clear it before searching the whole directory. | All = all; Missing Email = missing_email; Missing Phone = missing_phone; Missing Email and Phone = missing_both | static:directoryContactsMissing |
| Clear filters | Clear search/filter restrictions and recheck the results before creating a duplicate. |  | static:directoryContactsClearFiltersBtn |
| Search | Enter an identifying practice name/address, then inspect filters and page if no match appears. |  | static:directoryContactsSearchDesktop |
| Status | Select the intended record status. Active, inactive and archived affect directory use; subscription and administrator statuses are separate. | All = all; Active = active; Inactive = inactive; Archived = archived | static:directoryContactsStatusDesktop |
| Contact type | Choose the directory classification: Member, Visitor, One-Time Donor, Repeat Donor, Sponsor, Volunteer, Staff, Ministry Leader or Other. This does not grant account permissions. | All = all; Member = member; Visitor = visitor; One-Time Donor = one_time_donor; Repeat Donor = repeat_donor; Sponsor = sponsor; Volunteer = volunteer; Staff = staff; Ministry Leader = ministry_leader; Other = other | static:directoryContactsTypeDesktop |
| Group | Filter contacts by actual group membership; this is different from the descriptive Ministry or group text. | All = all | static:directoryContactsGroupDesktop |
| Newsletter | Filter contacts by newsletter status without changing subscription consent. | All = all; Subscribed = subscribed; Pending = pending; Unsubscribed = unsubscribed; Not Subscribed = not_subscribed | static:directoryContactsNewsletterDesktop |
| Missing information | Choose the missing-data category to find incomplete records; clear it before searching the whole directory. | All = all; Missing Email = missing_email; Missing Phone = missing_phone; Missing Email and Phone = missing_both | static:directoryContactsMissingDesktop |
| Clear filters | Clear search/filter restrictions and recheck the results before creating a duplicate. |  | static:directoryContactsClearFiltersBtnDesktop |
| Prev | Go to the previous page of the current filtered results; this does not change a record. |  | static:directoryContactsPrevBtn |
| Next | Go to the next page/result within the current scope; this does not create a record. |  | static:directoryContactsNextBtn |
| Edit contact | Open the selected contact’s editor; verify its unique identity before changing fields. |  | static:directoryDrawerEditBtn |
| Close contact details | Close the read-only contact details drawer and return to the current filtered list. |  | static:directoryContactDrawerCloseBtn |
| Page or list prompt | Enter a valid page within the displayed range, or the displayed list number/exact name. Cancel to preserve the current view/membership. |  | source:admin-directory.js:promptPageNumber:raw:promptText:1 |
| Page jump | Activate the page indicator and enter a page within the displayed range; cancel to retain the current page. |  | source:admin-directory.js:bindPageInfoJump:interaction:interaction:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin-directory.js:submitContactForm:proceed:native-dialog:1 |
| View contact | Open read-only contact details and Recent Activity. Confirm the unique person before Edit contact. |  | source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:1 |
| Edit contact | Open the selected contact’s editor; verify its unique identity before changing fields. |  | source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:2 |
| Archive contact | Archive only the designated disposable contact after confirmation; archiving is distinct from unsubscribe and from account revocation. |  | source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:3 |
| View contact | Open read-only contact details and Recent Activity. Confirm the unique person before Edit contact. |  | source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:4 |
| Edit contact | Open the selected contact’s editor; verify its unique identity before changing fields. |  | source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:5 |
| Archive contact | Archive only the designated disposable contact after confirmation; archiving is distinct from unsubscribe and from account revocation. |  | source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:6 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin-directory.js:archiveContact:ok:native-dialog:1 |
| Select record | Toggle this exact row/photo/receipt selection. Inspect the selected count and action scope before a bulk operation. |  | source:admin-directory.js:renderContacts:html-input:1 |

## Contact identity and status fields

Module: directory. Location: Contacts → Add Contact or Edit contact.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Close | Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes. |  | static:directoryContactDialogCloseBtn |
| First name | Enter the fictional contact’s given name; this required field identifies the contact. Constraints: required. |  | static:directoryContactFirstName |
| Last name | Enter the fictional surname; keep the unique practice identity distinguishable. Constraints: required. |  | static:directoryContactLastName |
| Preferred name | Enter the name used when addressing the contact, without replacing the legal/given name. |  | static:directoryContactPreferredName |
| Account number | Keep the generated identifier unless the trainer assigns a correction; it is not a payment or sign-in credential. |  | static:directoryContactAccountNumber |
| Contact type | Choose the directory classification: Member, Visitor, One-Time Donor, Repeat Donor, Sponsor, Volunteer, Staff, Ministry Leader or Other. This does not grant account permissions. Constraints: required. | Member = member; Visitor = visitor; One-Time Donor = one_time_donor; Repeat Donor = repeat_donor; Sponsor = sponsor; Volunteer = volunteer; Staff = staff; Ministry Leader = ministry_leader; Other = other | static:directoryContactType |
| Status | Select the intended record status. Active, inactive and archived affect directory use; subscription and administrator statuses are separate. Constraints: required. | Active = active; Inactive = inactive; Archived = archived | static:directoryContactStatus |
| Save Contact | Validate and save the fictional contact once. Inspect errors/duplicate warnings and reopen the saved record before retrying an uncertain save. |  | static:directoryContactSaveBtn |
| Cancel | Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state. |  | static:directoryContactCancelBtn |

## Email, phone and contact preferences

Module: directory. Location: Contact editor → Contact Information.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Primary email | Enter the fictional primary email; check its spelling and duplicate warnings before saving. |  | static:directoryContactPrimaryEmail |
| Secondary email | Enter an alternate fictional address only when assigned; it does not automatically become a subscriber. |  | static:directoryContactSecondaryEmail |
| Mobile phone | Enter a fictional mobile number; this does not enable text-message delivery. |  | static:directoryContactMobilePhone |
| Home phone | Enter a fictional home number only when assigned; leave unknown optional numbers blank. |  | static:directoryContactHomePhone |
| Preferred contact method | Choose Not set, Email, Mobile phone, Home phone or Mail to record the preference; this is not delivery consent. | Not set = ; Email = email; Mobile phone = mobile_phone; Home phone = home_phone; Mail = mail | static:directoryContactPreferredMethod |

## Church information and notes

Module: directory. Location: Contact editor → Church Information.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Membership status | Record the assigned church-membership description; it does not activate a user account. |  | static:directoryContactMembershipStatus |
| Member since | Set the assigned membership start date, or leave the optional date blank when unknown. |  | static:directoryContactMemberSince |
| Ministry or group | Record the contact’s descriptive ministry/group text. This text field does not create group membership. |  | static:directoryContactMinistry |
| Role | Record the contact’s descriptive church role. This field does not change an administrator role. |  | static:directoryContactRole |
| Internal notes | Enter only assigned fictional notes, within 2,500 characters. Private notes are excluded from ordinary exports by default. Constraints: maxlength = 2500. |  | static:directoryContactNotes |

## Address and personal dates

Module: directory. Location: Contact editor → Address and Dates.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Address line 1 | Enter the fictional street address; avoid real member information in preview. |  | static:directoryContactAddress1 |
| Address line 2 | Enter an assigned fictional unit/suite, or leave this optional line blank. |  | static:directoryContactAddress2 |
| City | Enter the fictional city associated with the address. |  | static:directoryContactCity |
| State | Enter the assigned state/region; inspect the complete address before saving. |  | static:directoryContactState |
| Postal code | Enter the assigned fictional postal code as text, preserving any leading zero. |  | static:directoryContactPostalCode |
| Birth month | Use a month from 1 through 12; leave unknown optional birth information blank. Constraints: min = 1; max = 12. |  | static:directoryContactBirthMonth |
| Birth day | Use a valid day for the assigned birth month; do not invent personal details. Constraints: min = 1; max = 31. |  | static:directoryContactBirthDay |
| Anniversary month | Use a month from 1 through 12 for the fictional anniversary, or leave blank. Constraints: min = 1; max = 12. |  | static:directoryContactAnniversaryMonth |
| Anniversary day | Use a valid day for the fictional anniversary month, or leave blank. Constraints: min = 1; max = 31. |  | static:directoryContactAnniversaryDay |

## Newsletter status and consent evidence

Module: directory. Location: Contact editor → Newsletter Preferences.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Newsletter status | Distinguish Not Subscribed, Pending, Subscribed with Recorded Consent and Unsubscribed. Do not reactivate an unsubscribe without new approved consent. | Not Subscribed = not_subscribed; Pending = pending; Subscribed with Recorded Consent = subscribed; Unsubscribed = unsubscribed | static:directoryContactNewsletterStatus |
| Consent source | Choose the evidence source: Website Signup, Written Form, Verbal Permission, Event Registration, Imported with Documented Consent or Other; do not invent evidence. | Not set = ; Website Signup = website_signup; Written Form = written_form; Verbal Permission = verbal_permission; Event Registration = event_registration; Imported with Documented Consent = imported_documented_consent; Other = other | static:directoryContactConsentSource |
| Consent date | Enter the actual assigned consent date only when evidence exists. A date alone does not establish consent. |  | static:directoryContactConsentDate |

## Subscriber filters, status and list actions

Module: directory. Location: Church Directory → Subscribers.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Subscribers | Open subscription records and their consent/delivery statuses. |  | static:subTabBtn-directory-subscribers |
| Search | Enter an identifying practice name/address, then inspect filters and page if no match appears. |  | static:directorySubscribersSearch |
| Status | Filter subscription states such as active, pending, unsubscribed, bounced or suppressed without changing eligibility or consent. | All = all; active = active; pending = pending; unsubscribed = unsubscribed; bounced = bounced; complained = complained; suppressed = suppressed | static:directorySubscribersStatus |
| Source | Filter subscribers by their recorded source; filtering does not change consent evidence. | All = all; Website Signup = website_signup; Written Form = written_form; Verbal Permission = verbal_permission; Event Registration = event_registration; Imported with Documented Consent = imported_documented_consent; Other = other | static:directorySubscribersSource |
| Email list | Filter subscribers by list membership; membership does not override unsubscribe/suppression status. | All = all | static:directorySubscribersList |
| Clear filters | Clear search/filter restrictions and recheck the results before creating a duplicate. |  | static:directorySubscribersClearFiltersBtn |
| Prev | Go to the previous page of the current filtered results; this does not change a record. |  | static:directorySubscribersPrevBtn |
| Next | Go to the next page/result within the current scope; this does not create a record. |  | static:directorySubscribersNextBtn |
| Page or list prompt | Enter a valid page within the displayed range, or the displayed list number/exact name. Cancel to preserve the current view/membership. |  | source:admin-directory.js:pickListByPrompt:raw:promptText:1 |
| View subscriber | Inspect subscription state and details without treating list membership as consent. |  | source:admin-directory.js:renderSubscribers:actionIconButtonHtml:actionIconButtonHtml:1 |
| View subscriber | Inspect subscription state and details without treating list membership as consent. |  | source:admin-directory.js:renderSubscribers:actionIconButtonHtml:actionIconButtonHtml:2 |
| Choose email list | Inspect the numbered eligible lists and enter a number or exact list name; cancel rather than guessing. |  | source:admin-directory.js:updateSubscriberLists:choice:pickListByPrompt:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin-directory.js:bindSubscribersEvents:ok:native-dialog:1 |
| Select record | Toggle this exact row/photo/receipt selection. Inspect the selected count and action scope before a bulk operation. |  | source:admin-directory.js:renderSubscribers:html-input:1 |
| Resend Confirmation | Inspect this pending subscriber’s identity and current status; preview confirmation email remains blocked. |  | source:admin-directory.js:renderSubscribers:html-button:1 |
| Unsubscribe | Confirm unsubscribing only the designated fictional subscription; do not reactivate it without new approved consent. |  | source:admin-directory.js:renderSubscribers:html-button:2 |
| Add to List | Choose an existing eligible email list by its displayed number or exact name. Membership does not override consent/status. |  | source:admin-directory.js:renderSubscribers:html-button:3 |
| Remove from List | Choose one of this subscriber’s current lists by number or exact name; this removes membership, not the subscriber itself. |  | source:admin-directory.js:renderSubscribers:html-button:4 |
| Resend Confirmation | Inspect this pending subscriber’s identity and current status; preview confirmation email remains blocked. |  | source:admin-directory.js:renderSubscribers:html-button:5 |
| Unsubscribe | Confirm unsubscribing only the designated fictional subscription; do not reactivate it without new approved consent. |  | source:admin-directory.js:renderSubscribers:html-button:6 |
| Add to List | Choose an existing eligible email list by its displayed number or exact name. Membership does not override consent/status. |  | source:admin-directory.js:renderSubscribers:html-button:7 |
| Remove from List | Choose one of this subscriber’s current lists by number or exact name; this removes membership, not the subscriber itself. |  | source:admin-directory.js:renderSubscribers:html-button:8 |

## Group and email-list prompt fields

Module: directory. Location: Church Directory → Groups.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Groups | Open directory groups and email lists; edit their metadata through the offered prompts. |  | static:subTabBtn-directory-groups |
| Add Directory Group | Begin the group name/category/description/status prompts. Cancel if no disposable group is assigned. |  | static:directoryAddGroupBtn |
| Add Email List | Begin the list name/description/status prompts. List membership is managed through subscriber actions actually offered. |  | static:directoryAddListBtn |
| Edit group | Edit only the assigned group’s name/category/description/status via the offered prompts. This release has no group-membership editor in this view. |  | source:admin-directory.js:renderGroupsAndLists:actionIconButtonHtml:actionIconButtonHtml:1 |
| Edit list | Edit the assigned email list’s name/description/status. Use Subscriber Add to List/Remove from List for membership. |  | source:admin-directory.js:renderGroupsAndLists:actionIconButtonHtml:actionIconButtonHtml:2 |
| Directory group name: | Enter the exact assigned fictional group name; a name is required and does not add members. |  | source:admin-directory.js:promptAndSaveGroup:name:promptText:1 |
| Group category: | Choose the assigned group category, such as ministry. Blank uses the default ministry category. |  | source:admin-directory.js:promptAndSaveGroup:category:promptText:1 |
| Group description (optional): | Enter the assigned fictional description, or leave it blank for an unassigned optional description. |  | source:admin-directory.js:promptAndSaveGroup:description:promptText:1 |
| Group status (active, inactive, archived): | Enter active, inactive or archived as assigned. Changing status does not create memberships. |  | source:admin-directory.js:promptAndSaveGroup:status:promptText:1 |
| Email list name: | Enter the exact assigned fictional list name; this required name identifies the list in subscriber prompts. |  | source:admin-directory.js:promptAndSaveList:name:promptText:1 |
| Email list description (optional): | Enter an assigned fictional description, or leave blank. |  | source:admin-directory.js:promptAndSaveList:description:promptText:1 |
| List status (active, inactive, archived): | Enter the assigned list status. An active list still requires eligible consenting subscribers. |  | source:admin-directory.js:promptAndSaveList:status:promptText:1 |

## Import, duplicate review and export scopes

Module: directory. Location: Church Directory → Import Contacts / Export.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Import Contacts | Open the CSV file dialog. The displayed workflow names are a checklist; this release imports through its file picker, not separate mapping screens. |  | static:directoryImportBtn |
| Export | Open export scope choices. A generated file must be inspected with the trainer; clicking does not verify its contents. |  | static:directoryExportBtn |
| Close | Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes. |  | static:directoryImportCloseBtn |
| Choose file | Choose a trainer-provided fictional CSV only. Review duplicate skips and consent metadata; do not repeatedly import an uncertain result. Constraints: accept = .csv,text/csv. |  | static:directoryImportFile |
| Close | Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes. |  | static:directoryExportCloseBtn |
| All contacts | Export the complete authorized contact scope, not merely the current filtered page. |  | static:directoryExportForm:input:scope:all_contacts:All contacts |
| Current filtered contacts | Export the contacts matching the current filters; inspect the resulting scope and row count. |  | static:directoryExportForm:input:scope:filtered_contacts:Current filtered contacts |
| Selected contacts | Export only the contact IDs deliberately selected by checkboxes; inspect selection before generating. |  | static:directoryExportForm:input:scope:selected_contacts:Selected contacts |
| Subscribers only | Export the subscriber scope rather than ordinary contact fields; preserve consent and status information. |  | static:directoryExportForm:input:scope:subscribers_only:Subscribers only |
| Generate Export | Generate the CSV for the selected scope; inspect its headings, rows and private-note exclusion on the approved device. |  | static:directoryExportGenerateBtn |

## Photo upload fields and instructions

Module: photos. Location: Photos → upload form.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Add Photos | Upload the selected synthetic files once, then inspect the result before retrying. |  | static:tab-photos:button:Add Photos |
| Photo upload instructions | Open upload guidance to review accepted formats, size limits and metadata before selecting a synthetic image. |  | static:photoHelpBtn |
| Close | Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes. |  | static:photoHelpCloseBtn |
| Album name | Enter your assigned fictional album name exactly, so practice uploads can be found and reset safely. |  | static:photoUploadForm:input:album:Album name |
| Caption | Enter an assigned descriptive label for the synthetic image; this becomes image metadata, not alternative consent. |  | static:photoUploadForm:input:label:Caption |
| Tags (comma-separated) | Enter fictional keywords separated by commas; use Search tags to check filtering later. |  | static:photoUploadForm:input:tags:Tags (comma-separated) |
| Choose photos | Select approved synthetic JPG, PNG, GIF or WebP images within the displayed upload limit; cancel the picker if none are approved. Constraints: required; accept = image/*; multiple. |  | static:photoUploadForm:input:images:Choose photos |

## Photo filters, selection, metadata and visibility

Module: photos. Location: Photos → library toolbar and image actions.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Refresh Website Gallery | Refresh the public gallery connection only after inspecting the practice upload/metadata. This is not proof of public-page appearance. |  | static:exportBtn |
| Edit selected photos | Inspect which photo checkboxes are selected; the prompts change album/tags for that selection. Blank bulk values keep those fields unchanged. |  | static:photoBulkEditBtn |
| Delete selected photos | Inspect the entire selection and confirmation. Delete only designated disposable photos; deletion differs from hiding. |  | static:photoBulkDeleteBtn |
| Close | Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes. |  | static:photoViewCloseBtn |
| Sort | Compare date/name order with Manual (arranged); choose the intended album before manual ordering. | Date (newest) = date-desc; Date (oldest) = date-asc; Name (A–Z) = name-asc; Name (Z–A) = name-desc; Manual (arranged) = manual | static:photoSort |
| Arrange Album | Choose an album when comparing Manual (arranged). This release does not expose drag/arrow reordering controls; selecting Manual alone does not rearrange images. | (Pick an album) =  | static:photoArrangeAlbum |
| Filter Album | Enter the assigned album to narrow the library; clear it before concluding another album is missing. |  | static:photoAlbumFilter |
| Search tags | Enter an assigned tag to filter the library; it does not edit photo tags. |  | static:photoTagFilter |
| Show image names on live gallery | This shared display setting changes whether names appear, not whether images exist. Preserve the baseline preference after trainer-approved inspection. |  | static:photoShowImageNames |
| Prev | Go to the previous page of the current filtered results; this does not change a record. |  | static:photoPrevPageBtn |
| Next | Go to the next page/result within the current scope; this does not create a record. |  | static:photoNextPageBtn |
| Prev | Go to the previous page of the current filtered results; this does not change a record. |  | static:photoPrevPageBtnBottom |
| Next | Go to the next page/result within the current scope; this does not create a record. |  | static:photoNextPageBtnBottom |
| Page or list prompt | Enter a valid page within the displayed range, or the displayed list number/exact name. Cancel to preserve the current view/membership. |  | source:admin.js:photoPromptJumpToPage:raw:native-dialog:1 |
| Page jump | Activate the page indicator and enter a page within the displayed range; cancel to retain the current page. |  | source:admin.js:bindPhotoPageJump:interaction:interaction:1 |
| Select record | Toggle this exact row/photo/receipt selection. Inspect the selected count and action scope before a bulk operation. |  | source:admin.js:renderPhotoGrid:cb:input:1 |
| Hide From Public Gallery | Toggle this photo’s public visibility; the file remains stored. Inspect the saved result and public page separately with your trainer. |  | source:admin.js:renderPhotoGrid:visibilityCheck:input:1 |
| View photo | Open the synthetic photo preview to inspect its appearance; training does not verify visual inspection automatically. |  | source:admin.js:renderPhotoGrid:view:button:1 |
| Edit photo | Open Name/Label, Album and Tags prompts for this photo. Inspect its identity and cancel unassigned changes. |  | source:admin.js:renderPhotoGrid:edit:button:1 |
| Name/Label | Edit the selected synthetic photo’s caption/label. Verify the exact photo before saving; cancel unassigned prompts. |  | source:admin.js:renderPhotoGrid:nextLabel:native-dialog:1 |
| Album | Edit the selected photo’s album. In bulk editing, a blank album keeps existing values; the single-photo editor may use General for blank. |  | source:admin.js:renderPhotoGrid:nextAlbum:native-dialog:1 |
| Tags (comma-separated) | Enter the assigned fictional tags separated by commas; a blank value in bulk editing keeps current tags. |  | source:admin.js:renderPhotoGrid:nextTags:native-dialog:1 |
| Delete photo | Confirm removal of this designated disposable photo only; inspect the target rather than relying on the open album. |  | source:admin.js:renderPhotoGrid:del:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:renderPhotoGrid:ok:native-dialog:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:native-dialog:native-dialog:6 |
| Album | Edit the selected photo’s album. In bulk editing, a blank album keeps existing values; the single-photo editor may use General for blank. |  | source:admin.js:module:nextAlbum:native-dialog:1 |
| Tags (comma-separated) | Enter the assigned fictional tags separated by commas; a blank value in bulk editing keeps current tags. |  | source:admin.js:module:nextTags:native-dialog:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:native-dialog:native-dialog:7 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:confirmed:native-dialog:1 |

## Photo storage folders and destructive controls

Module: photos. Location: Photos → Advanced tools → Photo Storage.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Advanced Photo Tools | Expand Photo Storage to browse only your designated gallery prefix. |  | static:advancedPhotoTools:summary:Advanced Photo Tools |
| Refresh | Reload the current page’s stored data; it does not submit unsaved form values. |  | static:r2RefreshBtn |
| Up | Navigate to the parent storage prefix; this does not delete or synchronize objects. |  | static:r2UpBtn |
| Refresh This Folder | Confirm only the assigned storage prefix before refreshing its gallery connection; no new file is uploaded. |  | static:r2SyncFolderBtn |
| Folder | Enter only the assigned practice storage prefix. Go browses that prefix; it does not upload or synchronize by itself. |  | static:r2PrefixInput |
| Go | Browse the typed storage prefix; inspect the resulting breadcrumb and objects. |  | static:r2GoBtn |
| Storage breadcrumb | Choose a displayed ancestor prefix to navigate within gallery storage; this is not an upload or deletion. |  | source:admin.js:renderR2Breadcrumb:btn:button:1 |
| Open folder | Browse the selected storage prefix and inspect its breadcrumb before Refresh This Folder. |  | source:admin.js:renderR2Tree:openBtn:button:1 |
| View stored file | Open the exact storage object in a new tab; verify its identity without publishing/sharing it. |  | source:admin.js:renderR2Tree:viewBtn:button:1 |
| Delete stored file | Confirm the exact disposable object key. Storage deletion is destructive and differs from hiding a gallery row. |  | source:admin.js:renderR2Tree:delBtn:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:renderR2Tree:native-dialog:native-dialog:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:syncFromR2:ok:native-dialog:1 |

## Announcement create and edit fields

Module: announcements. Location: Announcements & Bulletins → Announcements.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Announcements | Open website announcements, separate from newsletter announcement text. |  | static:subTabBtn-content-announcements |
| Title | Enter the exact assigned fictional title and keep it distinguishable from other learners’ records. Constraints: required; maxlength = 120. |  | static:announceForm:input:title:Title |
| Message | Enter the assigned fictional content, avoiding private member data, secrets and payment details. Constraints: required; maxlength = 5000. |  | static:announceForm:textarea:body:Message |
| Expires in days | Use a positive number of days for expiry; the practice announcement requires 7. Inspect Never expires before posting. Constraints: min = 1; max = 365. |  | static:announceForm:input:expiresInDays:30:Expires in days |
| Never expires | Check only for an approved non-expiring announcement. Uncheck it when the task requires an expiration. |  | static:announceForm:input:neverExpires:Never expires |
| Post Announcement | Post the assigned fictional title/message once after inspecting expiry and preview. Inspect saved state before any retry. |  | static:announceForm:button:Post Announcement |
| Title | Enter the exact assigned fictional title and keep it distinguishable from other learners’ records. |  | source:admin.js:renderAnnouncements:titleInput:input:1 |
| Message | Enter the assigned fictional content, avoiding private member data, secrets and payment details. |  | source:admin.js:renderAnnouncements:bodyInput:textarea:1 |
| Show from (optional) | In the announcement editor this field is displayed but the current announcement API does not persist startsAt. Do not rely on it to delay publication; note this limitation for the trainer. |  | source:admin.js:renderAnnouncements:startsInput:input:1 |
| Show until | Choose an end later than the start. A bulletin outside its saved window may correctly be absent from the public page. |  | source:admin.js:renderAnnouncements:endsInput:input:1 |
| Never expires | Check only for an approved non-expiring announcement. Uncheck it when the task requires an expiration. |  | source:admin.js:renderAnnouncements:neverInput:input:1 |
| Expand saved record | Expand the saved event/announcement/bulletin summary and inspect its title, timing and content before editing. |  | source:admin.js:renderAnnouncements:summary:summary:1 |
| Save | Inspect the exact edited record and confirmation; save once, reload and verify supported stored fields before retrying an uncertain result. |  | source:admin.js:renderAnnouncements:save:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:renderAnnouncements:native-dialog:native-dialog:1 |
| Cancel | Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state. |  | source:admin.js:renderAnnouncements:cancel:button:1 |
| Edit | Open the selected posted transaction for correction. Editing is disabled for voided entries and roles lacking finance.edit_void. |  | source:admin.js:renderAnnouncements:edit:button:1 |
| Delete | Inspect the target and confirmation. In Mailbox this moves organization state to Deleted; content/photo deletion has different effects and is limited to disposable records. |  | source:admin.js:renderAnnouncements:del:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:renderAnnouncements:native-dialog:native-dialog:2 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:native-dialog:native-dialog:8 |

## Bulletin file, display window and matching announcement

Module: announcements. Location: Announcements & Bulletins → Bulletins.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Bulletins | Open scheduled bulletin uploads, separate from announcement records. |  | static:subTabBtn-content-bulletins |
| Bulletin title | Enter the exact fictional title from your assigned bulletin task. Constraints: required; maxlength = 120. |  | static:bulletinForm:input:title:Bulletin title |
| File | Choose a synthetic supported PDF/image; keep it under 19 MB to stay within the Worker request limit including form overhead. Constraints: required; accept = application/pdf,image/*. |  | static:bulletinForm:input:file:File |
| Show from | Choose the local start date/time for display, and inspect the saved result. The bulletin practice window must include the current instant. Constraints: required. |  | static:bulletinForm:input:startsAt:Show from |
| Show until | Choose an end later than the start. A bulletin outside its saved window may correctly be absent from the public page. Constraints: required. |  | static:bulletinForm:input:endsAt:Show until |
| Create matching announcement | Choose whether this bulletin also creates a separate announcement. For the first saved-result upload leave it unchecked; inspect the optional announcement fields when learning the feature. |  | static:bulletinForm:input:createAnnouncement:Create matching announcement |
| Announcement title (optional) | If creating a matching announcement, enter its assigned title; it is separate from the bulletin title. Constraints: maxlength = 120. |  | static:bulletinForm:input:announcementTitle:Announcement title (optional) |
| Announcement message (optional) | If creating a matching announcement, enter its assigned message; inspect the separate resulting announcement. Constraints: maxlength = 5000. |  | static:bulletinForm:textarea:announcementBody:Announcement message (optional) |
| Upload Bulletin | Upload the synthetic file once after checking title, display window and optional matching announcement. |  | static:bulletinForm:button:Upload Bulletin |
| Title | Enter the exact assigned fictional title and keep it distinguishable from other learners’ records. |  | source:admin.js:renderBulletins:titleInput:input:1 |
| Show from | Choose the local start date/time for display, and inspect the saved result. The bulletin practice window must include the current instant. |  | source:admin.js:renderBulletins:startsInput:input:1 |
| Show until | Choose an end later than the start. A bulletin outside its saved window may correctly be absent from the public page. |  | source:admin.js:renderBulletins:endsInput:input:1 |
| Expand saved record | Expand the saved event/announcement/bulletin summary and inspect its title, timing and content before editing. |  | source:admin.js:renderBulletins:summary:summary:1 |
| Open saved bulletin | Open this bulletin’s actual stored file in a new tab; inspect the output with the trainer. |  | source:admin.js:renderBulletins:open:a:1 |
| Save | Inspect the exact edited record and confirmation; save once, reload and verify supported stored fields before retrying an uncertain result. |  | source:admin.js:renderBulletins:save:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:renderBulletins:native-dialog:native-dialog:1 |
| Cancel | Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state. |  | source:admin.js:renderBulletins:cancel:button:1 |
| Edit | Open the selected posted transaction for correction. Editing is disabled for voided entries and roles lacking finance.edit_void. |  | source:admin.js:renderBulletins:edit:button:1 |
| Delete | Inspect the target and confirmation. In Mailbox this moves organization state to Deleted; content/photo deletion has different effects and is limited to disposable records. |  | source:admin.js:renderBulletins:del:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:renderBulletins:native-dialog:native-dialog:2 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:native-dialog:native-dialog:10 |

## Recipient group and subscriber selection

Module: newsletter. Location: Newsletter → Step 1.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Filter by group | Choose the intended directory group to narrow eligible newsletter recipients; inspect the recipient summary and subscription status. | All groups =  | static:newsletterGroupSelect |
| Subscriber list | Select only the intended fictional consenting recipients. Selection is not evidence of consent and does not override unsubscribes. | All subscribers in selected group = __all__ | static:newsletterRecipients |

## Newsletter subject, date and eight sections

Module: newsletter. Location: Newsletter → Step 2.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Subject line | Enter a descriptive fictional subject and inspect it in the preview; use the exact assigned subject for saved-result checks. Constraints: required; maxlength = 140. |  | static:newsletterSubject |
| Week of date | Set the week represented by the newsletter; this date is separate from the scheduled delivery date. |  | static:newsletterWeekOfDate |
| 01. Header (centered) | Edit the header section shown centered in the live email preview; inspect alignment and line breaks. Constraints: maxlength = 400. |  | static:newsletterSectionHeader |
| 02. Welcome (left-aligned body) | Write the welcoming body text; the draft exercise requires Practice welcome. Constraints: maxlength = 2500. |  | static:newsletterSectionWelcome |
| 03. Announcements | Enter approved fictional announcements in this newsletter section; this does not create separate website announcement records. Constraints: maxlength = 2500. |  | static:newsletterSectionAnnouncements |
| 04. Events | Enter the intended event summary; this text does not create calendar events. Constraints: maxlength = 2500. |  | static:newsletterSectionEvents |
| 05. Ministry updates | Enter the assigned fictional ministry updates and inspect their placement in the preview. Constraints: maxlength = 2500. |  | static:newsletterSectionMinistryUpdates |
| 06. Pastor message | Enter the approved sample pastor message; inspect its text and links before any supervised real send. Constraints: maxlength = 2500. |  | static:newsletterSectionPastorMessage |
| 07. Contact line (footer left) | Set the newsletter’s left footer contact text; verify the fictional details in preview. Constraints: maxlength = 200. |  | static:newsletterSectionContactLine |
| 08. Footer line (footer right) | Set the right footer text and inspect wrapping/alignment in preview. Constraints: maxlength = 200. |  | static:newsletterSectionFooterLine |
| Advanced: raw message body | Expand the raw-template reference only when instructed; the structured editor is preferred for routine work. |  | static:newsletterForm:summary:Advanced: raw message body |
| Message body template | This advanced raw body can override the structured result. Inspect its purpose and cancel unassigned edits; routine editing uses the eight sections. Constraints: required; maxlength = 12000. |  | static:newsletterMessage |

## Scheduling, tests, draft and sending controls

Module: newsletter. Location: Newsletter → Step 3.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Date to send | Choose the intended send date only for a trainer-approved schedule; preview delivery stays blocked. |  | static:newsletterScheduleDate |
| Time to send | Set hours, minutes and AM/PM in the offered time picker, then verify the selected timezone and date. |  | static:newsletterScheduleTime |
| Time zone Your browser time zone will be selected automatically. | Explicitly select America/Chicago for church-local scheduling unless instructed otherwise. Do not trust the browser’s default timezone. | America/Chicago = America/Chicago; America/New_York = America/New_York; America/Los_Angeles = America/Los_Angeles; UTC = UTC | static:newsletterScheduleTimezone |
| Test email address(es) Use commas or Enter to add each address. Leave blank to send the test to your signed-in email. | Enter approved test addresses using commas or Enter. Remove an address chip to exclude it; preview test delivery remains blocked. Constraints: maxlength = 800. |  | static:newsletterTestRecipientsInput |
| Send Test | Inspect the intended test recipient chips or signed-in default, then leave real delivery blocked in preview. |  | static:newsletterSendTestBtn |
| Send Now | Inspect subject, content, recipient scope and confirmation; do not attempt real delivery in preview. |  | static:newsletterSendNowBtn |
| Save Draft | Save the practice newsletter without delivery; reopen the matching draft to inspect content. |  | static:newsletterSaveDraftBtn |
| Schedule for Later | Inspect date, time, timezone and recipients, and leave actual scheduled delivery blocked in preview. |  | static:newsletterScheduleBtn |
| Remove test recipient | Remove this address chip from the test-recipient scope; it does not unsubscribe the address. |  | source:admin.js:module:removeBtn:button:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:native-dialog:native-dialog:1 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:native-dialog:native-dialog:2 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:native-dialog:native-dialog:3 |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:native-dialog:native-dialog:4 |

## Draft, scheduled and history record actions

Module: newsletter. Location: Newsletter → View Records.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| View Records | Expand newsletter saved records and compare Drafts, Scheduled and History. |  | static:newsletterRecordsToggle |
| Drafts | Show saved, unsent newsletter drafts; opening a draft does not prove delivery. |  | static:newsletterRecordsTabDrafts |
| Scheduled | Show scheduled records and inspect their status/timezone; preview sending remains blocked. |  | static:newsletterRecordsTabScheduled |
| History | Show historical newsletter records; saved/accepted statuses do not establish reading or delivery. |  | static:newsletterRecordsTabHistory |
| Confirmation | Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion. |  | source:admin.js:module:wireRecordsActions:native-dialog:1 |
| Load newsletter record | Load this exact Draft/Scheduled/History record into the editor. Inspect its state and date before changing or deleting anything. |  | source:admin.js:renderNewsletterRecordsList:html-button:1 |
| Delete newsletter record | Confirm deletion of only the assigned disposable saved newsletter; inspect Drafts/Scheduled/History afterward. |  | source:admin.js:renderNewsletterRecordsList:html-button:2 |

## Money type, details, payment and review controls

Module: finances. Location: Church Finances → Record Money.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Finance tab | Compare Record Money, Review Transactions, Reports & Printing and Zeffy Donations. Unsaved entry changes may require a discard confirmation. |  | source:workspace/finance.mjs:financeRecorder:btn:button:1 |
| Confirmation text | Open Review Transactions, then Void on the assigned posted entry. Enter its required Reason for voiding. A reason is required before Void Transaction. |  | source:workspace/finance.mjs:confirmDialog:input:textarea:1 |
| Cancel | Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state. |  | source:workspace/finance.mjs:confirmDialog:cancel:button:1 |
| Confirm / Discard / Void Transaction | Read the named transaction/action before confirming. Cancel unassigned changes. Void retains history; Discard clears unsaved entry values. |  | source:workspace/finance.mjs:confirmDialog:ok:button:1 |
| Category / Fund / Payment method selector | Choose Category/Fund or Payment method in its current entry/filter context; blank/all filter values are different from required entry values. |  | source:workspace/finance.mjs:selectControl:select:select:1 |
| Entry step | Use Money Type, Details, Payment and Review to revisit reached steps; future steps stay disabled until their prerequisites are reached. |  | source:workspace/finance.mjs:progress:btn:button:1 |
| Money Received | Choose income direction before entering the assigned amount and Received from details. |  | source:workspace/finance.mjs:renderRecord:received:button:1 |
| Money Spent | Choose expense direction before entering the assigned amount and Paid to details. |  | source:workspace/finance.mjs:renderRecord:spent:button:1 |
| Continue | Advance to the next entry step after correcting validation errors; this does not save a transaction. |  | source:workspace/finance.mjs:renderRecord:button:button:1 |
| Date received / Date spent | Choose Money Received or Money Spent, then Continue to Details. Set the fictional transaction date; direction determines whether it says received or spent. |  | source:workspace/finance.mjs:renderRecord:date:input:1 |
| Category | In Record Money choose Continue to Details and select the assigned Category. Entry categories are required; All categories in Filters broadens the result scope. |  | source:workspace/finance.mjs:renderRecord:category:selectControl:1 |
| Fund | In Record Money choose Continue to Details and select the assigned Fund. Entry funds are required; All funds in Filters broadens the result scope. |  | source:workspace/finance.mjs:renderRecord:fund:selectControl:1 |
| Amount | Choose Money Received or Money Spent, then Continue to Details. Enter a positive Amount in increments of 0.01 and inspect it in Review before saving. |  | source:workspace/finance.mjs:renderRecord:amount:input:1 |
| Back | Return to the message list or an earlier entry step without submitting a new operation. |  | source:workspace/finance.mjs:renderRecord:actions:button:1 |
| Manage Categories & Funds | Open the shared category/fund manager from entry Details if your role permits. Preserve baseline values. |  | source:workspace/finance.mjs:renderRecord:button:button:2 |
| Continue | Advance to the next entry step after correcting validation errors; this does not save a transaction. |  | source:workspace/finance.mjs:renderRecord:button:button:3 |
| Payment method | From entry Details choose Continue to Payment, then choose Cash, Check, Card, ACH / Bank, Online or Other when known; this optional description does not process a payment. |  | source:workspace/finance.mjs:renderRecord:method:selectControl:1 |
| Received from / Paid to | From entry Details choose Continue to Payment and enter the exact assigned fictional party name; direction changes the label. This field helps identify duplicates after an uncertain save. |  | source:workspace/finance.mjs:renderRecord:party:input:1 |
| Memo | In the entry Payment step, enter an assigned fictional Memo within 500 characters; do not include member/payment secrets. |  | source:workspace/finance.mjs:renderRecord:memo:textarea:1 |
| Back | Return to the message list or an earlier entry step without submitting a new operation. |  | source:workspace/finance.mjs:renderRecord:button:button:4 |
| Review Entry | Inspect direction, date, category, fund, amount, payment method, party and memo before Save Entry. |  | source:workspace/finance.mjs:renderRecord:button:button:5 |
| Back | Return to the message list or an earlier entry step without submitting a new operation. |  | source:workspace/finance.mjs:renderRecord:button:button:6 |
| Save Changes / Save Entry | Save once after reviewing all displayed details. After an uncertain response inspect Review Transactions before retrying; edit saves update the selected entry. |  | source:workspace/finance.mjs:renderRecord:button:button:7 |
| Print Receipt | Open receipt/print preview for the selected entry; allow pop-ups only as approved and inspect actual output with the trainer. |  | source:workspace/finance.mjs:renderSaved:button:button:1 |
| Review Transaction | Open the saved entry in Review Transactions using its party/category context; verify its stored details. |  | source:workspace/finance.mjs:renderSaved:button:button:2 |
| Record Another | Begin a new blank money-entry workflow only after verifying the previous save; this is not a retry of an uncertain save. |  | source:workspace/finance.mjs:renderSaved:button:button:3 |
| Refresh | Reload the current page’s stored data; it does not submit unsaved form values. |  | source:workspace/finance.mjs:financeRecorder:button:button:1 |

## Transaction search, filters and correction controls

Module: finances. Location: Church Finances → Review Transactions.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Search transactions | Search transaction descriptions/party/memo within the active direction/date/category/fund/payment filters; press Enter or Search to apply. |  | source:workspace/finance.mjs:renderReview:search:input:1 |
| Direction filter | Compare All, Money Received and Money Spent in history; this filters stored entries rather than changing their direction. |  | source:workspace/finance.mjs:renderReview:button:button:1 |
| Filters | Expand date presets, From/Through, Category, Fund and Payment method; use Apply Filters to load the intended scope. |  | source:workspace/finance.mjs:renderReview:filters:summary:1 |
| From date | Set the inclusive start of the desired report/filter range; inspect it together with Through date. |  | source:workspace/finance.mjs:renderReview:from:input:1 |
| Through date | Set the inclusive end of the report/filter range; verify its relation to From date. |  | source:workspace/finance.mjs:renderReview:to:input:1 |
| Category | In Record Money choose Continue to Details and select the assigned Category. Entry categories are required; All categories in Filters broadens the result scope. |  | source:workspace/finance.mjs:renderReview:cat:selectControl:1 |
| Fund | In Record Money choose Continue to Details and select the assigned Fund. Entry funds are required; All funds in Filters broadens the result scope. |  | source:workspace/finance.mjs:renderReview:fund:selectControl:1 |
| Payment method | From entry Details choose Continue to Payment, then choose Cash, Check, Card, ACH / Bank, Online or Other when known; this optional description does not process a payment. |  | source:workspace/finance.mjs:renderReview:method:selectControl:1 |
| Last 7 Days | Populate the last seven days in the filter form; Apply Filters performs the query. |  | source:workspace/finance.mjs:renderReview:button:button:2 |
| Last 30 Days | Populate the last thirty days, then Apply Filters. |  | source:workspace/finance.mjs:renderReview:button:button:3 |
| Last 90 Days | Populate the last ninety days, then Apply Filters. |  | source:workspace/finance.mjs:renderReview:button:button:4 |
| All Dates | Clear date bounds in the form, then Apply Filters; other filters may still narrow results. |  | source:workspace/finance.mjs:renderReview:button:button:5 |
| Apply Filters | Load the current date/category/fund/payment-method choices; inspect the matching transaction count. |  | source:workspace/finance.mjs:renderReview:button:button:6 |
| Reset | Clear transaction search/direction/date/category/fund/method restrictions and reload history; it does not erase entries. |  | source:workspace/finance.mjs:renderReview:button:button:7 |
| Search | Apply the current history search within the active filters. |  | source:workspace/finance.mjs:renderReview:tools:button:1 |
| View transaction | Expand this exact saved transaction’s details, including status and void reason when present. |  | source:workspace/finance.mjs:renderReview:view:button:1 |
| Edit transaction | Correct only the assigned posted transaction. The control is disabled for voided entries or insufficient permissions. |  | source:workspace/finance.mjs:renderReview:edit:button:1 |
| Receipt | Open a print view for this exact entry, distinct from the bulk receipt picker; inspect actual output. |  | source:workspace/finance.mjs:renderReview:receipt:button:1 |
| Void | Open the reason/confirmation dialog for the assigned posted entry only. Voided entries remain in history and do not contribute to posted totals. |  | source:workspace/finance.mjs:renderReview:voidBtn:button:1 |
| View | Expand the selected record’s saved details, including status/reason when present; no data is changed. |  | source:workspace/finance.mjs:renderReview:view:button:2 |
| Edit | Open the selected posted transaction for correction. Editing is disabled for voided entries and roles lacking finance.edit_void. |  | source:workspace/finance.mjs:renderReview:edit:button:2 |
| Receipt | Open a print view for this exact entry, distinct from the bulk receipt picker; inspect actual output. |  | source:workspace/finance.mjs:renderReview:receipt:button:2 |
| Void | Open the reason/confirmation dialog for the assigned posted entry only. Voided entries remain in history and do not contribute to posted totals. |  | source:workspace/finance.mjs:renderReview:voidBtn:button:2 |

## Category and fund list manager

Module: finances. Location: Record Money → Details → Manage Categories & Funds.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Add Categories / Add Funds | Enter a trainer-approved disposable category or fund; avoid duplicate labels and preserve shared baseline lists. |  | source:workspace/finance.mjs:section:input:input:1 |
| Remove list value | Remove only the designated disposable category/fund. The UI keeps at least one value; removal is staged until Save Lists. |  | source:workspace/finance.mjs:draw:remove:button:1 |
| Add | Stage the new category/fund in the current list. Save Lists persists it; Cancel abandons staged changes. |  | source:workspace/finance.mjs:section:button:button:1 |
| Cancel | Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state. |  | source:workspace/finance.mjs:openListManager:cancel:button:1 |
| Save Lists | Persist only approved disposable list changes. Lists are shared; verify the selectors afterward and preserve baseline values. |  | source:workspace/finance.mjs:openListManager:save:button:1 |

## Report periods, receipts and export controls

Module: finances. Location: Church Finances → Reports & Printing.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| This Week | Use the current seven-day report period for Giving Breakdown, exports and report rows. Money Flow remains all-time. |  | source:workspace/finance.mjs:renderReports:rangeButtons:button:1 |
| This Month | Use the current month-to-date report period; Money Flow remains all-time. |  | source:workspace/finance.mjs:renderReports:rangeButtons:button:2 |
| CSV | Download the current report-period transactions only if your role has finance.export. Inspect actual output. |  | source:workspace/finance.mjs:renderReports:exportControls:button:1 |
| Google Sheets | Inspect the separate Sheets handoff: it downloads CSV and opens a new-sheet page for manual import, not a verified automatic external sync. Leave external publishing/sharing unperformed. |  | source:workspace/finance.mjs:renderReports:exportControls:button:2 |
| Print Transaction History | Print the loaded report-period rows; inspect actual output rather than treating the button click as verification. |  | source:workspace/finance.mjs:renderReports:actions:button:1 |
| Print Selected Receipts | Open the selection dialog for the current report-period rows; review Search, Select All, Clear, selection checkboxes and Print Selected. |  | source:workspace/finance.mjs:renderReports:actions:button:2 |

## Receipt selection and printing scope

Module: finances. Location: Reports & Printing → Print Selected Receipts.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Search receipt transactions | Narrow the receipt-picker display; inspect the selected count because earlier selections may remain outside the visible search results. |  | source:workspace/finance.mjs:openReceiptSelector:search:input:1 |
| Select record | Toggle this exact row/photo/receipt selection. Inspect the selected count and action scope before a bulk operation. |  | source:workspace/finance.mjs:draw:cb:input:1 |
| Select All | Select every transaction in the current report’s loaded rows, not only the receipt search’s visible matches. Inspect selection scope carefully. |  | source:workspace/finance.mjs:openReceiptSelector:button:button:1 |
| Clear | Clear receipt selections without deleting any transaction. |  | source:workspace/finance.mjs:openReceiptSelector:button:button:2 |
| Cancel | Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state. |  | source:workspace/finance.mjs:openReceiptSelector:button:button:3 |
| Print Selected | Print only the selected report entries; inspect count/scope and actual print/PDF output with the trainer. |  | source:workspace/finance.mjs:openReceiptSelector:button:button:4 |

## Donation filters, details and connection controls

Module: finances. Location: Church Finances → Zeffy Donations.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Close | Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes. |  | source:workspace/zeffy.mjs:campaigns:close:button:1 |
| More campaigns | Request the next campaign page only when offered in an approved environment; preserve preview external-operation blocks. |  | source:workspace/zeffy.mjs:next:more:button:1 |
| Retry | Retry the failed read or draft save offered here only after inspecting the error and saved state. Never assume cancellation rolled a mutation back. |  | source:workspace/zeffy.mjs:next:button:button:1 |
| Sync Now / Syncing | Inspect configuration, last success, in-progress state and retry window. Sync stays disabled in preview; never add production credentials to bypass it. |  | source:workspace/zeffy.mjs:render:syncBtn:button:1 |
| View Campaign IDs | Open the campaign lookup only when offered; preview external lookup remains blocked. Do not treat displayed IDs as a new permission grant. |  | source:workspace/zeffy.mjs:render:button:button:1 |
| Search Zeffy donations | Search imported donor/payment IDs within the chosen status and page; no provider changes occur. |  | source:workspace/zeffy.mjs:render:search:input:1 |
| Payment status | Filter imported donations by All statuses, Succeeded, Pending, Failed or Removed; this does not change provider status. |  | source:workspace/zeffy.mjs:render:select:select:1 |
| Filter | Apply the Zeffy donor/payment search and status selection, then inspect the current page. |  | source:workspace/zeffy.mjs:render:filters:button:1 |
| View | Expand the selected record’s saved details, including status/reason when present; no data is changed. |  | source:workspace/zeffy.mjs:render:details:summary:1 |
| Previous | Go to the previous page/result in the current scope; unavailable page controls are disabled. |  | source:workspace/zeffy.mjs:render:previous:button:1 |
| Next | Go to the next page/result within the current scope; this does not create a record. |  | source:workspace/zeffy.mjs:render:next:button:1 |

## Operational report scope and exports

Module: reports. Location: Reports.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Report date range | Choose Last 7, 30 or 90 days and inspect the From/Through dates generated for the report. |  | source:workspace/views.mjs:reports:range:select:1 |
| From date | Set the inclusive start of the desired report/filter range; inspect it together with Through date. |  | source:workspace/views.mjs:reports:from:input:1 |
| Through date | Set the inclusive end of the report/filter range; verify its relation to From date. |  | source:workspace/views.mjs:reports:to:input:1 |
| Report section | Expand or collapse each authorized Contacts, Rentals, Newsletter or Finance count section; counts have the displayed date scope. |  | source:workspace/views.mjs:load:summary:summary:1 |
| Refresh | Reload the current page’s stored data; it does not submit unsaved form values. |  | source:workspace/views.mjs:reports:button:button:1 |
| Export CSV | Download the current report scope to the approved device and inspect headings and rows; training does not certify the file merely from the click. |  | source:workspace/views.mjs:reports:button:button:2 |

## Account creation, filters, role changes and lifecycle

Module: access. Location: Access Management.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Standard role permissions | Open the standard role matrix. View and Manage are distinct and permissions are separate from Cloudflare identity provisioning. |  | static:settingsRolesBtn |
| Refresh | Reload the current page’s stored data; it does not submit unsaved form values. |  | static:settingsRefreshBtn |
| Full name | Enter the exact designated disposable account name; do not use this exercise to modify a real learner. Constraints: required; maxlength = 120. |  | static:settingsAddUserForm:input:fullName:Full name |
| Email | Use the designated disposable example.com identity. This database entry does not create a Cloudflare sign-in identity. Constraints: required; maxlength = 254. |  | static:settingsAddUserForm:input:email:Email |
| Role | Choose the intended standard account role and inspect its permission summary; do not change real learners or activate a fictional identity. Constraints: required. |  | static:settingsAddRole |
| Status | Choose/filter Pending, Active, Suspended or Revoked where offered. Status controls account access and is separate from directory/subscriber status. Constraints: required. | Pending = pending; Active = active; Suspended = suspended | static:settingsAddStatus |
| Add administrator | Save only a trainer-designated disposable account after checking name/email/role/status; never activate a fictional sign-in identity. |  | static:settingsAddUserForm:button:Add administrator |
| Search by name or email | Search for the exact disposable account; combine Role/Status filters deliberately and check pagination. Constraints: maxlength = 120. |  | static:settingsUserSearch |
| Role | Choose the intended standard account role and inspect its permission summary; do not change real learners or activate a fictional identity. | All roles =  | static:settingsRoleFilter |
| Status | Choose/filter Pending, Active, Suspended or Revoked where offered. Status controls account access and is separate from directory/subscriber status. | All statuses = ; Pending = pending; Active = active; Suspended = suspended; Revoked = revoked | static:settingsStatusFilter |
| Apply filters | Apply the account search, role and status filters; clear restrictions and inspect paging before adding another account. |  | static:settingsUserFilters:button:Apply filters |
| Previous | Go to the previous page/result in the current scope; unavailable page controls are disabled. |  | static:settingsUsersPrevBtn |
| Next | Go to the next page/result within the current scope; this does not create a record. |  | static:settingsUsersNextBtn |
| Close | Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes. |  | static:settingsRolesDialogCloseBtn |
| Cancel | Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state. |  | static:settingsConfirmCancelBtn |
| Confirm change | Read the exact account and change before confirming. Cancel unassigned role/status changes and preserve a separate active Administrator. |  | static:settingsConfirmApplyBtn |
| Account role | Choose a standard role for the exact disposable account and read the confirmation. Preserve a separate active Administrator; a contact Role field is unrelated. |  | source:admin.js:settingsRoleSelect:select:select:1 |
| Account lifecycle action | Inspect Activate, Suspend, Revoke or Reactivate for the current account status. Use only the designated disposable identity and cancel any unassigned action. |  | source:admin.js:renderSettingsUsers:button:button:1 |

## Support fields and diagnostics

Module: settings. Location: Settings & Support.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Refresh Diagnostics | Reload binding/database health information if your role exposes it; report exact failures without adding production secrets. |  | static:adminStorageHealthRefreshBtn |
| Subject line | Enter a descriptive fictional subject and inspect it in the preview; use the exact assigned subject for saved-result checks. Constraints: required; maxlength = 140. |  | static:supportForm:input:subject:Subject line |
| Message | Enter the assigned fictional content, avoiding private member data, secrets and payment details. Constraints: required; maxlength = 5000. |  | static:supportForm:textarea:message:Message |
| Your email address (optional) | Enter an approved fictional reply address only if a response is needed; never include credentials. Constraints: maxlength = 254. |  | static:supportForm:input:replyTo:Your email address (optional) |
| Send Message | Review the fictional support report and optional reply address. Preview external email remains blocked. |  | static:supportForm:button:Send Message |

## Appearance preference

Module: settings. Location: Settings & Support → Appearance.

| Control | Guidance | Choices | Contract |
| --- | --- | --- | --- |
| Appearance setting | Choose Light, Dark or Use Device Setting. This is a local admin reading preference, not public-site branding. | Light = light; Dark = dark; Use Device Setting = system | static:appearanceSelect |

## Explicit exclusions

Hidden legacy definitions are retained in the inventory rather than counted as displayed settings. Re-enabling them requires new guidance and source review.

| Declaration | Reason |
| --- | --- |
| adminDrawerBackdrop | Not mounted in the authenticated workspace |
| headerThemeToggle:button:Light mode | Not mounted in the authenticated workspace |
| headerThemeToggle:button:Use device appearance | Not mounted in the authenticated workspace |
| headerThemeToggle:button:Dark mode | Not mounted in the authenticated workspace |
| navDrawerToggle | Not mounted in the authenticated workspace |
| logoutBtn | Not mounted in the authenticated workspace |
| tabBtn-home | Not mounted in the authenticated workspace |
| tabBtn-content | Not mounted in the authenticated workspace |
| tabBtn-events | Not mounted in the authenticated workspace |
| tabBtn-photos | Not mounted in the authenticated workspace |
| tabBtn-submissions | Not mounted in the authenticated workspace |
| tabBtn-newsletter | Not mounted in the authenticated workspace |
| tabBtn-directory | Not mounted in the authenticated workspace |
| tabBtn-support | Not mounted in the authenticated workspace |
| tabBtn-settings | Not mounted in the authenticated workspace |
| dashboardRefreshBtn | Not mounted in the authenticated workspace |
| photoHelpDialog:a:a | Decorative, untabbable dialog backdrop; Close/Escape is documented |
| photoViewDialog:a:a | Decorative, untabbable dialog backdrop; Close/Escape is documented |
| directoryContactDrawer:a:a | Decorative, untabbable dialog backdrop; Close/Escape is documented |
| directoryContactDialog:a:a | Decorative, untabbable dialog backdrop; Close/Escape is documented |
| directoryImportDialog:a:a | Decorative, untabbable dialog backdrop; Close/Escape is documented |
| directoryExportDialog:a:a | Decorative, untabbable dialog backdrop; Close/Escape is documented |
| ministriesRefreshBtn | Not mounted in the authenticated workspace |
| ministriesAddProfileBtn | Not mounted in the authenticated workspace |
| ministriesPageTitle | Not mounted in the authenticated workspace |
| ministriesPageIntro | Not mounted in the authenticated workspace |
| ministriesSaveDraftBtn | Not mounted in the authenticated workspace |
| ministriesPublishBtn | Not mounted in the authenticated workspace |
| ministriesRestoreBtn | Not mounted in the authenticated workspace |
| ministryProfileDialog:a:a | Decorative, untabbable dialog backdrop; Close/Escape is documented |
| ministryProfileDialogCloseBtn | Not mounted in the authenticated workspace |
| ministryProfileName | Not mounted in the authenticated workspace |
| ministryProfileTitle | Not mounted in the authenticated workspace |
| ministryProfilePage | Not mounted in the authenticated workspace |
| ministryProfileGroup | Not mounted in the authenticated workspace |
| ministryProfileSection | Not mounted in the authenticated workspace |
| ministryProfileBio | Not mounted in the authenticated workspace |
| ministryProfileImageFile | Not mounted in the authenticated workspace |
| ministryProfileImageUrl | Not mounted in the authenticated workspace |
| ministryProfileImageAlt | Not mounted in the authenticated workspace |
| ministryProfileCancelBtn | Not mounted in the authenticated workspace |
| ministryProfileForm:button:Save Profile | Not mounted in the authenticated workspace |
| submissionsRefreshBtn | Not mounted in the authenticated workspace |
| submissionsSearch | Not mounted in the authenticated workspace |
| submissionsTypeFilters:button:All 0 | Not mounted in the authenticated workspace |
| submissionsTypeFilters:button:Contact 0 | Not mounted in the authenticated workspace |
| submissionsTypeFilters:button:Facility Rental 0 | Not mounted in the authenticated workspace |
| submissionsPrevBtn | Not mounted in the authenticated workspace |
| submissionsNextBtn | Not mounted in the authenticated workspace |
| submissionDialogCloseBtn | Not mounted in the authenticated workspace |
| settingsRolesDialog:a:a | Decorative, untabbable dialog backdrop; Close/Escape is documented |
| settingsConfirmDialog:a:a | Decorative, untabbable dialog backdrop; Close/Escape is documented |
| admin-structure-overrides.js:module:html-a:1 | Legacy header breadcrumb remains hidden behind the workspace shell. |
| admin.js:confirmWrite:native-dialog:native-dialog:1 | Native dialog primitive; every visible caller is audited separately. |
| admin.js:syncHeaderBreadcrumbs:homeLink:a:1 | Legacy breadcrumb is replaced by the workspace header. |
| admin.js:loadWebsiteSubmissions:native-dialog:native-dialog:1 | Legacy submissions list is replaced by Mailbox/Facility Rentals. |
| admin.js:renderUsers:del:button:1 | Retired user list; current Access Management uses renderSettingsUsers. |
| admin.js:renderUsers:native-dialog:native-dialog:1 | Retired user list; current Access Management uses renderSettingsUsers. |
| admin.js:module:native-dialog:native-dialog:5 | Account profile editor is not mounted in the current workspace. |
| admin.js:syncHeaderBreadcrumbs:html-a:1 | Legacy breadcrumb is replaced by the workspace header. |
| admin.js:submissionRowHtml:html-button:1 | Legacy submissions table is not mounted by the workspace. |
| admin.js:submissionRowHtml:html-button:2 | Legacy submissions table is not mounted by the workspace. |
| admin-directory.js:promptText:raw:native-dialog:1 | Native dialog primitive; every visible caller is audited separately. |
| admin-directory.js:triggerFileDownload:link:a:1 | Programmatic download anchor; export trigger and output inspection are documented. |
| admin-directory.js:actionIconButtonHtml:html-button:1 | HTML button primitive; every row-action caller is audited separately. |
| workspace/shared.mjs:module:button:button:1 | Shared button primitive; every visible call site is audited separately. |
| workspace/shared.mjs:download:a:a:1 | Programmatic download anchor; the visible export action is documented. |
| admin/public/admin-ministry-profiles.js | Profile Manager is explicitly disabled/inert and absent from workspace navigation. |
| admin/public/workspace/training.mjs | Training UI/curriculum itself: its icon legend and lessons describe these controls; admin-field coverage does not recursively audit its own renderer. |
| admin/public/admin-dashboard.js | Dormant Home dashboard; current workspace starts in Mailbox. |
