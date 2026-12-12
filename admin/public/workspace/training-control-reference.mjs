// Field-by-field editorial guidance. Loaded only by the training Worker, not the browser.
export const controlTopics = [
  {
    "id": "navigation",
    "module": "global",
    "title": "Workspace navigation and recovery",
    "where": "Header, Menu and workspace notices",
    "target": ".ws-menu, .ws-nav-link",
    "question": "What should you check before concluding that a record is missing?",
    "options": [
      "The active module, folder, category, search and page.",
      "Create a duplicate immediately."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:adminSkipLink",
        "label": "Skip to content",
        "how": "Use this keyboard-focus link to bypass repeated navigation and move to the main admin content. It does not change settings or save a form.",
        "selector": "#adminSkipLink",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:workspace/shell.mjs:start:back:button:1",
        "label": "Close menu",
        "how": "Close the mobile workspace menu and return focus to its toggle.",
        "selector": "[data-training-control=\"workspace/shell.mjs:start:back:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/shell.mjs:start:toggle:button:1",
        "label": "Menu",
        "how": "Open or close workspace navigation; Escape closes the mobile drawer and returns focus to Menu.",
        "selector": "[data-training-control=\"workspace/shell.mjs:start:toggle:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/shell.mjs:notice:button:button:1",
        "label": "Undo",
        "how": "Reverse the offered mailbox organization change; inspect the restored record afterward.",
        "selector": "[data-training-control=\"workspace/shell.mjs:notice:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/shell.mjs:notice:button:button:2",
        "label": "Dismiss",
        "how": "Dismiss the current notice without changing any record.",
        "selector": "[data-training-control=\"workspace/shell.mjs:notice:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/shell.mjs:start:search:input:1",
        "label": "Search messages and rental requests",
        "how": "Enter a search and press Enter to open Mailbox results; this searches messages/rentals, not every admin module.",
        "selector": "[data-training-control=\"workspace/shell.mjs:start:search:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/shell.mjs:start:button:button:1",
        "label": "New Message",
        "how": "Open a blank compose dialog; use fictional addresses and keep real delivery blocked in preview.",
        "selector": "[data-training-control=\"workspace/shell.mjs:start:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/shell.mjs:start:link:a:1",
        "label": "Workspace module",
        "how": "Choose an authorized workspace module. Changing modules preserves mounted forms; inspect unsaved changes before signing out.",
        "selector": "[data-training-control=\"workspace/shell.mjs:start:link:a:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/shell.mjs:start:button:button:2",
        "label": "Folder choice",
        "how": "Compare Inbox, Unread, Starred, Sent, Archive and Deleted. Folder selection changes the view, not delivery status.",
        "selector": "[data-training-control=\"workspace/shell.mjs:start:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/shell.mjs:start:button:button:3",
        "label": "Submission category",
        "how": "Compare Contact messages, Facility rentals, Member rentals and Non-member rentals without altering records.",
        "selector": "[data-training-control=\"workspace/shell.mjs:start:button:button:3\"]",
        "options": []
      },
      {
        "id": "source:workspace/shared.mjs:showError:button:button:1",
        "label": "Try Again",
        "how": "Retry loading the failed module; this does not automatically repeat its record mutation.",
        "selector": "[data-training-control=\"workspace/shared.mjs:showError:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:showToast:dismiss:button:1",
        "label": "Dismiss notice",
        "how": "Dismiss the toast; dismissing an error does not retry or roll back the operation.",
        "selector": "[data-training-control=\"admin.js:showToast:dismiss:button:1\"]",
        "options": []
      }
    ]
  },
  {
    "id": "session",
    "module": "global",
    "title": "Session and unsaved changes",
    "where": "Header → Sign out; session warning",
    "target": ".ws-account button",
    "question": "A session warning appears during an uncertain save. What is safest?",
    "options": [
      "Assume the server rolled the save back.",
      "Inspect saved state after signing in again before retrying."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "source:workspace/shell.mjs:start:header:button:1",
        "label": "Sign out",
        "how": "Inspect unsaved-change warnings before leaving. Sign in again through the normal protected admin address.",
        "selector": "[data-training-control=\"workspace/shell.mjs:start:header:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/shell.mjs:start:button:button:4",
        "label": "Sign out",
        "how": "Inspect unsaved-change warnings before leaving. Sign in again through the normal protected admin address.",
        "selector": "[data-training-control=\"workspace/shell.mjs:start:button:button:4\"]",
        "options": []
      },
      {
        "id": "source:admin.js:confirmUnsavedChanges:native-dialog:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:ensureSessionWarningUi:html-button:1",
        "label": "Session refresh",
        "how": "Try refreshing session state first. If authentication expired, sign in again through the protected admin address and inspect saved state.",
        "selector": "[data-training-control=\"admin.js:ensureSessionWarningUi:html-button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:ensureSessionWarningUi:html-button:2",
        "label": "Sign in again",
        "how": "Return to normal authentication; do not borrow another learner’s identity or assume an interrupted save rolled back.",
        "selector": "[data-training-control=\"admin.js:ensureSessionWarningUi:html-button:2\"]",
        "options": []
      }
    ]
  },
  {
    "id": "mail-list",
    "module": "mail",
    "title": "Mailbox collection controls",
    "where": "Mailbox → conversation list",
    "target": "[data-training-target=\"mail-search\"]",
    "question": "Which controls can narrow the mailbox results?",
    "options": [
      "Search, folder, submission category, All/Unread/Starred and pagination.",
      "Only the search box."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "source:workspace/mailbox.mjs:load:sort:select:1",
        "label": "Sort conversations",
        "how": "Choose Newest first or Oldest first; sorting does not change stored creation times.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:load:sort:select:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:load:chips:button:1",
        "label": "All / Unread / Starred",
        "how": "Apply the collection filter in addition to the current folder/category/search; reset it before assuming a conversation is missing.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:load:chips:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:load:search:input:1",
        "label": "Search conversations",
        "how": "Search the current folder/category and reset other filters before assuming a message is missing.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:load:search:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:load:row:button:1",
        "label": "Open conversation",
        "how": "Open the selected sender/subject row to read its source details, history and available actions.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:load:row:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:load:button:button:1",
        "label": "Refresh",
        "how": "Reload the current page’s stored data; it does not submit unsaved form values.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:load:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:load:button:button:2",
        "label": "Previous",
        "how": "Go to the previous page/result in the current scope; unavailable page controls are disabled.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:load:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:load:button:button:3",
        "label": "Next",
        "how": "Go to the next page/result within the current scope; this does not create a record.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:load:button:button:3\"]",
        "options": []
      }
    ]
  },
  {
    "id": "mail-reader",
    "module": "mail",
    "title": "Conversation actions and history",
    "where": "Open your assigned inquiry",
    "target": "[data-training-target=\"mail-compose\"]",
    "question": "Does moving a conversation to Deleted remove its original church record?",
    "options": [
      "Yes. It permanently removes every source record.",
      "No. Mailbox organization preserves the source record."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "source:workspace/mailbox.mjs:read:toolbar:button:1",
        "label": "Back",
        "how": "Return to the message list or an earlier entry step without submitting a new operation.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:toolbar:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:1",
        "label": "Reply",
        "how": "Open a reply to the assigned inquiry; verify To, Subject and Message and wait for Draft saved.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:2",
        "label": "Star / Unstar",
        "how": "Toggle the selected conversation’s follow-up marker; it does not send or archive it.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:3",
        "label": "Mark unread / Mark read",
        "how": "Change the selected conversation’s read marker; unread counts reflect this organization state.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:3\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:4",
        "label": "Archive",
        "how": "Move the conversation to Archive without deleting its original church record.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:4\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:5",
        "label": "Restore",
        "how": "Return an archived/deleted conversation to Inbox and verify it in that folder.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:5\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:6",
        "label": "Delete",
        "how": "Inspect the target and confirmation. In Mailbox this moves organization state to Deleted; content/photo deletion has different effects and is limited to disposable records.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:6\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:native-dialog:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:7",
        "label": "Previous",
        "how": "Go to the previous page/result in the current scope; unavailable page controls are disabled.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:7\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:8",
        "label": "Next",
        "how": "Go to the next page/result within the current scope; this does not create a record.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:8\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:9",
        "label": "Retry send",
        "how": "Only the original sender can retry an eligible failed/uncertain outgoing item. Inspect its history; acceptance does not prove delivery, and preview email is blocked.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:9\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:read:button:button:10",
        "label": "Retry send",
        "how": "Only the original sender can retry an eligible failed/uncertain outgoing item. Inspect its history; acceptance does not prove delivery, and preview email is blocked.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:read:button:button:10\"]",
        "options": []
      }
    ]
  },
  {
    "id": "mail-compose",
    "module": "mail",
    "title": "Reply fields, autosave and delivery recovery",
    "where": "Mailbox → New Message or assigned inquiry → Reply",
    "target": "[data-training-target=\"mail-compose\"]",
    "question": "What proves that a reply draft was saved?",
    "options": [
      "The Draft saved status, followed by reopening and inspecting it.",
      "Only typing in the Message field."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "source:workspace/mailbox.mjs:compose:input:input:1",
        "label": "Confirmation text",
        "how": "Open Review Transactions, then Void on the assigned posted entry. Enter its required Reason for voiding. A reason is required before Void Transaction.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:compose:input:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:compose:input:input:2",
        "label": "Confirmation text",
        "how": "Open Review Transactions, then Void on the assigned posted entry. Enter its required Reason for voiding. A reason is required before Void Transaction.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:compose:input:input:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:compose:textarea:textarea:1",
        "label": "Message",
        "how": "Enter the assigned fictional reply Message; wait for Draft saved and reopen it to inspect.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:compose:textarea:textarea:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:compose:form:button:1",
        "label": "Close",
        "how": "Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:compose:form:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:compose:button:button:1",
        "label": "Send message",
        "how": "Inspect the recipient, subject, content and saved draft. Preview sends remain blocked; do not use production delivery credentials.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:compose:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:compose:discard:button:1",
        "label": "Discard draft",
        "how": "Confirm discarding this unsent draft only. This differs from closing, which saves the reply draft.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:compose:discard:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:compose:discard:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:saveDraft:button:button:1",
        "label": "Retry",
        "how": "Retry the failed read or draft save offered here only after inspecting the error and saved state. Never assume cancellation rolled a mutation back.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:saveDraft:button:button:1\"]",
        "options": []
      }
    ]
  },
  {
    "id": "rentals",
    "module": "rentals",
    "title": "Rental decisions and submitted details",
    "where": "Facility Rentals → assigned request",
    "target": "[data-training-target=\"rental-schedule\"]",
    "question": "Does approving a rental send a confirmation email?",
    "options": [
      "Yes. Approval proves delivery.",
      "No. The decision and communication are separate."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "source:workspace/mailbox.mjs:renderRental:button:button:1",
        "label": "Rental decision",
        "how": "Approve, Decline or Reopen only the assigned practice rental after comparing facilities/date/times; Reopen returns the decision to pending. Each decision has a confirmation and does not send mail.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:renderRental:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:renderRental:button:button:2",
        "label": "View Schedule",
        "how": "Open the rental date’s calendar month and compare requested facilities/times and booking statuses.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:renderRental:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:renderRental:button:button:3",
        "label": "Open Rental Record",
        "how": "Return to that rental’s normal record; inspect identity and status before deciding.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:renderRental:button:button:3\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:renderRental:summary:summary:1",
        "label": "Complete submitted form",
        "how": "Expand the full submitted details. Do not interpret a visible request as an approved booking.",
        "selector": "[data-training-control=\"workspace/mailbox.mjs:renderRental:summary:summary:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/mailbox.mjs:decide:native-dialog:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      }
    ]
  },
  {
    "id": "calendar-browse",
    "module": "calendar",
    "title": "Schedule navigation and record links",
    "where": "Calendar / Schedule",
    "target": "[data-training-target=\"schedule-month\"]",
    "question": "A rental is on the schedule. What must you still inspect?",
    "options": [
      "Its decision status and the requested facilities/time.",
      "Nothing; all calendar entries are approved."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "source:workspace/views.mjs:calendar:month:input:1",
        "label": "Schedule month",
        "how": "Choose the month containing the assigned event/rental, then inspect the grid and Agenda; church times are America/Chicago.",
        "selector": "[data-training-control=\"workspace/views.mjs:calendar:month:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/views.mjs:load:button:button:1",
        "label": "Calendar item",
        "how": "Open the exact grid entry: a rental opens its record; a church event opens event management. Inspect the title/date/time before editing.",
        "selector": "[data-training-control=\"workspace/views.mjs:load:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/views.mjs:load:button:button:2",
        "label": "Agenda record",
        "how": "Open Rental or Edit Event according to the row’s type. Grid/agenda presence is not proof of rental approval.",
        "selector": "[data-training-control=\"workspace/views.mjs:load:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/views.mjs:calendar:button:button:1",
        "label": "Refresh",
        "how": "Reload the current page’s stored data; it does not submit unsaved form values.",
        "selector": "[data-training-control=\"workspace/views.mjs:calendar:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/views.mjs:calendar:button:button:2",
        "label": "Manage church events",
        "how": "Open the event create/edit/print controls; return through Calendar navigation to inspect its month.",
        "selector": "[data-training-control=\"workspace/views.mjs:calendar:button:button:2\"]",
        "options": []
      }
    ]
  },
  {
    "id": "events",
    "module": "calendar",
    "title": "Event fields, corrections and removal",
    "where": "Calendar → Manage church events",
    "target": "[data-training-target=\"manage-events\"]",
    "question": "Before correcting an event, what identifies the right record?",
    "options": [
      "Its position in the list alone.",
      "Its assigned title, date and time."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:eventForm:input:title:Title",
        "label": "Title",
        "how": "Enter the exact assigned fictional title and keep it distinguishable from other learners’ records.",
        "selector": "#eventForm [name=\"title\"]",
        "options": [],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:eventForm:input:date:Date",
        "label": "Date",
        "how": "Choose the assigned event date; the creation exercise requires a future church-local date.",
        "selector": "#eventForm [name=\"date\"]",
        "options": [],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:eventTime",
        "label": "Time",
        "how": "Use the event time picker and verify AM/PM. The creation exercise requires 10:00; event and newsletter scheduling are separate.",
        "selector": "#eventTime",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:eventForm:button:Add Event",
        "label": "Add Event",
        "how": "Save the assigned event once, inspect its date/time, then refresh the correct calendar month.",
        "selector": "[data-training-control=\"eventForm:button:Add Event\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin.js:initTimePicker:hour:input:1",
        "label": "Hour",
        "how": "Enter a 12-hour value from 1 through 12. Inspect the paired minutes and AM/PM before saving the event or newsletter schedule.",
        "selector": "[data-training-control=\"admin.js:initTimePicker:hour:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:initTimePicker:minute:input:1",
        "label": "Minute",
        "how": "Enter minutes from 00 through 59 and inspect the paired hour and AM/PM.",
        "selector": "[data-training-control=\"admin.js:initTimePicker:minute:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:initTimePicker:ampm:input:1",
        "label": "AM/PM",
        "how": "Choose AM or PM explicitly; 12 AM is midnight and 12 PM is noon. Verify the full time and timezone.",
        "selector": "[data-training-control=\"admin.js:initTimePicker:ampm:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:titleInput:input:1",
        "label": "Title",
        "how": "Enter the exact assigned fictional title and keep it distinguishable from other learners’ records.",
        "selector": "[data-training-control=\"admin.js:renderEvents:titleInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:dateInput:input:1",
        "label": "Date",
        "how": "Choose the assigned event date; the creation exercise requires a future church-local date.",
        "selector": "[data-training-control=\"admin.js:renderEvents:dateInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:timeInput:input:1",
        "label": "Time",
        "how": "Use the event time picker and verify AM/PM. The creation exercise requires 10:00; event and newsletter scheduling are separate.",
        "selector": "[data-training-control=\"admin.js:renderEvents:timeInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:summary:summary:1",
        "label": "Expand saved record",
        "how": "Expand the saved event/announcement/bulletin summary and inspect its title, timing and content before editing.",
        "selector": "[data-training-control=\"admin.js:renderEvents:summary:summary:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:save:button:1",
        "label": "Save",
        "how": "Inspect the exact edited record and confirmation; save once, reload and verify supported stored fields before retrying an uncertain result.",
        "selector": "[data-training-control=\"admin.js:renderEvents:save:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:native-dialog:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:cancel:button:1",
        "label": "Cancel",
        "how": "Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state.",
        "selector": "[data-training-control=\"admin.js:renderEvents:cancel:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:edit:button:1",
        "label": "Edit",
        "how": "Open the selected posted transaction for correction. Editing is disabled for voided entries and roles lacking finance.edit_void.",
        "selector": "[data-training-control=\"admin.js:renderEvents:edit:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:del:button:1",
        "label": "Delete",
        "how": "Inspect the target and confirmation. In Mailbox this moves organization state to Deleted; content/photo deletion has different effects and is limited to disposable records.",
        "selector": "[data-training-control=\"admin.js:renderEvents:del:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderEvents:native-dialog:native-dialog:2",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:native-dialog:native-dialog:9",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      }
    ]
  },
  {
    "id": "event-print",
    "module": "calendar",
    "title": "Event printing scopes",
    "where": "Manage church events → Print events",
    "target": "#eventsPrintMenu summary",
    "question": "What should you inspect before printing?",
    "options": [
      "Whether All events, matching title, or Single event has the intended scope.",
      "Only whether the print button responds."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:eventsPrintMenu:summary:Print events",
        "label": "Print events",
        "how": "Expand print scope choices. Printing/Save as PDF output requires trainer inspection.",
        "selector": "[data-training-control=\"eventsPrintMenu:summary:Print events\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:printEventsAllBtn",
        "label": "All events",
        "how": "Open a print view of all events; check the scope before using browser print controls.",
        "selector": "#printEventsAllBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:printEventsGroupTitle",
        "label": "Group (same title)",
        "how": "Choose an event title to print the events sharing that title; inspect dates and included rows.",
        "selector": "#printEventsGroupTitle",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:printEventsGroupBtn",
        "label": "Print group",
        "how": "Print events matching the chosen title; inspect which dates/rows are included.",
        "selector": "#printEventsGroupBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:printEventId",
        "label": "Single event",
        "how": "Choose the exact event to print; check its title/date before opening print preview.",
        "selector": "#printEventId",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:printEventBtn",
        "label": "Print event",
        "how": "Open a print view for the selected event; output is not automatically verified by training.",
        "selector": "#printEventBtn",
        "options": [],
        "constraints": {}
      }
    ]
  },
  {
    "id": "directory-filters",
    "module": "directory",
    "title": "Contact search, filters, selection and actions",
    "where": "Church Directory → Contacts",
    "target": "#subTabBtn-directory-contacts",
    "question": "What does selecting a contact checkbox do?",
    "options": [
      "Automatically subscribes it.",
      "Adds it to the selected export scope; it does not subscribe or archive it."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:directoryAddContactBtn",
        "label": "Add Contact",
        "how": "Open the contact editor for a designated fictional record. Inspect duplicate warnings and consent fields before saving.",
        "selector": "#directoryAddContactBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:subTabBtn-directory-contacts",
        "label": "Contacts",
        "how": "Open ordinary contact records; directory membership, subscriptions and administrator accounts remain separate.",
        "selector": "#subTabBtn-directory-contacts",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsFiltersToggle",
        "label": "Filters",
        "how": "Expand the full contact filters on a small screen; desktop and mobile controls mirror the same filter state.",
        "selector": "#directoryContactsFiltersToggle",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsSearch",
        "label": "Search",
        "how": "Enter an identifying practice name/address, then inspect filters and page if no match appears.",
        "selector": "#directoryContactsSearch",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsStatus",
        "label": "Status",
        "how": "Select the intended record status. Active, inactive and archived affect directory use; subscription and administrator statuses are separate.",
        "selector": "#directoryContactsStatus",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "active",
            "label": "Active"
          },
          {
            "value": "inactive",
            "label": "Inactive"
          },
          {
            "value": "archived",
            "label": "Archived"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsType",
        "label": "Contact type",
        "how": "Choose the directory classification: Member, Visitor, One-Time Donor, Repeat Donor, Sponsor, Volunteer, Staff, Ministry Leader or Other. This does not grant account permissions.",
        "selector": "#directoryContactsType",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "member",
            "label": "Member"
          },
          {
            "value": "visitor",
            "label": "Visitor"
          },
          {
            "value": "one_time_donor",
            "label": "One-Time Donor"
          },
          {
            "value": "repeat_donor",
            "label": "Repeat Donor"
          },
          {
            "value": "sponsor",
            "label": "Sponsor"
          },
          {
            "value": "volunteer",
            "label": "Volunteer"
          },
          {
            "value": "staff",
            "label": "Staff"
          },
          {
            "value": "ministry_leader",
            "label": "Ministry Leader"
          },
          {
            "value": "other",
            "label": "Other"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsGroup",
        "label": "Group",
        "how": "Filter contacts by actual group membership; this is different from the descriptive Ministry or group text.",
        "selector": "#directoryContactsGroup",
        "options": [
          {
            "value": "all",
            "label": "All"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsNewsletter",
        "label": "Newsletter",
        "how": "Filter contacts by newsletter status without changing subscription consent.",
        "selector": "#directoryContactsNewsletter",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "subscribed",
            "label": "Subscribed"
          },
          {
            "value": "pending",
            "label": "Pending"
          },
          {
            "value": "unsubscribed",
            "label": "Unsubscribed"
          },
          {
            "value": "not_subscribed",
            "label": "Not Subscribed"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsMissing",
        "label": "Missing information",
        "how": "Choose the missing-data category to find incomplete records; clear it before searching the whole directory.",
        "selector": "#directoryContactsMissing",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "missing_email",
            "label": "Missing Email"
          },
          {
            "value": "missing_phone",
            "label": "Missing Phone"
          },
          {
            "value": "missing_both",
            "label": "Missing Email and Phone"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsClearFiltersBtn",
        "label": "Clear filters",
        "how": "Clear search/filter restrictions and recheck the results before creating a duplicate.",
        "selector": "#directoryContactsClearFiltersBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsSearchDesktop",
        "label": "Search",
        "how": "Enter an identifying practice name/address, then inspect filters and page if no match appears.",
        "selector": "#directoryContactsSearchDesktop",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsStatusDesktop",
        "label": "Status",
        "how": "Select the intended record status. Active, inactive and archived affect directory use; subscription and administrator statuses are separate.",
        "selector": "#directoryContactsStatusDesktop",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "active",
            "label": "Active"
          },
          {
            "value": "inactive",
            "label": "Inactive"
          },
          {
            "value": "archived",
            "label": "Archived"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsTypeDesktop",
        "label": "Contact type",
        "how": "Choose the directory classification: Member, Visitor, One-Time Donor, Repeat Donor, Sponsor, Volunteer, Staff, Ministry Leader or Other. This does not grant account permissions.",
        "selector": "#directoryContactsTypeDesktop",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "member",
            "label": "Member"
          },
          {
            "value": "visitor",
            "label": "Visitor"
          },
          {
            "value": "one_time_donor",
            "label": "One-Time Donor"
          },
          {
            "value": "repeat_donor",
            "label": "Repeat Donor"
          },
          {
            "value": "sponsor",
            "label": "Sponsor"
          },
          {
            "value": "volunteer",
            "label": "Volunteer"
          },
          {
            "value": "staff",
            "label": "Staff"
          },
          {
            "value": "ministry_leader",
            "label": "Ministry Leader"
          },
          {
            "value": "other",
            "label": "Other"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsGroupDesktop",
        "label": "Group",
        "how": "Filter contacts by actual group membership; this is different from the descriptive Ministry or group text.",
        "selector": "#directoryContactsGroupDesktop",
        "options": [
          {
            "value": "all",
            "label": "All"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsNewsletterDesktop",
        "label": "Newsletter",
        "how": "Filter contacts by newsletter status without changing subscription consent.",
        "selector": "#directoryContactsNewsletterDesktop",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "subscribed",
            "label": "Subscribed"
          },
          {
            "value": "pending",
            "label": "Pending"
          },
          {
            "value": "unsubscribed",
            "label": "Unsubscribed"
          },
          {
            "value": "not_subscribed",
            "label": "Not Subscribed"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsMissingDesktop",
        "label": "Missing information",
        "how": "Choose the missing-data category to find incomplete records; clear it before searching the whole directory.",
        "selector": "#directoryContactsMissingDesktop",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "missing_email",
            "label": "Missing Email"
          },
          {
            "value": "missing_phone",
            "label": "Missing Phone"
          },
          {
            "value": "missing_both",
            "label": "Missing Email and Phone"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsClearFiltersBtnDesktop",
        "label": "Clear filters",
        "how": "Clear search/filter restrictions and recheck the results before creating a duplicate.",
        "selector": "#directoryContactsClearFiltersBtnDesktop",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsPrevBtn",
        "label": "Prev",
        "how": "Go to the previous page of the current filtered results; this does not change a record.",
        "selector": "#directoryContactsPrevBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactsNextBtn",
        "label": "Next",
        "how": "Go to the next page/result within the current scope; this does not create a record.",
        "selector": "#directoryContactsNextBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryDrawerEditBtn",
        "label": "Edit contact",
        "how": "Open the selected contact’s editor; verify its unique identity before changing fields.",
        "selector": "#directoryDrawerEditBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactDrawerCloseBtn",
        "label": "Close contact details",
        "how": "Close the read-only contact details drawer and return to the current filtered list.",
        "selector": "#directoryContactDrawerCloseBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin-directory.js:promptPageNumber:raw:promptText:1",
        "label": "Page or list prompt",
        "how": "Enter a valid page within the displayed range, or the displayed list number/exact name. Cancel to preserve the current view/membership.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:bindPageInfoJump:interaction:interaction:1",
        "label": "Page jump",
        "how": "Activate the page indicator and enter a page within the displayed range; cancel to retain the current page.",
        "selector": "[data-training-control=\"admin-directory.js:bindPageInfoJump:interaction:interaction:1\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:submitContactForm:proceed:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:1",
        "label": "View contact",
        "how": "Open read-only contact details and Recent Activity. Confirm the unique person before Edit contact.",
        "selector": "[data-training-control=\"admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:1\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:2",
        "label": "Edit contact",
        "how": "Open the selected contact’s editor; verify its unique identity before changing fields.",
        "selector": "[data-training-control=\"admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:2\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:3",
        "label": "Archive contact",
        "how": "Archive only the designated disposable contact after confirmation; archiving is distinct from unsubscribe and from account revocation.",
        "selector": "[data-training-control=\"admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:3\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:4",
        "label": "View contact",
        "how": "Open read-only contact details and Recent Activity. Confirm the unique person before Edit contact.",
        "selector": "[data-training-control=\"admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:4\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:5",
        "label": "Edit contact",
        "how": "Open the selected contact’s editor; verify its unique identity before changing fields.",
        "selector": "[data-training-control=\"admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:5\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:6",
        "label": "Archive contact",
        "how": "Archive only the designated disposable contact after confirmation; archiving is distinct from unsubscribe and from account revocation.",
        "selector": "[data-training-control=\"admin-directory.js:renderContacts:actionIconButtonHtml:actionIconButtonHtml:6\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:archiveContact:ok:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderContacts:html-input:1",
        "label": "Select record",
        "how": "Toggle this exact row/photo/receipt selection. Inspect the selected count and action scope before a bulk operation.",
        "selector": "[data-training-control=\"admin-directory.js:renderContacts:html-input:1\"]",
        "options": []
      }
    ]
  },
  {
    "id": "contact-basic",
    "module": "directory",
    "title": "Contact identity and status fields",
    "where": "Contacts → Add Contact or Edit contact",
    "target": "#directoryAddContactBtn",
    "question": "Does Contact type grant administrator access?",
    "options": [
      "No. Administrator access is managed separately.",
      "Yes. Staff contacts automatically sign in."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:directoryContactDialogCloseBtn",
        "label": "Close",
        "how": "Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes.",
        "selector": "#directoryContactDialogCloseBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactFirstName",
        "label": "First name",
        "how": "Enter the fictional contact’s given name; this required field identifies the contact.",
        "selector": "#directoryContactFirstName",
        "options": [],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:directoryContactLastName",
        "label": "Last name",
        "how": "Enter the fictional surname; keep the unique practice identity distinguishable.",
        "selector": "#directoryContactLastName",
        "options": [],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:directoryContactPreferredName",
        "label": "Preferred name",
        "how": "Enter the name used when addressing the contact, without replacing the legal/given name.",
        "selector": "#directoryContactPreferredName",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactAccountNumber",
        "label": "Account number",
        "how": "Keep the generated identifier unless the trainer assigns a correction; it is not a payment or sign-in credential.",
        "selector": "#directoryContactAccountNumber",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactType",
        "label": "Contact type",
        "how": "Choose the directory classification: Member, Visitor, One-Time Donor, Repeat Donor, Sponsor, Volunteer, Staff, Ministry Leader or Other. This does not grant account permissions.",
        "selector": "#directoryContactType",
        "options": [
          {
            "value": "member",
            "label": "Member"
          },
          {
            "value": "visitor",
            "label": "Visitor"
          },
          {
            "value": "one_time_donor",
            "label": "One-Time Donor"
          },
          {
            "value": "repeat_donor",
            "label": "Repeat Donor"
          },
          {
            "value": "sponsor",
            "label": "Sponsor"
          },
          {
            "value": "volunteer",
            "label": "Volunteer"
          },
          {
            "value": "staff",
            "label": "Staff"
          },
          {
            "value": "ministry_leader",
            "label": "Ministry Leader"
          },
          {
            "value": "other",
            "label": "Other"
          }
        ],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:directoryContactStatus",
        "label": "Status",
        "how": "Select the intended record status. Active, inactive and archived affect directory use; subscription and administrator statuses are separate.",
        "selector": "#directoryContactStatus",
        "options": [
          {
            "value": "active",
            "label": "Active"
          },
          {
            "value": "inactive",
            "label": "Inactive"
          },
          {
            "value": "archived",
            "label": "Archived"
          }
        ],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:directoryContactSaveBtn",
        "label": "Save Contact",
        "how": "Validate and save the fictional contact once. Inspect errors/duplicate warnings and reopen the saved record before retrying an uncertain save.",
        "selector": "#directoryContactSaveBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactCancelBtn",
        "label": "Cancel",
        "how": "Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state.",
        "selector": "#directoryContactCancelBtn",
        "options": [],
        "constraints": {}
      }
    ]
  },
  {
    "id": "contact-communication",
    "module": "directory",
    "title": "Email, phone and contact preferences",
    "where": "Contact editor → Contact Information",
    "target": "#directoryAddContactBtn",
    "question": "Does a preferred contact method establish newsletter consent?",
    "options": [
      "Yes. Email preference opts the person in.",
      "No. Preference and subscription consent are separate."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:directoryContactPrimaryEmail",
        "label": "Primary email",
        "how": "Enter the fictional primary email; check its spelling and duplicate warnings before saving.",
        "selector": "#directoryContactPrimaryEmail",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactSecondaryEmail",
        "label": "Secondary email",
        "how": "Enter an alternate fictional address only when assigned; it does not automatically become a subscriber.",
        "selector": "#directoryContactSecondaryEmail",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactMobilePhone",
        "label": "Mobile phone",
        "how": "Enter a fictional mobile number; this does not enable text-message delivery.",
        "selector": "#directoryContactMobilePhone",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactHomePhone",
        "label": "Home phone",
        "how": "Enter a fictional home number only when assigned; leave unknown optional numbers blank.",
        "selector": "#directoryContactHomePhone",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactPreferredMethod",
        "label": "Preferred contact method",
        "how": "Choose Not set, Email, Mobile phone, Home phone or Mail to record the preference; this is not delivery consent.",
        "selector": "#directoryContactPreferredMethod",
        "options": [
          {
            "value": "",
            "label": "Not set"
          },
          {
            "value": "email",
            "label": "Email"
          },
          {
            "value": "mobile_phone",
            "label": "Mobile phone"
          },
          {
            "value": "home_phone",
            "label": "Home phone"
          },
          {
            "value": "mail",
            "label": "Mail"
          }
        ],
        "constraints": {}
      }
    ]
  },
  {
    "id": "contact-church",
    "module": "directory",
    "title": "Church information and notes",
    "where": "Contact editor → Church Information",
    "target": "#directoryAddContactBtn",
    "question": "Does a contact Role field change the account role?",
    "options": [
      "No. It describes the contact; Access Management controls sign-in roles.",
      "Yes. Both fields are the same permission setting."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:directoryContactMembershipStatus",
        "label": "Membership status",
        "how": "Record the assigned church-membership description; it does not activate a user account.",
        "selector": "#directoryContactMembershipStatus",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactMemberSince",
        "label": "Member since",
        "how": "Set the assigned membership start date, or leave the optional date blank when unknown.",
        "selector": "#directoryContactMemberSince",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactMinistry",
        "label": "Ministry or group",
        "how": "Record the contact’s descriptive ministry/group text. This text field does not create group membership.",
        "selector": "#directoryContactMinistry",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactRole",
        "label": "Role",
        "how": "Record the contact’s descriptive church role. This field does not change an administrator role.",
        "selector": "#directoryContactRole",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactNotes",
        "label": "Internal notes",
        "how": "Enter only assigned fictional notes, within 2,500 characters. Private notes are excluded from ordinary exports by default.",
        "selector": "#directoryContactNotes",
        "options": [],
        "constraints": {
          "maxlength": "2500"
        }
      }
    ]
  },
  {
    "id": "contact-address",
    "module": "directory",
    "title": "Address and personal dates",
    "where": "Contact editor → Address and Dates",
    "target": "#directoryAddContactBtn",
    "question": "How should unknown optional personal details be entered?",
    "options": [
      "Guess values to fill every field.",
      "Leave them blank rather than inventing real member information."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:directoryContactAddress1",
        "label": "Address line 1",
        "how": "Enter the fictional street address; avoid real member information in preview.",
        "selector": "#directoryContactAddress1",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactAddress2",
        "label": "Address line 2",
        "how": "Enter an assigned fictional unit/suite, or leave this optional line blank.",
        "selector": "#directoryContactAddress2",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactCity",
        "label": "City",
        "how": "Enter the fictional city associated with the address.",
        "selector": "#directoryContactCity",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactState",
        "label": "State",
        "how": "Enter the assigned state/region; inspect the complete address before saving.",
        "selector": "#directoryContactState",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactPostalCode",
        "label": "Postal code",
        "how": "Enter the assigned fictional postal code as text, preserving any leading zero.",
        "selector": "#directoryContactPostalCode",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryContactBirthMonth",
        "label": "Birth month",
        "how": "Use a month from 1 through 12; leave unknown optional birth information blank.",
        "selector": "#directoryContactBirthMonth",
        "options": [],
        "constraints": {
          "min": "1",
          "max": "12"
        }
      },
      {
        "id": "static:directoryContactBirthDay",
        "label": "Birth day",
        "how": "Use a valid day for the assigned birth month; do not invent personal details.",
        "selector": "#directoryContactBirthDay",
        "options": [],
        "constraints": {
          "min": "1",
          "max": "31"
        }
      },
      {
        "id": "static:directoryContactAnniversaryMonth",
        "label": "Anniversary month",
        "how": "Use a month from 1 through 12 for the fictional anniversary, or leave blank.",
        "selector": "#directoryContactAnniversaryMonth",
        "options": [],
        "constraints": {
          "min": "1",
          "max": "12"
        }
      },
      {
        "id": "static:directoryContactAnniversaryDay",
        "label": "Anniversary day",
        "how": "Use a valid day for the fictional anniversary month, or leave blank.",
        "selector": "#directoryContactAnniversaryDay",
        "options": [],
        "constraints": {
          "min": "1",
          "max": "31"
        }
      }
    ]
  },
  {
    "id": "contact-consent",
    "module": "directory",
    "title": "Newsletter status and consent evidence",
    "where": "Contact editor → Newsletter Preferences",
    "target": "#directoryAddContactBtn",
    "question": "When may a contact be marked subscribed?",
    "options": [
      "Only with recorded approved consent and its source/date.",
      "Whenever a larger recipient list is desired."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:directoryContactNewsletterStatus",
        "label": "Newsletter status",
        "how": "Distinguish Not Subscribed, Pending, Subscribed with Recorded Consent and Unsubscribed. Do not reactivate an unsubscribe without new approved consent.",
        "selector": "#directoryContactNewsletterStatus",
        "options": [
          {
            "value": "not_subscribed",
            "label": "Not Subscribed"
          },
          {
            "value": "pending",
            "label": "Pending"
          },
          {
            "value": "subscribed",
            "label": "Subscribed with Recorded Consent"
          },
          {
            "value": "unsubscribed",
            "label": "Unsubscribed"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactConsentSource",
        "label": "Consent source",
        "how": "Choose the evidence source: Website Signup, Written Form, Verbal Permission, Event Registration, Imported with Documented Consent or Other; do not invent evidence.",
        "selector": "#directoryContactConsentSource",
        "options": [
          {
            "value": "",
            "label": "Not set"
          },
          {
            "value": "website_signup",
            "label": "Website Signup"
          },
          {
            "value": "written_form",
            "label": "Written Form"
          },
          {
            "value": "verbal_permission",
            "label": "Verbal Permission"
          },
          {
            "value": "event_registration",
            "label": "Event Registration"
          },
          {
            "value": "imported_documented_consent",
            "label": "Imported with Documented Consent"
          },
          {
            "value": "other",
            "label": "Other"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directoryContactConsentDate",
        "label": "Consent date",
        "how": "Enter the actual assigned consent date only when evidence exists. A date alone does not establish consent.",
        "selector": "#directoryContactConsentDate",
        "options": [],
        "constraints": {}
      }
    ]
  },
  {
    "id": "subscribers",
    "module": "directory",
    "title": "Subscriber filters, status and list actions",
    "where": "Church Directory → Subscribers",
    "target": "#subTabBtn-directory-subscribers",
    "question": "Does Add to List override an unsubscribe or suppression?",
    "options": [
      "Yes. Lists bypass consent.",
      "No. List membership does not override delivery eligibility."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:subTabBtn-directory-subscribers",
        "label": "Subscribers",
        "how": "Open subscription records and their consent/delivery statuses.",
        "selector": "#subTabBtn-directory-subscribers",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directorySubscribersSearch",
        "label": "Search",
        "how": "Enter an identifying practice name/address, then inspect filters and page if no match appears.",
        "selector": "#directorySubscribersSearch",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directorySubscribersStatus",
        "label": "Status",
        "how": "Filter subscription states such as active, pending, unsubscribed, bounced or suppressed without changing eligibility or consent.",
        "selector": "#directorySubscribersStatus",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "active",
            "label": "active"
          },
          {
            "value": "pending",
            "label": "pending"
          },
          {
            "value": "unsubscribed",
            "label": "unsubscribed"
          },
          {
            "value": "bounced",
            "label": "bounced"
          },
          {
            "value": "complained",
            "label": "complained"
          },
          {
            "value": "suppressed",
            "label": "suppressed"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directorySubscribersSource",
        "label": "Source",
        "how": "Filter subscribers by their recorded source; filtering does not change consent evidence.",
        "selector": "#directorySubscribersSource",
        "options": [
          {
            "value": "all",
            "label": "All"
          },
          {
            "value": "website_signup",
            "label": "Website Signup"
          },
          {
            "value": "written_form",
            "label": "Written Form"
          },
          {
            "value": "verbal_permission",
            "label": "Verbal Permission"
          },
          {
            "value": "event_registration",
            "label": "Event Registration"
          },
          {
            "value": "imported_documented_consent",
            "label": "Imported with Documented Consent"
          },
          {
            "value": "other",
            "label": "Other"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directorySubscribersList",
        "label": "Email list",
        "how": "Filter subscribers by list membership; membership does not override unsubscribe/suppression status.",
        "selector": "#directorySubscribersList",
        "options": [
          {
            "value": "all",
            "label": "All"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:directorySubscribersClearFiltersBtn",
        "label": "Clear filters",
        "how": "Clear search/filter restrictions and recheck the results before creating a duplicate.",
        "selector": "#directorySubscribersClearFiltersBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directorySubscribersPrevBtn",
        "label": "Prev",
        "how": "Go to the previous page of the current filtered results; this does not change a record.",
        "selector": "#directorySubscribersPrevBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directorySubscribersNextBtn",
        "label": "Next",
        "how": "Go to the next page/result within the current scope; this does not create a record.",
        "selector": "#directorySubscribersNextBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin-directory.js:pickListByPrompt:raw:promptText:1",
        "label": "Page or list prompt",
        "how": "Enter a valid page within the displayed range, or the displayed list number/exact name. Cancel to preserve the current view/membership.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:actionIconButtonHtml:actionIconButtonHtml:1",
        "label": "View subscriber",
        "how": "Inspect subscription state and details without treating list membership as consent.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:actionIconButtonHtml:actionIconButtonHtml:1\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:actionIconButtonHtml:actionIconButtonHtml:2",
        "label": "View subscriber",
        "how": "Inspect subscription state and details without treating list membership as consent.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:actionIconButtonHtml:actionIconButtonHtml:2\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:updateSubscriberLists:choice:pickListByPrompt:1",
        "label": "Choose email list",
        "how": "Inspect the numbered eligible lists and enter a number or exact list name; cancel rather than guessing.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:bindSubscribersEvents:ok:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:html-input:1",
        "label": "Select record",
        "how": "Toggle this exact row/photo/receipt selection. Inspect the selected count and action scope before a bulk operation.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:html-input:1\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:html-button:1",
        "label": "Resend Confirmation",
        "how": "Inspect this pending subscriber’s identity and current status; preview confirmation email remains blocked.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:html-button:1\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:html-button:2",
        "label": "Unsubscribe",
        "how": "Confirm unsubscribing only the designated fictional subscription; do not reactivate it without new approved consent.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:html-button:2\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:html-button:3",
        "label": "Add to List",
        "how": "Choose an existing eligible email list by its displayed number or exact name. Membership does not override consent/status.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:html-button:3\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:html-button:4",
        "label": "Remove from List",
        "how": "Choose one of this subscriber’s current lists by number or exact name; this removes membership, not the subscriber itself.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:html-button:4\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:html-button:5",
        "label": "Resend Confirmation",
        "how": "Inspect this pending subscriber’s identity and current status; preview confirmation email remains blocked.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:html-button:5\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:html-button:6",
        "label": "Unsubscribe",
        "how": "Confirm unsubscribing only the designated fictional subscription; do not reactivate it without new approved consent.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:html-button:6\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:html-button:7",
        "label": "Add to List",
        "how": "Choose an existing eligible email list by its displayed number or exact name. Membership does not override consent/status.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:html-button:7\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderSubscribers:html-button:8",
        "label": "Remove from List",
        "how": "Choose one of this subscriber’s current lists by number or exact name; this removes membership, not the subscriber itself.",
        "selector": "[data-training-control=\"admin-directory.js:renderSubscribers:html-button:8\"]",
        "options": []
      }
    ]
  },
  {
    "id": "groups",
    "module": "directory",
    "title": "Group and email-list prompt fields",
    "where": "Church Directory → Groups",
    "target": "#subTabBtn-directory-groups",
    "question": "Does editing a group name add a member?",
    "options": [
      "No. Group metadata and contact membership are distinct; use only membership controls actually offered.",
      "Yes. Entering a name adds everyone matching it."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:subTabBtn-directory-groups",
        "label": "Groups",
        "how": "Open directory groups and email lists; edit their metadata through the offered prompts.",
        "selector": "#subTabBtn-directory-groups",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryAddGroupBtn",
        "label": "Add Directory Group",
        "how": "Begin the group name/category/description/status prompts. Cancel if no disposable group is assigned.",
        "selector": "#directoryAddGroupBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryAddListBtn",
        "label": "Add Email List",
        "how": "Begin the list name/description/status prompts. List membership is managed through subscriber actions actually offered.",
        "selector": "#directoryAddListBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin-directory.js:renderGroupsAndLists:actionIconButtonHtml:actionIconButtonHtml:1",
        "label": "Edit group",
        "how": "Edit only the assigned group’s name/category/description/status via the offered prompts. This release has no group-membership editor in this view.",
        "selector": "[data-training-control=\"admin-directory.js:renderGroupsAndLists:actionIconButtonHtml:actionIconButtonHtml:1\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:renderGroupsAndLists:actionIconButtonHtml:actionIconButtonHtml:2",
        "label": "Edit list",
        "how": "Edit the assigned email list’s name/description/status. Use Subscriber Add to List/Remove from List for membership.",
        "selector": "[data-training-control=\"admin-directory.js:renderGroupsAndLists:actionIconButtonHtml:actionIconButtonHtml:2\"]",
        "options": []
      },
      {
        "id": "source:admin-directory.js:promptAndSaveGroup:name:promptText:1",
        "label": "Directory group name:",
        "how": "Enter the exact assigned fictional group name; a name is required and does not add members.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:promptAndSaveGroup:category:promptText:1",
        "label": "Group category:",
        "how": "Choose the assigned group category, such as ministry. Blank uses the default ministry category.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:promptAndSaveGroup:description:promptText:1",
        "label": "Group description (optional):",
        "how": "Enter the assigned fictional description, or leave it blank for an unassigned optional description.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:promptAndSaveGroup:status:promptText:1",
        "label": "Group status (active, inactive, archived):",
        "how": "Enter active, inactive or archived as assigned. Changing status does not create memberships.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:promptAndSaveList:name:promptText:1",
        "label": "Email list name:",
        "how": "Enter the exact assigned fictional list name; this required name identifies the list in subscriber prompts.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:promptAndSaveList:description:promptText:1",
        "label": "Email list description (optional):",
        "how": "Enter an assigned fictional description, or leave blank.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin-directory.js:promptAndSaveList:status:promptText:1",
        "label": "List status (active, inactive, archived):",
        "how": "Enter the assigned list status. An active list still requires eligible consenting subscribers.",
        "selector": null,
        "options": []
      }
    ]
  },
  {
    "id": "directory-files",
    "module": "directory",
    "title": "Import, duplicate review and export scopes",
    "where": "Church Directory → Import Contacts / Export",
    "target": "#directoryImportBtn",
    "question": "An import response is uncertain. What should happen next?",
    "options": [
      "Upload the same file repeatedly.",
      "Search for the intended contacts and review results before retrying."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:directoryImportBtn",
        "label": "Import Contacts",
        "how": "Open the CSV file dialog. The displayed workflow names are a checklist; this release imports through its file picker, not separate mapping screens.",
        "selector": "#directoryImportBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryExportBtn",
        "label": "Export",
        "how": "Open export scope choices. A generated file must be inspected with the trainer; clicking does not verify its contents.",
        "selector": "#directoryExportBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryImportCloseBtn",
        "label": "Close",
        "how": "Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes.",
        "selector": "#directoryImportCloseBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryImportFile",
        "label": "Choose file",
        "how": "Choose a trainer-provided fictional CSV only. Review duplicate skips and consent metadata; do not repeatedly import an uncertain result.",
        "selector": "#directoryImportFile",
        "options": [],
        "constraints": {
          "accept": ".csv,text/csv"
        }
      },
      {
        "id": "static:directoryExportCloseBtn",
        "label": "Close",
        "how": "Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes.",
        "selector": "#directoryExportCloseBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryExportForm:input:scope:all_contacts:All contacts",
        "label": "All contacts",
        "how": "Export the complete authorized contact scope, not merely the current filtered page.",
        "selector": "#directoryExportForm [name=\"scope\"][value=\"all_contacts\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryExportForm:input:scope:filtered_contacts:Current filtered contacts",
        "label": "Current filtered contacts",
        "how": "Export the contacts matching the current filters; inspect the resulting scope and row count.",
        "selector": "#directoryExportForm [name=\"scope\"][value=\"filtered_contacts\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryExportForm:input:scope:selected_contacts:Selected contacts",
        "label": "Selected contacts",
        "how": "Export only the contact IDs deliberately selected by checkboxes; inspect selection before generating.",
        "selector": "#directoryExportForm [name=\"scope\"][value=\"selected_contacts\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryExportForm:input:scope:subscribers_only:Subscribers only",
        "label": "Subscribers only",
        "how": "Export the subscriber scope rather than ordinary contact fields; preserve consent and status information.",
        "selector": "#directoryExportForm [name=\"scope\"][value=\"subscribers_only\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:directoryExportGenerateBtn",
        "label": "Generate Export",
        "how": "Generate the CSV for the selected scope; inspect its headings, rows and private-note exclusion on the approved device.",
        "selector": "#directoryExportGenerateBtn",
        "options": [],
        "constraints": {}
      }
    ]
  },
  {
    "id": "photo-upload",
    "module": "photos",
    "title": "Photo upload fields and instructions",
    "where": "Photos → upload form",
    "target": "#photoUploadForm [name=\"album\"]",
    "question": "What is appropriate training material for an upload?",
    "options": [
      "An approved synthetic image and your assigned fictional metadata.",
      "A private member photograph without approval."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:tab-photos:button:Add Photos",
        "label": "Add Photos",
        "how": "Upload the selected synthetic files once, then inspect the result before retrying.",
        "selector": "[data-training-control=\"tab-photos:button:Add Photos\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoHelpBtn",
        "label": "Photo upload instructions",
        "how": "Open upload guidance to review accepted formats, size limits and metadata before selecting a synthetic image.",
        "selector": "#photoHelpBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoHelpCloseBtn",
        "label": "Close",
        "how": "Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes.",
        "selector": "#photoHelpCloseBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoUploadForm:input:album:Album name",
        "label": "Album name",
        "how": "Enter your assigned fictional album name exactly, so practice uploads can be found and reset safely.",
        "selector": "#photoUploadForm [name=\"album\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoUploadForm:input:label:Caption",
        "label": "Caption",
        "how": "Enter an assigned descriptive label for the synthetic image; this becomes image metadata, not alternative consent.",
        "selector": "#photoUploadForm [name=\"label\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoUploadForm:input:tags:Tags (comma-separated)",
        "label": "Tags (comma-separated)",
        "how": "Enter fictional keywords separated by commas; use Search tags to check filtering later.",
        "selector": "#photoUploadForm [name=\"tags\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoUploadForm:input:images:Choose photos",
        "label": "Choose photos",
        "how": "Select approved synthetic JPG, PNG, GIF or WebP images within the displayed upload limit; cancel the picker if none are approved.",
        "selector": "#photoUploadForm [name=\"images\"]",
        "options": [],
        "constraints": {
          "required": "",
          "accept": "image/*",
          "multiple": ""
        }
      }
    ]
  },
  {
    "id": "photo-library",
    "module": "photos",
    "title": "Photo filters, selection, metadata and visibility",
    "where": "Photos → library toolbar and image actions",
    "target": "#photoSort",
    "question": "How does Hide From Public Gallery differ from deletion?",
    "options": [
      "Both remove the file permanently.",
      "Hide changes public visibility while retaining the stored photo."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:exportBtn",
        "label": "Refresh Website Gallery",
        "how": "Refresh the public gallery connection only after inspecting the practice upload/metadata. This is not proof of public-page appearance.",
        "selector": "#exportBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoBulkEditBtn",
        "label": "Edit selected photos",
        "how": "Inspect which photo checkboxes are selected; the prompts change album/tags for that selection. Blank bulk values keep those fields unchanged.",
        "selector": "#photoBulkEditBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoBulkDeleteBtn",
        "label": "Delete selected photos",
        "how": "Inspect the entire selection and confirmation. Delete only designated disposable photos; deletion differs from hiding.",
        "selector": "#photoBulkDeleteBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoViewCloseBtn",
        "label": "Close",
        "how": "Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes.",
        "selector": "#photoViewCloseBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoSort",
        "label": "Sort",
        "how": "Compare date/name order with Manual (arranged); choose the intended album before manual ordering.",
        "selector": "#photoSort",
        "options": [
          {
            "value": "date-desc",
            "label": "Date (newest)"
          },
          {
            "value": "date-asc",
            "label": "Date (oldest)"
          },
          {
            "value": "name-asc",
            "label": "Name (A–Z)"
          },
          {
            "value": "name-desc",
            "label": "Name (Z–A)"
          },
          {
            "value": "manual",
            "label": "Manual (arranged)"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:photoArrangeAlbum",
        "label": "Arrange Album",
        "how": "Choose an album when comparing Manual (arranged). This release does not expose drag/arrow reordering controls; selecting Manual alone does not rearrange images.",
        "selector": "#photoArrangeAlbum",
        "options": [
          {
            "value": "",
            "label": "(Pick an album)"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:photoAlbumFilter",
        "label": "Filter Album",
        "how": "Enter the assigned album to narrow the library; clear it before concluding another album is missing.",
        "selector": "#photoAlbumFilter",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoTagFilter",
        "label": "Search tags",
        "how": "Enter an assigned tag to filter the library; it does not edit photo tags.",
        "selector": "#photoTagFilter",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoShowImageNames",
        "label": "Show image names on live gallery",
        "how": "This shared display setting changes whether names appear, not whether images exist. Preserve the baseline preference after trainer-approved inspection.",
        "selector": "#photoShowImageNames",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoPrevPageBtn",
        "label": "Prev",
        "how": "Go to the previous page of the current filtered results; this does not change a record.",
        "selector": "#photoPrevPageBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoNextPageBtn",
        "label": "Next",
        "how": "Go to the next page/result within the current scope; this does not create a record.",
        "selector": "#photoNextPageBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoPrevPageBtnBottom",
        "label": "Prev",
        "how": "Go to the previous page of the current filtered results; this does not change a record.",
        "selector": "#photoPrevPageBtnBottom",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:photoNextPageBtnBottom",
        "label": "Next",
        "how": "Go to the next page/result within the current scope; this does not create a record.",
        "selector": "#photoNextPageBtnBottom",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin.js:photoPromptJumpToPage:raw:native-dialog:1",
        "label": "Page or list prompt",
        "how": "Enter a valid page within the displayed range, or the displayed list number/exact name. Cancel to preserve the current view/membership.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:bindPhotoPageJump:interaction:interaction:1",
        "label": "Page jump",
        "how": "Activate the page indicator and enter a page within the displayed range; cancel to retain the current page.",
        "selector": "[data-training-control=\"admin.js:bindPhotoPageJump:interaction:interaction:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderPhotoGrid:cb:input:1",
        "label": "Select record",
        "how": "Toggle this exact row/photo/receipt selection. Inspect the selected count and action scope before a bulk operation.",
        "selector": "[data-training-control=\"admin.js:renderPhotoGrid:cb:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderPhotoGrid:visibilityCheck:input:1",
        "label": "Hide From Public Gallery",
        "how": "Toggle this photo’s public visibility; the file remains stored. Inspect the saved result and public page separately with your trainer.",
        "selector": "[data-training-control=\"admin.js:renderPhotoGrid:visibilityCheck:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderPhotoGrid:view:button:1",
        "label": "View photo",
        "how": "Open the synthetic photo preview to inspect its appearance; training does not verify visual inspection automatically.",
        "selector": "[data-training-control=\"admin.js:renderPhotoGrid:view:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderPhotoGrid:edit:button:1",
        "label": "Edit photo",
        "how": "Open Name/Label, Album and Tags prompts for this photo. Inspect its identity and cancel unassigned changes.",
        "selector": "[data-training-control=\"admin.js:renderPhotoGrid:edit:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderPhotoGrid:nextLabel:native-dialog:1",
        "label": "Name/Label",
        "how": "Edit the selected synthetic photo’s caption/label. Verify the exact photo before saving; cancel unassigned prompts.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:renderPhotoGrid:nextAlbum:native-dialog:1",
        "label": "Album",
        "how": "Edit the selected photo’s album. In bulk editing, a blank album keeps existing values; the single-photo editor may use General for blank.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:renderPhotoGrid:nextTags:native-dialog:1",
        "label": "Tags (comma-separated)",
        "how": "Enter the assigned fictional tags separated by commas; a blank value in bulk editing keeps current tags.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:renderPhotoGrid:del:button:1",
        "label": "Delete photo",
        "how": "Confirm removal of this designated disposable photo only; inspect the target rather than relying on the open album.",
        "selector": "[data-training-control=\"admin.js:renderPhotoGrid:del:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderPhotoGrid:ok:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:native-dialog:native-dialog:6",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:nextAlbum:native-dialog:1",
        "label": "Album",
        "how": "Edit the selected photo’s album. In bulk editing, a blank album keeps existing values; the single-photo editor may use General for blank.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:nextTags:native-dialog:1",
        "label": "Tags (comma-separated)",
        "how": "Enter the assigned fictional tags separated by commas; a blank value in bulk editing keeps current tags.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:native-dialog:native-dialog:7",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:confirmed:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      }
    ]
  },
  {
    "id": "photo-storage",
    "module": "photos",
    "title": "Photo storage folders and destructive controls",
    "where": "Photos → Advanced tools → Photo Storage",
    "target": "#advancedPhotoTools summary",
    "question": "What does Refresh This Folder do?",
    "options": [
      "Refreshes the gallery connection for the chosen storage prefix; it does not upload a file.",
      "Creates a new upload of every photo."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:advancedPhotoTools:summary:Advanced Photo Tools",
        "label": "Advanced Photo Tools",
        "how": "Expand Photo Storage to browse only your designated gallery prefix.",
        "selector": "[data-training-control=\"advancedPhotoTools:summary:Advanced Photo Tools\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:r2RefreshBtn",
        "label": "Refresh",
        "how": "Reload the current page’s stored data; it does not submit unsaved form values.",
        "selector": "#r2RefreshBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:r2UpBtn",
        "label": "Up",
        "how": "Navigate to the parent storage prefix; this does not delete or synchronize objects.",
        "selector": "#r2UpBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:r2SyncFolderBtn",
        "label": "Refresh This Folder",
        "how": "Confirm only the assigned storage prefix before refreshing its gallery connection; no new file is uploaded.",
        "selector": "#r2SyncFolderBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:r2PrefixInput",
        "label": "Folder",
        "how": "Enter only the assigned practice storage prefix. Go browses that prefix; it does not upload or synchronize by itself.",
        "selector": "#r2PrefixInput",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:r2GoBtn",
        "label": "Go",
        "how": "Browse the typed storage prefix; inspect the resulting breadcrumb and objects.",
        "selector": "#r2GoBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin.js:renderR2Breadcrumb:btn:button:1",
        "label": "Storage breadcrumb",
        "how": "Choose a displayed ancestor prefix to navigate within gallery storage; this is not an upload or deletion.",
        "selector": "[data-training-control=\"admin.js:renderR2Breadcrumb:btn:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderR2Tree:openBtn:button:1",
        "label": "Open folder",
        "how": "Browse the selected storage prefix and inspect its breadcrumb before Refresh This Folder.",
        "selector": "[data-training-control=\"admin.js:renderR2Tree:openBtn:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderR2Tree:viewBtn:button:1",
        "label": "View stored file",
        "how": "Open the exact storage object in a new tab; verify its identity without publishing/sharing it.",
        "selector": "[data-training-control=\"admin.js:renderR2Tree:viewBtn:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderR2Tree:delBtn:button:1",
        "label": "Delete stored file",
        "how": "Confirm the exact disposable object key. Storage deletion is destructive and differs from hiding a gallery row.",
        "selector": "[data-training-control=\"admin.js:renderR2Tree:delBtn:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderR2Tree:native-dialog:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:syncFromR2:ok:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      }
    ]
  },
  {
    "id": "announcement",
    "module": "announcements",
    "title": "Announcement create and edit fields",
    "where": "Announcements & Bulletins → Announcements",
    "target": "#subTabBtn-content-announcements",
    "question": "What must you inspect when changing expiration?",
    "options": [
      "Only the title.",
      "Never expires and the saved Show until/expiry, then the public preview separately."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:subTabBtn-content-announcements",
        "label": "Announcements",
        "how": "Open website announcements, separate from newsletter announcement text.",
        "selector": "#subTabBtn-content-announcements",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:announceForm:input:title:Title",
        "label": "Title",
        "how": "Enter the exact assigned fictional title and keep it distinguishable from other learners’ records.",
        "selector": "#announceForm [name=\"title\"]",
        "options": [],
        "constraints": {
          "required": "",
          "maxlength": "120"
        }
      },
      {
        "id": "static:announceForm:textarea:body:Message",
        "label": "Message",
        "how": "Enter the assigned fictional content, avoiding private member data, secrets and payment details.",
        "selector": "#announceForm [name=\"body\"]",
        "options": [],
        "constraints": {
          "required": "",
          "maxlength": "5000"
        }
      },
      {
        "id": "static:announceForm:input:expiresInDays:30:Expires in days",
        "label": "Expires in days",
        "how": "Use a positive number of days for expiry; the practice announcement requires 7. Inspect Never expires before posting.",
        "selector": "#announceForm [name=\"expiresInDays\"][value=\"30\"]",
        "options": [],
        "constraints": {
          "min": "1",
          "max": "365"
        }
      },
      {
        "id": "static:announceForm:input:neverExpires:Never expires",
        "label": "Never expires",
        "how": "Check only for an approved non-expiring announcement. Uncheck it when the task requires an expiration.",
        "selector": "#announceForm [name=\"neverExpires\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:announceForm:button:Post Announcement",
        "label": "Post Announcement",
        "how": "Post the assigned fictional title/message once after inspecting expiry and preview. Inspect saved state before any retry.",
        "selector": "[data-training-control=\"announceForm:button:Post Announcement\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin.js:renderAnnouncements:titleInput:input:1",
        "label": "Title",
        "how": "Enter the exact assigned fictional title and keep it distinguishable from other learners’ records.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:titleInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:bodyInput:textarea:1",
        "label": "Message",
        "how": "Enter the assigned fictional content, avoiding private member data, secrets and payment details.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:bodyInput:textarea:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:startsInput:input:1",
        "label": "Show from (optional)",
        "how": "In the announcement editor this field is displayed but the current announcement API does not persist startsAt. Do not rely on it to delay publication; note this limitation for the trainer.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:startsInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:endsInput:input:1",
        "label": "Show until",
        "how": "Choose an end later than the start. A bulletin outside its saved window may correctly be absent from the public page.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:endsInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:neverInput:input:1",
        "label": "Never expires",
        "how": "Check only for an approved non-expiring announcement. Uncheck it when the task requires an expiration.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:neverInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:summary:summary:1",
        "label": "Expand saved record",
        "how": "Expand the saved event/announcement/bulletin summary and inspect its title, timing and content before editing.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:summary:summary:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:save:button:1",
        "label": "Save",
        "how": "Inspect the exact edited record and confirmation; save once, reload and verify supported stored fields before retrying an uncertain result.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:save:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:native-dialog:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:cancel:button:1",
        "label": "Cancel",
        "how": "Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:cancel:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:edit:button:1",
        "label": "Edit",
        "how": "Open the selected posted transaction for correction. Editing is disabled for voided entries and roles lacking finance.edit_void.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:edit:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:del:button:1",
        "label": "Delete",
        "how": "Inspect the target and confirmation. In Mailbox this moves organization state to Deleted; content/photo deletion has different effects and is limited to disposable records.",
        "selector": "[data-training-control=\"admin.js:renderAnnouncements:del:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderAnnouncements:native-dialog:native-dialog:2",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:native-dialog:native-dialog:8",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      }
    ]
  },
  {
    "id": "bulletin",
    "module": "announcements",
    "title": "Bulletin file, display window and matching announcement",
    "where": "Announcements & Bulletins → Bulletins",
    "target": "#subTabBtn-content-bulletins",
    "question": "Does deleting a bulletin prove that its matching announcement was removed?",
    "options": [
      "No. Inspect the separate announcement.",
      "Yes. Assume both disappear together."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:subTabBtn-content-bulletins",
        "label": "Bulletins",
        "how": "Open scheduled bulletin uploads, separate from announcement records.",
        "selector": "#subTabBtn-content-bulletins",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:bulletinForm:input:title:Bulletin title",
        "label": "Bulletin title",
        "how": "Enter the exact fictional title from your assigned bulletin task.",
        "selector": "#bulletinForm [name=\"title\"]",
        "options": [],
        "constraints": {
          "required": "",
          "maxlength": "120"
        }
      },
      {
        "id": "static:bulletinForm:input:file:File",
        "label": "File",
        "how": "Choose a synthetic supported PDF/image; keep it under 19 MB to stay within the Worker request limit including form overhead.",
        "selector": "#bulletinForm [name=\"file\"]",
        "options": [],
        "constraints": {
          "required": "",
          "accept": "application/pdf,image/*"
        }
      },
      {
        "id": "static:bulletinForm:input:startsAt:Show from",
        "label": "Show from",
        "how": "Choose the local start date/time for display, and inspect the saved result. The bulletin practice window must include the current instant.",
        "selector": "#bulletinForm [name=\"startsAt\"]",
        "options": [],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:bulletinForm:input:endsAt:Show until",
        "label": "Show until",
        "how": "Choose an end later than the start. A bulletin outside its saved window may correctly be absent from the public page.",
        "selector": "#bulletinForm [name=\"endsAt\"]",
        "options": [],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:bulletinForm:input:createAnnouncement:Create matching announcement",
        "label": "Create matching announcement",
        "how": "Choose whether this bulletin also creates a separate announcement. For the first saved-result upload leave it unchecked; inspect the optional announcement fields when learning the feature.",
        "selector": "#bulletinForm [name=\"createAnnouncement\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:bulletinForm:input:announcementTitle:Announcement title (optional)",
        "label": "Announcement title (optional)",
        "how": "If creating a matching announcement, enter its assigned title; it is separate from the bulletin title.",
        "selector": "#bulletinForm [name=\"announcementTitle\"]",
        "options": [],
        "constraints": {
          "maxlength": "120"
        }
      },
      {
        "id": "static:bulletinForm:textarea:announcementBody:Announcement message (optional)",
        "label": "Announcement message (optional)",
        "how": "If creating a matching announcement, enter its assigned message; inspect the separate resulting announcement.",
        "selector": "#bulletinForm [name=\"announcementBody\"]",
        "options": [],
        "constraints": {
          "maxlength": "5000"
        }
      },
      {
        "id": "static:bulletinForm:button:Upload Bulletin",
        "label": "Upload Bulletin",
        "how": "Upload the synthetic file once after checking title, display window and optional matching announcement.",
        "selector": "[data-training-control=\"bulletinForm:button:Upload Bulletin\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin.js:renderBulletins:titleInput:input:1",
        "label": "Title",
        "how": "Enter the exact assigned fictional title and keep it distinguishable from other learners’ records.",
        "selector": "[data-training-control=\"admin.js:renderBulletins:titleInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:startsInput:input:1",
        "label": "Show from",
        "how": "Choose the local start date/time for display, and inspect the saved result. The bulletin practice window must include the current instant.",
        "selector": "[data-training-control=\"admin.js:renderBulletins:startsInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:endsInput:input:1",
        "label": "Show until",
        "how": "Choose an end later than the start. A bulletin outside its saved window may correctly be absent from the public page.",
        "selector": "[data-training-control=\"admin.js:renderBulletins:endsInput:input:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:summary:summary:1",
        "label": "Expand saved record",
        "how": "Expand the saved event/announcement/bulletin summary and inspect its title, timing and content before editing.",
        "selector": "[data-training-control=\"admin.js:renderBulletins:summary:summary:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:open:a:1",
        "label": "Open saved bulletin",
        "how": "Open this bulletin’s actual stored file in a new tab; inspect the output with the trainer.",
        "selector": "[data-training-control=\"admin.js:renderBulletins:open:a:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:save:button:1",
        "label": "Save",
        "how": "Inspect the exact edited record and confirmation; save once, reload and verify supported stored fields before retrying an uncertain result.",
        "selector": "[data-training-control=\"admin.js:renderBulletins:save:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:native-dialog:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:cancel:button:1",
        "label": "Cancel",
        "how": "Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state.",
        "selector": "[data-training-control=\"admin.js:renderBulletins:cancel:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:edit:button:1",
        "label": "Edit",
        "how": "Open the selected posted transaction for correction. Editing is disabled for voided entries and roles lacking finance.edit_void.",
        "selector": "[data-training-control=\"admin.js:renderBulletins:edit:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:del:button:1",
        "label": "Delete",
        "how": "Inspect the target and confirmation. In Mailbox this moves organization state to Deleted; content/photo deletion has different effects and is limited to disposable records.",
        "selector": "[data-training-control=\"admin.js:renderBulletins:del:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderBulletins:native-dialog:native-dialog:2",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:native-dialog:native-dialog:10",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      }
    ]
  },
  {
    "id": "newsletter-recipients",
    "module": "newsletter",
    "title": "Recipient group and subscriber selection",
    "where": "Newsletter → Step 1",
    "target": "#newsletterGroupSelect",
    "question": "Does selecting recipients prove they consent to delivery?",
    "options": [
      "Yes. Selection overrides status.",
      "No. Verify subscription status and the intended group/scope."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:newsletterGroupSelect",
        "label": "Filter by group",
        "how": "Choose the intended directory group to narrow eligible newsletter recipients; inspect the recipient summary and subscription status.",
        "selector": "#newsletterGroupSelect",
        "options": [
          {
            "value": "",
            "label": "All groups"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:newsletterRecipients",
        "label": "Subscriber list",
        "how": "Select only the intended fictional consenting recipients. Selection is not evidence of consent and does not override unsubscribes.",
        "selector": "#newsletterRecipients",
        "options": [
          {
            "value": "__all__",
            "label": "All subscribers in selected group"
          }
        ],
        "constraints": {}
      }
    ]
  },
  {
    "id": "newsletter-editor",
    "module": "newsletter",
    "title": "Newsletter subject, date and eight sections",
    "where": "Newsletter → Step 2",
    "target": "#newsletterSubject",
    "question": "Which editor should routine newsletter work use?",
    "options": [
      "The structured sections and Live Email Template Preview.",
      "Overwrite the raw template without inspecting it."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:newsletterSubject",
        "label": "Subject line",
        "how": "Enter a descriptive fictional subject and inspect it in the preview; use the exact assigned subject for saved-result checks.",
        "selector": "#newsletterSubject",
        "options": [],
        "constraints": {
          "required": "",
          "maxlength": "140"
        }
      },
      {
        "id": "static:newsletterWeekOfDate",
        "label": "Week of date",
        "how": "Set the week represented by the newsletter; this date is separate from the scheduled delivery date.",
        "selector": "#newsletterWeekOfDate",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterSectionHeader",
        "label": "01. Header (centered)",
        "how": "Edit the header section shown centered in the live email preview; inspect alignment and line breaks.",
        "selector": "#newsletterSectionHeader",
        "options": [],
        "constraints": {
          "maxlength": "400"
        }
      },
      {
        "id": "static:newsletterSectionWelcome",
        "label": "02. Welcome (left-aligned body)",
        "how": "Write the welcoming body text; the draft exercise requires Practice welcome.",
        "selector": "#newsletterSectionWelcome",
        "options": [],
        "constraints": {
          "maxlength": "2500"
        }
      },
      {
        "id": "static:newsletterSectionAnnouncements",
        "label": "03. Announcements",
        "how": "Enter approved fictional announcements in this newsletter section; this does not create separate website announcement records.",
        "selector": "#newsletterSectionAnnouncements",
        "options": [],
        "constraints": {
          "maxlength": "2500"
        }
      },
      {
        "id": "static:newsletterSectionEvents",
        "label": "04. Events",
        "how": "Enter the intended event summary; this text does not create calendar events.",
        "selector": "#newsletterSectionEvents",
        "options": [],
        "constraints": {
          "maxlength": "2500"
        }
      },
      {
        "id": "static:newsletterSectionMinistryUpdates",
        "label": "05. Ministry updates",
        "how": "Enter the assigned fictional ministry updates and inspect their placement in the preview.",
        "selector": "#newsletterSectionMinistryUpdates",
        "options": [],
        "constraints": {
          "maxlength": "2500"
        }
      },
      {
        "id": "static:newsletterSectionPastorMessage",
        "label": "06. Pastor message",
        "how": "Enter the approved sample pastor message; inspect its text and links before any supervised real send.",
        "selector": "#newsletterSectionPastorMessage",
        "options": [],
        "constraints": {
          "maxlength": "2500"
        }
      },
      {
        "id": "static:newsletterSectionContactLine",
        "label": "07. Contact line (footer left)",
        "how": "Set the newsletter’s left footer contact text; verify the fictional details in preview.",
        "selector": "#newsletterSectionContactLine",
        "options": [],
        "constraints": {
          "maxlength": "200"
        }
      },
      {
        "id": "static:newsletterSectionFooterLine",
        "label": "08. Footer line (footer right)",
        "how": "Set the right footer text and inspect wrapping/alignment in preview.",
        "selector": "#newsletterSectionFooterLine",
        "options": [],
        "constraints": {
          "maxlength": "200"
        }
      },
      {
        "id": "static:newsletterForm:summary:Advanced: raw message body",
        "label": "Advanced: raw message body",
        "how": "Expand the raw-template reference only when instructed; the structured editor is preferred for routine work.",
        "selector": "[data-training-control=\"newsletterForm:summary:Advanced: raw message body\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterMessage",
        "label": "Message body template",
        "how": "This advanced raw body can override the structured result. Inspect its purpose and cancel unassigned edits; routine editing uses the eight sections.",
        "selector": "#newsletterMessage",
        "options": [],
        "constraints": {
          "required": "",
          "maxlength": "12000"
        }
      }
    ]
  },
  {
    "id": "newsletter-send",
    "module": "newsletter",
    "title": "Scheduling, tests, draft and sending controls",
    "where": "Newsletter → Step 3",
    "target": "#newsletterScheduleTimezone",
    "question": "What matters before scheduling a church newsletter?",
    "options": [
      "Only the time displayed by the browser.",
      "The date, time, intended church timezone, recipients and preview."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:newsletterScheduleDate",
        "label": "Date to send",
        "how": "Choose the intended send date only for a trainer-approved schedule; preview delivery stays blocked.",
        "selector": "#newsletterScheduleDate",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterScheduleTime",
        "label": "Time to send",
        "how": "Set hours, minutes and AM/PM in the offered time picker, then verify the selected timezone and date.",
        "selector": "#newsletterScheduleTime",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterScheduleTimezone",
        "label": "Time zone Your browser time zone will be selected automatically.",
        "how": "Explicitly select America/Chicago for church-local scheduling unless instructed otherwise. Do not trust the browser’s default timezone.",
        "selector": "#newsletterScheduleTimezone",
        "options": [
          {
            "value": "America/Chicago",
            "label": "America/Chicago"
          },
          {
            "value": "America/New_York",
            "label": "America/New_York"
          },
          {
            "value": "America/Los_Angeles",
            "label": "America/Los_Angeles"
          },
          {
            "value": "UTC",
            "label": "UTC"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:newsletterTestRecipientsInput",
        "label": "Test email address(es) Use commas or Enter to add each address. Leave blank to send the test to your signed-in email.",
        "how": "Enter approved test addresses using commas or Enter. Remove an address chip to exclude it; preview test delivery remains blocked.",
        "selector": "#newsletterTestRecipientsInput",
        "options": [],
        "constraints": {
          "maxlength": "800"
        }
      },
      {
        "id": "static:newsletterSendTestBtn",
        "label": "Send Test",
        "how": "Inspect the intended test recipient chips or signed-in default, then leave real delivery blocked in preview.",
        "selector": "#newsletterSendTestBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterSendNowBtn",
        "label": "Send Now",
        "how": "Inspect subject, content, recipient scope and confirmation; do not attempt real delivery in preview.",
        "selector": "#newsletterSendNowBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterSaveDraftBtn",
        "label": "Save Draft",
        "how": "Save the practice newsletter without delivery; reopen the matching draft to inspect content.",
        "selector": "#newsletterSaveDraftBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterScheduleBtn",
        "label": "Schedule for Later",
        "how": "Inspect date, time, timezone and recipients, and leave actual scheduled delivery blocked in preview.",
        "selector": "#newsletterScheduleBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin.js:module:removeBtn:button:1",
        "label": "Remove test recipient",
        "how": "Remove this address chip from the test-recipient scope; it does not unsubscribe the address.",
        "selector": "[data-training-control=\"admin.js:module:removeBtn:button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:module:native-dialog:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:native-dialog:native-dialog:2",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:native-dialog:native-dialog:3",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:module:native-dialog:native-dialog:4",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      }
    ]
  },
  {
    "id": "newsletter-records",
    "module": "newsletter",
    "title": "Draft, scheduled and history record actions",
    "where": "Newsletter → View Records",
    "target": "#newsletterRecordsToggle",
    "question": "Does a stored history record prove that a recipient read the email?",
    "options": [
      "No. Saved/accepted/delivered/read are different outcomes.",
      "Yes. History certifies reading."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:newsletterRecordsToggle",
        "label": "View Records",
        "how": "Expand newsletter saved records and compare Drafts, Scheduled and History.",
        "selector": "#newsletterRecordsToggle",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterRecordsTabDrafts",
        "label": "Drafts",
        "how": "Show saved, unsent newsletter drafts; opening a draft does not prove delivery.",
        "selector": "#newsletterRecordsTabDrafts",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterRecordsTabScheduled",
        "label": "Scheduled",
        "how": "Show scheduled records and inspect their status/timezone; preview sending remains blocked.",
        "selector": "#newsletterRecordsTabScheduled",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:newsletterRecordsTabHistory",
        "label": "History",
        "how": "Show historical newsletter records; saved/accepted statuses do not establish reading or delivery.",
        "selector": "#newsletterRecordsTabHistory",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin.js:module:wireRecordsActions:native-dialog:1",
        "label": "Confirmation",
        "how": "Read the exact target, selected count and operation. Cancel unassigned/destructive/external operations; a confirmation does not prove saved completion.",
        "selector": null,
        "options": []
      },
      {
        "id": "source:admin.js:renderNewsletterRecordsList:html-button:1",
        "label": "Load newsletter record",
        "how": "Load this exact Draft/Scheduled/History record into the editor. Inspect its state and date before changing or deleting anything.",
        "selector": "[data-training-control=\"admin.js:renderNewsletterRecordsList:html-button:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderNewsletterRecordsList:html-button:2",
        "label": "Delete newsletter record",
        "how": "Confirm deletion of only the assigned disposable saved newsletter; inspect Drafts/Scheduled/History afterward.",
        "selector": "[data-training-control=\"admin.js:renderNewsletterRecordsList:html-button:2\"]",
        "options": []
      }
    ]
  },
  {
    "id": "finance-record",
    "module": "finances",
    "title": "Money type, details, payment and review controls",
    "where": "Church Finances → Record Money",
    "target": "[data-finance-tab=\"record\"]",
    "question": "What should you do after an uncertain Save Entry response?",
    "options": [
      "Record the same entry repeatedly.",
      "Inspect Review Transactions before trying to save again."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "source:workspace/finance.mjs:financeRecorder:btn:button:1",
        "label": "Finance tab",
        "how": "Compare Record Money, Review Transactions, Reports & Printing and Zeffy Donations. Unsaved entry changes may require a discard confirmation.",
        "selector": "[data-training-control=\"workspace/finance.mjs:financeRecorder:btn:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:confirmDialog:input:textarea:1",
        "label": "Confirmation text",
        "how": "Open Review Transactions, then Void on the assigned posted entry. Enter its required Reason for voiding. A reason is required before Void Transaction.",
        "selector": "[data-training-control=\"workspace/finance.mjs:confirmDialog:input:textarea:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:confirmDialog:cancel:button:1",
        "label": "Cancel",
        "how": "Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state.",
        "selector": "[data-training-control=\"workspace/finance.mjs:confirmDialog:cancel:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:confirmDialog:ok:button:1",
        "label": "Confirm / Discard / Void Transaction",
        "how": "Read the named transaction/action before confirming. Cancel unassigned changes. Void retains history; Discard clears unsaved entry values.",
        "selector": "[data-training-control=\"workspace/finance.mjs:confirmDialog:ok:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:selectControl:select:select:1",
        "label": "Category / Fund / Payment method selector",
        "how": "Choose Category/Fund or Payment method in its current entry/filter context; blank/all filter values are different from required entry values.",
        "selector": "[data-training-control=\"workspace/finance.mjs:selectControl:select:select:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:progress:btn:button:1",
        "label": "Entry step",
        "how": "Use Money Type, Details, Payment and Review to revisit reached steps; future steps stay disabled until their prerequisites are reached.",
        "selector": "[data-training-control=\"workspace/finance.mjs:progress:btn:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:received:button:1",
        "label": "Money Received",
        "how": "Choose income direction before entering the assigned amount and Received from details.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:received:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:spent:button:1",
        "label": "Money Spent",
        "how": "Choose expense direction before entering the assigned amount and Paid to details.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:spent:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:button:button:1",
        "label": "Continue",
        "how": "Advance to the next entry step after correcting validation errors; this does not save a transaction.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:date:input:1",
        "label": "Date received / Date spent",
        "how": "Choose Money Received or Money Spent, then Continue to Details. Set the fictional transaction date; direction determines whether it says received or spent.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:date:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:category:selectControl:1",
        "label": "Category",
        "how": "In Record Money choose Continue to Details and select the assigned Category. Entry categories are required; All categories in Filters broadens the result scope.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:category:selectControl:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:fund:selectControl:1",
        "label": "Fund",
        "how": "In Record Money choose Continue to Details and select the assigned Fund. Entry funds are required; All funds in Filters broadens the result scope.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:fund:selectControl:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:amount:input:1",
        "label": "Amount",
        "how": "Choose Money Received or Money Spent, then Continue to Details. Enter a positive Amount in increments of 0.01 and inspect it in Review before saving.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:amount:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:actions:button:1",
        "label": "Back",
        "how": "Return to the message list or an earlier entry step without submitting a new operation.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:actions:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:button:button:2",
        "label": "Manage Categories & Funds",
        "how": "Open the shared category/fund manager from entry Details if your role permits. Preserve baseline values.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:button:button:3",
        "label": "Continue",
        "how": "Advance to the next entry step after correcting validation errors; this does not save a transaction.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:button:button:3\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:method:selectControl:1",
        "label": "Payment method",
        "how": "From entry Details choose Continue to Payment, then choose Cash, Check, Card, ACH / Bank, Online or Other when known; this optional description does not process a payment.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:method:selectControl:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:party:input:1",
        "label": "Received from / Paid to",
        "how": "From entry Details choose Continue to Payment and enter the exact assigned fictional party name; direction changes the label. This field helps identify duplicates after an uncertain save.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:party:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:memo:textarea:1",
        "label": "Memo",
        "how": "In the entry Payment step, enter an assigned fictional Memo within 500 characters; do not include member/payment secrets.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:memo:textarea:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:button:button:4",
        "label": "Back",
        "how": "Return to the message list or an earlier entry step without submitting a new operation.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:button:button:4\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:button:button:5",
        "label": "Review Entry",
        "how": "Inspect direction, date, category, fund, amount, payment method, party and memo before Save Entry.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:button:button:5\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:button:button:6",
        "label": "Back",
        "how": "Return to the message list or an earlier entry step without submitting a new operation.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:button:button:6\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderRecord:button:button:7",
        "label": "Save Changes / Save Entry",
        "how": "Save once after reviewing all displayed details. After an uncertain response inspect Review Transactions before retrying; edit saves update the selected entry.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderRecord:button:button:7\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderSaved:button:button:1",
        "label": "Print Receipt",
        "how": "Open receipt/print preview for the selected entry; allow pop-ups only as approved and inspect actual output with the trainer.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderSaved:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderSaved:button:button:2",
        "label": "Review Transaction",
        "how": "Open the saved entry in Review Transactions using its party/category context; verify its stored details.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderSaved:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderSaved:button:button:3",
        "label": "Record Another",
        "how": "Begin a new blank money-entry workflow only after verifying the previous save; this is not a retry of an uncertain save.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderSaved:button:button:3\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:financeRecorder:button:button:1",
        "label": "Refresh",
        "how": "Reload the current page’s stored data; it does not submit unsaved form values.",
        "selector": "[data-training-control=\"workspace/finance.mjs:financeRecorder:button:button:1\"]",
        "options": []
      }
    ]
  },
  {
    "id": "finance-history",
    "module": "finances",
    "title": "Transaction search, filters and correction controls",
    "where": "Church Finances → Review Transactions",
    "target": "[data-finance-tab=\"review\"]",
    "question": "What happens to a voided entry?",
    "options": [
      "It remains in history with its reason and is excluded from posted totals.",
      "It is permanently erased."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "source:workspace/finance.mjs:renderReview:search:input:1",
        "label": "Search transactions",
        "how": "Search transaction descriptions/party/memo within the active direction/date/category/fund/payment filters; press Enter or Search to apply.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:search:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:button:button:1",
        "label": "Direction filter",
        "how": "Compare All, Money Received and Money Spent in history; this filters stored entries rather than changing their direction.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:filters:summary:1",
        "label": "Filters",
        "how": "Expand date presets, From/Through, Category, Fund and Payment method; use Apply Filters to load the intended scope.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:filters:summary:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:from:input:1",
        "label": "From date",
        "how": "Set the inclusive start of the desired report/filter range; inspect it together with Through date.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:from:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:to:input:1",
        "label": "Through date",
        "how": "Set the inclusive end of the report/filter range; verify its relation to From date.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:to:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:cat:selectControl:1",
        "label": "Category",
        "how": "In Record Money choose Continue to Details and select the assigned Category. Entry categories are required; All categories in Filters broadens the result scope.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:cat:selectControl:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:fund:selectControl:1",
        "label": "Fund",
        "how": "In Record Money choose Continue to Details and select the assigned Fund. Entry funds are required; All funds in Filters broadens the result scope.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:fund:selectControl:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:method:selectControl:1",
        "label": "Payment method",
        "how": "From entry Details choose Continue to Payment, then choose Cash, Check, Card, ACH / Bank, Online or Other when known; this optional description does not process a payment.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:method:selectControl:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:button:button:2",
        "label": "Last 7 Days",
        "how": "Populate the last seven days in the filter form; Apply Filters performs the query.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:button:button:3",
        "label": "Last 30 Days",
        "how": "Populate the last thirty days, then Apply Filters.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:button:button:3\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:button:button:4",
        "label": "Last 90 Days",
        "how": "Populate the last ninety days, then Apply Filters.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:button:button:4\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:button:button:5",
        "label": "All Dates",
        "how": "Clear date bounds in the form, then Apply Filters; other filters may still narrow results.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:button:button:5\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:button:button:6",
        "label": "Apply Filters",
        "how": "Load the current date/category/fund/payment-method choices; inspect the matching transaction count.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:button:button:6\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:button:button:7",
        "label": "Reset",
        "how": "Clear transaction search/direction/date/category/fund/method restrictions and reload history; it does not erase entries.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:button:button:7\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:tools:button:1",
        "label": "Search",
        "how": "Apply the current history search within the active filters.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:tools:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:view:button:1",
        "label": "View transaction",
        "how": "Expand this exact saved transaction’s details, including status and void reason when present.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:view:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:edit:button:1",
        "label": "Edit transaction",
        "how": "Correct only the assigned posted transaction. The control is disabled for voided entries or insufficient permissions.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:edit:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:receipt:button:1",
        "label": "Receipt",
        "how": "Open a print view for this exact entry, distinct from the bulk receipt picker; inspect actual output.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:receipt:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:voidBtn:button:1",
        "label": "Void",
        "how": "Open the reason/confirmation dialog for the assigned posted entry only. Voided entries remain in history and do not contribute to posted totals.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:voidBtn:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:view:button:2",
        "label": "View",
        "how": "Expand the selected record’s saved details, including status/reason when present; no data is changed.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:view:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:edit:button:2",
        "label": "Edit",
        "how": "Open the selected posted transaction for correction. Editing is disabled for voided entries and roles lacking finance.edit_void.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:edit:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:receipt:button:2",
        "label": "Receipt",
        "how": "Open a print view for this exact entry, distinct from the bulk receipt picker; inspect actual output.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:receipt:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReview:voidBtn:button:2",
        "label": "Void",
        "how": "Open the reason/confirmation dialog for the assigned posted entry only. Voided entries remain in history and do not contribute to posted totals.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReview:voidBtn:button:2\"]",
        "options": []
      }
    ]
  },
  {
    "id": "finance-lists",
    "module": "finances",
    "title": "Category and fund list manager",
    "where": "Record Money → Details → Manage Categories & Funds",
    "target": "[data-finance-tab=\"record\"]",
    "question": "Which list values may be removed in training?",
    "options": [
      "Any unused-looking baseline value.",
      "Only designated disposable values; preserve shared baseline choices."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "source:workspace/finance.mjs:section:input:input:1",
        "label": "Add Categories / Add Funds",
        "how": "Enter a trainer-approved disposable category or fund; avoid duplicate labels and preserve shared baseline lists.",
        "selector": "[data-training-control=\"workspace/finance.mjs:section:input:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:draw:remove:button:1",
        "label": "Remove list value",
        "how": "Remove only the designated disposable category/fund. The UI keeps at least one value; removal is staged until Save Lists.",
        "selector": "[data-training-control=\"workspace/finance.mjs:draw:remove:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:section:button:button:1",
        "label": "Add",
        "how": "Stage the new category/fund in the current list. Save Lists persists it; Cancel abandons staged changes.",
        "selector": "[data-training-control=\"workspace/finance.mjs:section:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:openListManager:cancel:button:1",
        "label": "Cancel",
        "how": "Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state.",
        "selector": "[data-training-control=\"workspace/finance.mjs:openListManager:cancel:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:openListManager:save:button:1",
        "label": "Save Lists",
        "how": "Persist only approved disposable list changes. Lists are shared; verify the selectors afterward and preserve baseline values.",
        "selector": "[data-training-control=\"workspace/finance.mjs:openListManager:save:button:1\"]",
        "options": []
      }
    ]
  },
  {
    "id": "finance-reports",
    "module": "finances",
    "title": "Report periods, receipts and export controls",
    "where": "Church Finances → Reports & Printing",
    "target": "[data-finance-tab=\"reports\"]",
    "question": "Why can Money Flow and Giving Breakdown differ?",
    "options": [
      "Money Flow is all-time; Giving Breakdown uses the selected period.",
      "The charts must always use the same scope."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "source:workspace/finance.mjs:renderReports:rangeButtons:button:1",
        "label": "This Week",
        "how": "Use the current seven-day report period for Giving Breakdown, exports and report rows. Money Flow remains all-time.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReports:rangeButtons:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReports:rangeButtons:button:2",
        "label": "This Month",
        "how": "Use the current month-to-date report period; Money Flow remains all-time.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReports:rangeButtons:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReports:exportControls:button:1",
        "label": "CSV",
        "how": "Download the current report-period transactions only if your role has finance.export. Inspect actual output.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReports:exportControls:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReports:exportControls:button:2",
        "label": "Google Sheets",
        "how": "Inspect the separate Sheets handoff: it downloads CSV and opens a new-sheet page for manual import, not a verified automatic external sync. Leave external publishing/sharing unperformed.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReports:exportControls:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReports:actions:button:1",
        "label": "Print Transaction History",
        "how": "Print the loaded report-period rows; inspect actual output rather than treating the button click as verification.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReports:actions:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:renderReports:actions:button:2",
        "label": "Print Selected Receipts",
        "how": "Open the selection dialog for the current report-period rows; review Search, Select All, Clear, selection checkboxes and Print Selected.",
        "selector": "[data-training-control=\"workspace/finance.mjs:renderReports:actions:button:2\"]",
        "options": []
      }
    ]
  },
  {
    "id": "finance-receipts",
    "module": "finances",
    "title": "Receipt selection and printing scope",
    "where": "Reports & Printing → Print Selected Receipts",
    "target": "[data-finance-tab=\"reports\"]",
    "question": "What should be checked after a print/download action?",
    "options": [
      "Assume the click proves correct output.",
      "The actual output and selected records with the trainer."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "source:workspace/finance.mjs:openReceiptSelector:search:input:1",
        "label": "Search receipt transactions",
        "how": "Narrow the receipt-picker display; inspect the selected count because earlier selections may remain outside the visible search results.",
        "selector": "[data-training-control=\"workspace/finance.mjs:openReceiptSelector:search:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:draw:cb:input:1",
        "label": "Select record",
        "how": "Toggle this exact row/photo/receipt selection. Inspect the selected count and action scope before a bulk operation.",
        "selector": "[data-training-control=\"workspace/finance.mjs:draw:cb:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:openReceiptSelector:button:button:1",
        "label": "Select All",
        "how": "Select every transaction in the current report’s loaded rows, not only the receipt search’s visible matches. Inspect selection scope carefully.",
        "selector": "[data-training-control=\"workspace/finance.mjs:openReceiptSelector:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:openReceiptSelector:button:button:2",
        "label": "Clear",
        "how": "Clear receipt selections without deleting any transaction.",
        "selector": "[data-training-control=\"workspace/finance.mjs:openReceiptSelector:button:button:2\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:openReceiptSelector:button:button:3",
        "label": "Cancel",
        "how": "Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state.",
        "selector": "[data-training-control=\"workspace/finance.mjs:openReceiptSelector:button:button:3\"]",
        "options": []
      },
      {
        "id": "source:workspace/finance.mjs:openReceiptSelector:button:button:4",
        "label": "Print Selected",
        "how": "Print only the selected report entries; inspect count/scope and actual print/PDF output with the trainer.",
        "selector": "[data-training-control=\"workspace/finance.mjs:openReceiptSelector:button:button:4\"]",
        "options": []
      }
    ]
  },
  {
    "id": "zeffy",
    "module": "finances",
    "title": "Donation filters, details and connection controls",
    "where": "Church Finances → Zeffy Donations",
    "target": "[data-finance-tab=\"zeffy\"]",
    "question": "Should production credentials be added to make preview Sync Now run?",
    "options": [
      "No. Keep external synchronization disabled in preview.",
      "Yes. Preview requires production synchronization."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "source:workspace/zeffy.mjs:campaigns:close:button:1",
        "label": "Close",
        "how": "Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:campaigns:close:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:next:more:button:1",
        "label": "More campaigns",
        "how": "Request the next campaign page only when offered in an approved environment; preserve preview external-operation blocks.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:next:more:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:next:button:button:1",
        "label": "Retry",
        "how": "Retry the failed read or draft save offered here only after inspecting the error and saved state. Never assume cancellation rolled a mutation back.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:next:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:render:syncBtn:button:1",
        "label": "Sync Now / Syncing",
        "how": "Inspect configuration, last success, in-progress state and retry window. Sync stays disabled in preview; never add production credentials to bypass it.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:render:syncBtn:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:render:button:button:1",
        "label": "View Campaign IDs",
        "how": "Open the campaign lookup only when offered; preview external lookup remains blocked. Do not treat displayed IDs as a new permission grant.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:render:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:render:search:input:1",
        "label": "Search Zeffy donations",
        "how": "Search imported donor/payment IDs within the chosen status and page; no provider changes occur.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:render:search:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:render:select:select:1",
        "label": "Payment status",
        "how": "Filter imported donations by All statuses, Succeeded, Pending, Failed or Removed; this does not change provider status.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:render:select:select:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:render:filters:button:1",
        "label": "Filter",
        "how": "Apply the Zeffy donor/payment search and status selection, then inspect the current page.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:render:filters:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:render:details:summary:1",
        "label": "View",
        "how": "Expand the selected record’s saved details, including status/reason when present; no data is changed.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:render:details:summary:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:render:previous:button:1",
        "label": "Previous",
        "how": "Go to the previous page/result in the current scope; unavailable page controls are disabled.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:render:previous:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/zeffy.mjs:render:next:button:1",
        "label": "Next",
        "how": "Go to the next page/result within the current scope; this does not create a record.",
        "selector": "[data-training-control=\"workspace/zeffy.mjs:render:next:button:1\"]",
        "options": []
      }
    ]
  },
  {
    "id": "reports",
    "module": "reports",
    "title": "Operational report scope and exports",
    "where": "Reports",
    "target": "[data-training-target=\"report-range\"]",
    "question": "Does Accepted recipients prove email delivery?",
    "options": [
      "Yes. It proves every address read the message.",
      "No. It is an acceptance count, not a delivery/read receipt."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "source:workspace/views.mjs:reports:range:select:1",
        "label": "Report date range",
        "how": "Choose Last 7, 30 or 90 days and inspect the From/Through dates generated for the report.",
        "selector": "[data-training-control=\"workspace/views.mjs:reports:range:select:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/views.mjs:reports:from:input:1",
        "label": "From date",
        "how": "Set the inclusive start of the desired report/filter range; inspect it together with Through date.",
        "selector": "[data-training-control=\"workspace/views.mjs:reports:from:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/views.mjs:reports:to:input:1",
        "label": "Through date",
        "how": "Set the inclusive end of the report/filter range; verify its relation to From date.",
        "selector": "[data-training-control=\"workspace/views.mjs:reports:to:input:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/views.mjs:load:summary:summary:1",
        "label": "Report section",
        "how": "Expand or collapse each authorized Contacts, Rentals, Newsletter or Finance count section; counts have the displayed date scope.",
        "selector": "[data-training-control=\"workspace/views.mjs:load:summary:summary:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/views.mjs:reports:button:button:1",
        "label": "Refresh",
        "how": "Reload the current page’s stored data; it does not submit unsaved form values.",
        "selector": "[data-training-control=\"workspace/views.mjs:reports:button:button:1\"]",
        "options": []
      },
      {
        "id": "source:workspace/views.mjs:reports:button:button:2",
        "label": "Export CSV",
        "how": "Download the current report scope to the approved device and inspect headings and rows; training does not certify the file merely from the click.",
        "selector": "[data-training-control=\"workspace/views.mjs:reports:button:button:2\"]",
        "options": []
      }
    ]
  },
  {
    "id": "access",
    "module": "access",
    "title": "Account creation, filters, role changes and lifecycle",
    "where": "Access Management",
    "target": "#settingsUserSearch",
    "question": "Does adding an account record provision a Cloudflare identity?",
    "options": [
      "No. Identity-provider and Access configuration are separate.",
      "Yes. A database row creates the external identity."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:settingsRolesBtn",
        "label": "Standard role permissions",
        "how": "Open the standard role matrix. View and Manage are distinct and permissions are separate from Cloudflare identity provisioning.",
        "selector": "#settingsRolesBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:settingsRefreshBtn",
        "label": "Refresh",
        "how": "Reload the current page’s stored data; it does not submit unsaved form values.",
        "selector": "#settingsRefreshBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:settingsAddUserForm:input:fullName:Full name",
        "label": "Full name",
        "how": "Enter the exact designated disposable account name; do not use this exercise to modify a real learner.",
        "selector": "#settingsAddUserForm [name=\"fullName\"]",
        "options": [],
        "constraints": {
          "required": "",
          "maxlength": "120"
        }
      },
      {
        "id": "static:settingsAddUserForm:input:email:Email",
        "label": "Email",
        "how": "Use the designated disposable example.com identity. This database entry does not create a Cloudflare sign-in identity.",
        "selector": "#settingsAddUserForm [name=\"email\"]",
        "options": [],
        "constraints": {
          "required": "",
          "maxlength": "254"
        }
      },
      {
        "id": "static:settingsAddRole",
        "label": "Role",
        "how": "Choose the intended standard account role and inspect its permission summary; do not change real learners or activate a fictional identity.",
        "selector": "#settingsAddRole",
        "options": [],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:settingsAddStatus",
        "label": "Status",
        "how": "Choose/filter Pending, Active, Suspended or Revoked where offered. Status controls account access and is separate from directory/subscriber status.",
        "selector": "#settingsAddStatus",
        "options": [
          {
            "value": "pending",
            "label": "Pending"
          },
          {
            "value": "active",
            "label": "Active"
          },
          {
            "value": "suspended",
            "label": "Suspended"
          }
        ],
        "constraints": {
          "required": ""
        }
      },
      {
        "id": "static:settingsAddUserForm:button:Add administrator",
        "label": "Add administrator",
        "how": "Save only a trainer-designated disposable account after checking name/email/role/status; never activate a fictional sign-in identity.",
        "selector": "[data-training-control=\"settingsAddUserForm:button:Add administrator\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:settingsUserSearch",
        "label": "Search by name or email",
        "how": "Search for the exact disposable account; combine Role/Status filters deliberately and check pagination.",
        "selector": "#settingsUserSearch",
        "options": [],
        "constraints": {
          "maxlength": "120"
        }
      },
      {
        "id": "static:settingsRoleFilter",
        "label": "Role",
        "how": "Choose the intended standard account role and inspect its permission summary; do not change real learners or activate a fictional identity.",
        "selector": "#settingsRoleFilter",
        "options": [
          {
            "value": "",
            "label": "All roles"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:settingsStatusFilter",
        "label": "Status",
        "how": "Choose/filter Pending, Active, Suspended or Revoked where offered. Status controls account access and is separate from directory/subscriber status.",
        "selector": "#settingsStatusFilter",
        "options": [
          {
            "value": "",
            "label": "All statuses"
          },
          {
            "value": "pending",
            "label": "Pending"
          },
          {
            "value": "active",
            "label": "Active"
          },
          {
            "value": "suspended",
            "label": "Suspended"
          },
          {
            "value": "revoked",
            "label": "Revoked"
          }
        ],
        "constraints": {}
      },
      {
        "id": "static:settingsUserFilters:button:Apply filters",
        "label": "Apply filters",
        "how": "Apply the account search, role and status filters; clear restrictions and inspect paging before adding another account.",
        "selector": "[data-training-control=\"settingsUserFilters:button:Apply filters\"]",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:settingsUsersPrevBtn",
        "label": "Previous",
        "how": "Go to the previous page/result in the current scope; unavailable page controls are disabled.",
        "selector": "#settingsUsersPrevBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:settingsUsersNextBtn",
        "label": "Next",
        "how": "Go to the next page/result within the current scope; this does not create a record.",
        "selector": "#settingsUsersNextBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:settingsRolesDialogCloseBtn",
        "label": "Close",
        "how": "Close this dialog; inspect whether its own Save/Cancel action is required for unsaved changes.",
        "selector": "#settingsRolesDialogCloseBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:settingsConfirmCancelBtn",
        "label": "Cancel",
        "how": "Cancel the unassigned edit or confirmation. Reopen the record to inspect any earlier saved state.",
        "selector": "#settingsConfirmCancelBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:settingsConfirmApplyBtn",
        "label": "Confirm change",
        "how": "Read the exact account and change before confirming. Cancel unassigned role/status changes and preserve a separate active Administrator.",
        "selector": "#settingsConfirmApplyBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "source:admin.js:settingsRoleSelect:select:select:1",
        "label": "Account role",
        "how": "Choose a standard role for the exact disposable account and read the confirmation. Preserve a separate active Administrator; a contact Role field is unrelated.",
        "selector": "[data-training-control=\"admin.js:settingsRoleSelect:select:select:1\"]",
        "options": []
      },
      {
        "id": "source:admin.js:renderSettingsUsers:button:button:1",
        "label": "Account lifecycle action",
        "how": "Inspect Activate, Suspend, Revoke or Reactivate for the current account status. Use only the designated disposable identity and cancel any unassigned action.",
        "selector": "[data-training-control=\"admin.js:renderSettingsUsers:button:button:1\"]",
        "options": []
      }
    ]
  },
  {
    "id": "support",
    "module": "settings",
    "title": "Support fields and diagnostics",
    "where": "Settings & Support",
    "target": "#supportForm [name=\"subject\"]",
    "question": "What belongs in a support request?",
    "options": [
      "Passwords and private member/payment data.",
      "Module, time, steps, expected result and exact error, without secrets."
    ],
    "answer": 1,
    "controls": [
      {
        "id": "static:adminStorageHealthRefreshBtn",
        "label": "Refresh Diagnostics",
        "how": "Reload binding/database health information if your role exposes it; report exact failures without adding production secrets.",
        "selector": "#adminStorageHealthRefreshBtn",
        "options": [],
        "constraints": {}
      },
      {
        "id": "static:supportForm:input:subject:Subject line",
        "label": "Subject line",
        "how": "Enter a descriptive fictional subject and inspect it in the preview; use the exact assigned subject for saved-result checks.",
        "selector": "#supportForm [name=\"subject\"]",
        "options": [],
        "constraints": {
          "required": "",
          "maxlength": "140"
        }
      },
      {
        "id": "static:supportForm:textarea:message:Message",
        "label": "Message",
        "how": "Enter the assigned fictional content, avoiding private member data, secrets and payment details.",
        "selector": "#supportForm [name=\"message\"]",
        "options": [],
        "constraints": {
          "required": "",
          "maxlength": "5000"
        }
      },
      {
        "id": "static:supportForm:input:replyTo:Your email address (optional)",
        "label": "Your email address (optional)",
        "how": "Enter an approved fictional reply address only if a response is needed; never include credentials.",
        "selector": "#supportForm [name=\"replyTo\"]",
        "options": [],
        "constraints": {
          "maxlength": "254"
        }
      },
      {
        "id": "static:supportForm:button:Send Message",
        "label": "Send Message",
        "how": "Review the fictional support report and optional reply address. Preview external email remains blocked.",
        "selector": "[data-training-control=\"supportForm:button:Send Message\"]",
        "options": [],
        "constraints": {}
      }
    ]
  },
  {
    "id": "appearance",
    "module": "settings",
    "title": "Appearance preference",
    "where": "Settings & Support → Appearance",
    "target": "#appearanceSelect",
    "question": "What does Use Device Setting mean?",
    "options": [
      "Follow the device light/dark preference; it does not change the public site theme.",
      "Change the public website for everyone."
    ],
    "answer": 0,
    "controls": [
      {
        "id": "static:appearanceSelect",
        "label": "Appearance setting",
        "how": "Choose Light, Dark or Use Device Setting. This is a local admin reading preference, not public-site branding.",
        "selector": "#appearanceSelect",
        "options": [
          {
            "value": "light",
            "label": "Light"
          },
          {
            "value": "dark",
            "label": "Dark"
          },
          {
            "value": "system",
            "label": "Use Device Setting"
          }
        ],
        "constraints": {}
      }
    ]
  }
];
