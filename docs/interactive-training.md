# Interactive preview training

The preview admin offers **Start / Resume Training** in a compact persistent panel. Prepare practice records once, select a lesson, open its normal admin screen, follow the task, and select **Check My Work**. Failed checks provide corrective feedback; hints explain the control. Correct the record and select **Try Again / Check My Work**. Minimize training collapses the wizard to a small Reopen training button without changing the selected lesson, step, feedback, or saved progress. Reopen training restores the panel; users can continue operating the admin while it is minimized. Reload saved progress synchronizes another tab.

## Initial lessons

| Lesson | Required permission | Workbook section | Verification |
| --- | --- | --- | --- |
| Organize a message | submissions.manage | 3 | Saved star, then archive, then restore in sequence |
| Save a reply draft | submissions.manage | 3 | Actor-owned saved draft, expected recipient and text |
| Correct a contact | directory.manage | 6 | Session contact's preferred name |
| Review a rental conflict | submissions.manage | 4 | Assigned conflicting rental is declined |
| Prepare a newsletter draft | newsletter.manage | 7 | Session subject, draft status and practice text |
| Upload a gallery photo | photos.manage | 9 | Session album/caption plus actual R2 object |

The expanded curriculum contains 32 lessons (40 steps) for Administrator, covering all 11 visible navigation modules. Each role receives the subset allowed by its permissions. Existing lesson IDs/progress remain valid.

Additional coverage includes mailbox filters/delivery, rental decisions, calendar navigation/event creation/editing, full directory fields/consent/groups/lists/import/export, newsletter sections/schedules/records, announcements/bulletins/expiry, photo sorting/display/storage, finance entry/edit/void/lists/printing/export/Zeffy, operational reports, disposable account changes, and support/diagnostics.

Assessment has two explicit modes:
- **Saved-state checks** validate practice records and storage. New checks cover events, announcement content, bulletin window plus R2 object, group/list membership, financial entry amounts/direction/corrections/void reasons, and disposable account roles/statuses.
- **Knowledge checks** follow configuration walkthroughs, validate a selected answer server-side, and explain mistakes. They verify understanding, not every screen interaction, an actual downloaded file, an email delivery, or a completed external synchronization. Independent performance still requires trainer observation.

Returning users should select the icon labeled **Prepare additional practice records** once. This idempotently creates their fictional subscriber and disposable pending account without changing existing learner work. Use only the unique email and record names in the task. Never alter real trainee accounts.

Finance corrections require completing the sample income lesson first; voiding requires the correction lesson. Restoring a disposable account requires the change lesson. Complete saved-state checks before cleanup lessons, so deleting a practice record does not prevent verification.

## Deploy

Use branch `preview` with the existing `MMMBC_PREVIEW_DATABASE_ID` and `MMMBC_PREVIEW_ACCESS_AUD` settings, then run `npm run deploy:preview`. The deployment script applies migration `0021_training_sessions.sql` to preview and deploys the generated preview config. That config sets `TRAINING_ENABLED=true`. No production deployment is needed.

The API requires all three: `ENVIRONMENT=preview`, `TRAINING_ENABLED=true`, and hostname `mmmbc-preview.hligon.workers.dev`. Requests still require normal Access authentication and an active administrator identity. The existing preview guards continue blocking payments, outbound email and scheduled jobs. Confirm the generated DB/SITE_DB bindings and R2 bucket are mmmbc-preview before deploying; hostname checks alone cannot inspect a binding's physical database identity.

## Practice records

Preparation creates a random session per authenticated email. IDs and names carry a unique training prefix. It seeds a fictional inquiry, a visitor, and two overlapping rentals in a session-specific practice room, including an approved baseline booking. Newsletter drafts and photo objects are created by the learner through the real UI. No production data is copied and no real account roles/statuses are changed.

Preparation is idempotent: re-running repairs missing seed records without overwriting learner changes. Progress is saved per email in D1. Checks do not accept a client-selected record ID or client-provided pass flag. Optimistic concurrency rejects stale step submissions rather than losing progress across tabs.

These are separate practice copies in a shared sandbox, not an authorization boundary between learners: users can still view/edit records permitted by their ordinary role. Names identify whose records to leave alone. Do not use confidential data.

## Limits and cleanup

- Pause/resume is supported. Automated destructive reset/cleanup is deliberately not part of this release; **Try Again** rechecks corrected work and does not erase records.
- Keep completed practice records until the trainer has reviewed them. A facilitator may restore designated fictional records through normal controls; do not reset the entire shared database.
- New preparation does not preload images or create real identities. Supply an approved synthetic image for the photo exercise.
- The newsletter exercise verifies a stored draft; it does not simulate or certify real delivery.
- Technical API/storage failures show a separate error and never count as learner mistakes or successful completion.
- If the panel is absent, verify training migration/deployment, hostname, flag, and signed-in account. The feature remains hidden when the capability request is unavailable; inspect the API response to troubleshoot.

## Validation

`node --test src/training.test.mjs` checks full-migration SQLite fixture compatibility, per-learner state, role filtering, authentication rejection, failed/successful checks, stale-step handling, and actual-object validation. Build/admin delivery and Worker dry-run remain required.

UI smoke test: `node scripts/test_training_browser.mjs` requires an installed Playwright Chromium; optionally set `BROWSER_EXECUTABLE_PATH` to a working local Chromium. It uses synthetic API responses to check panel progression, feedback, pause/resume, reload, and mobile bounds. It is not a substitute for live preview verification. Browser execution was blocked in the implementation environment because no working Chromium was available and the download was denied.

The panel follows workspace navigation immediately, including while minimized. Opening on Facility Rentals selects its rental lesson. A rental lesson stays active during its related Calendar visit. The dropdown lists only lessons for the active page. Module pages without a starter lesson show an explanation; navigate to another module to see its lessons. Minimize is an accessible icon-only control at the top right.

The wizard is mounted directly on the document body with a high stacking order. Opening it no longer reserves space in or changes the width of the admin canvas.
