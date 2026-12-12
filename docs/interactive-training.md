# Interactive preview training

The wizard is available only at `https://mmmbc-preview.hligon.workers.dev/admin` with the preview feature flag and normal authenticated, active-account access. Roles determine available lessons. Existing session names, lesson IDs and saved completion are preserved. New sessions use a full UUID in their fictional record names to avoid prefix collisions.

## Using the wizard

Open **Start / Resume Training**, prepare your personal fictional records, and choose a lesson for the current page. The lesson follows workspace navigation, including while minimized; a rental lesson remains selected during its related Calendar visit. The lesson dropdown remains restricted to the active module.

**How to do it** presents one instruction at a time with Previous/Next controls. Expand **Complete directions** to find the full assigned task, exact example values and numbered directions. Control names are bold, quoted examples use a distinct style, and punctuation is retained. Hints appear above **What you should see**. Knowledge checks use stacked radio choices.

The header, lesson selector and action row remain mounted while instructions scroll independently. Hints, incorrect checks, feedback and saved-progress refreshes preserve answers and the current instruction area. Advancing or changing a lesson moves focus to its heading; minimize/reopen restores wizard focus. A minimized wizard retains its current lesson and answers. Reloading the page reloads saved completion; unsubmitted answers are local to the mounted wizard.

Use the left/right arrow control to move the floating panel. The preference is stored on the device. Opening training does not resize the admin canvas. Move or minimize it when it covers an admin control. The layout accounts for safe areas and the visible viewport, and respects reduced motion. Header and action controls remain reachable on short screens; the action row can scroll vertically when needed.

Every icon has an accessible name and descriptive tooltip on hover and keyboard focus. Expand **Action legend** for icon explanations on touch devices. The workbook icon stays inline with the action buttons. Icons are local SVGs and work without an external icon font.

**Open practice screen** navigates to the assigned module/record and highlights an explicitly identified visible control. No heading fallback is used. If a field is behind a tab, disclosure or dialog, the wizard explains how to reach it. Open that control yourself; training does not submit forms or make exercise decisions for you. Normal modal dialogs retain their own focus handling.

## Lessons and assessment

The curriculum covers all visible modules with a permission-filtered subset for each role: mailbox, rentals, calendar, directory, newsletter, announcements/bulletins, photos, finance, reports, access management and support.

| Assessment | What completion establishes | What still requires trainer observation |
| --- | --- | --- |
| Saved-result verification | The designated stored fields and, where applicable, the actual R2 object meet the check | Reopening a record, visual appearance, independent performance |
| Knowledge check | The selected answer is correct | Following every walkthrough action, printing, downloads, email delivery or external synchronization |
| Trainer observation | The trainer directly observes the requested behavior | The wizard does not automatically record an observation as verified behavior |

Completed lessons offer **Review lesson**, Previous/Next review instructions and Exit review. Reviewing never changes saved completion or re-submits checks.

Dependent exercises show incomplete prerequisite lessons and offer navigation before the exercise begins. The server also rejects checks without the prerequisites, including prerequisites unavailable to the current role. Finance correction requires sample income; voiding requires correction. Account restoration requires the disposable-account change. Contact details/group/list exercises require contact correction; event cleanup requires event creation, and content cleanup requires both publication exercises.

Saved checks include actor-owned reply drafts, contact preferred name, mailbox state, rental decision/baseline status, newsletter draft content, gallery metadata/storage, event dates/times, announcement expiry, bulletin timing/storage, memberships, finance amounts/status/reasons and disposable account role/status.

- Event creation requires exactly one assigned event, a valid future date in the church's America/Chicago calendar, and time 10:00.
- Announcements require exactly one assigned title, practice message and seven-day expiration; Never expires must remain unchecked.
- Bulletins require exactly one assigned title, an actual stored file and a display window containing the current instant. Public-page appearance is explicitly reserved for trainer observation.
- Financial entries must have exactly one assigned From / To value with the required direction, amount and status. Inspect existing records before retrying an uncertain save.

## Request behavior and recovery

Reads have a 15-second timeout and are cancelled on navigation. Each response belongs to the requesting lesson/view generation; an earlier lesson's feedback cannot appear on a later lesson. If navigation interrupts initial loading, the current view reloads training.

Mutations are not cancelled by navigation. A lost response or timeout never implies rollback. The wizard reloads saved progress, explains that the result may be uncertain, and asks the learner to inspect records before retrying. It never automatically replays a mutation. Preparation uses deterministic session IDs with INSERT OR IGNORE to repair missing fixtures without duplicating them or overwriting learner edits.

Technical failures are separate from corrective learner feedback. An unavailable store shows **Training unavailable** with **Retry training**. Existing saved completion is retained. If the training module itself cannot load, the workspace shows a reload-to-retry notice without delaying admin startup.

## Participant replay/reset

**Replay / reset my practice** asks for confirmation. Close your practice dialogs/editors and wait for pending saves first. Reset clears that authenticated participant's progress and designated fictional records, reconstructs the original fixtures and returns the disposable account to its non-active baseline. It does not remove a real learner account, other participants' records or shared finance/category/display configuration.

Migration `0022_training_replay.sql` adds a server-maintained record/file registry, progress revisions and short-lived mutation/reset leases. The registry is captured before and after authenticated preview mutations and during training reads/checks. It records only exact assigned exercise names or previously registered IDs, so later corrections, renames and voids stay in scope. A reset body can contain only the current session confirmation; arbitrary record IDs cannot expand scope. Already registered records cannot be reassigned between sessions.

Reset removes registered events, announcements, bulletins, newsletter drafts, groups, lists, finance entries (including void state) and uploaded gallery rows. It removes associated fixture metadata and memberships, restores deterministic inquiry/rental/contact/subscriber fixtures, and resets the designated disposable identity only when its fixed ID/email still match. Audit history is preserved. R2 objects are removed only after cleanup and only if no gallery, bulletin or profile still references them.

Cleanup across D1 and R2 is recoverable, not one cross-service transaction. On failure, progress/registry recovery information remains, editing is blocked for that participant, and reset can be retried. In-flight writes or a concurrent reset prevent reset from starting. Leases expire after ten minutes if a Worker terminates before releasing them; reload and retry after that interval. A progress revision prevents an old check response from advancing a newly reset session.

Limits: a legacy practice record renamed before this registry was installed cannot be rediscovered safely and needs trainer review. A detected legacy prefix collision also needs trainer review. Records created with unassigned names, unrelated imports and shared configuration are outside automated cleanup. Learners retain their ordinary role permissions in this shared preview; practice naming/reset scope is not a general isolation boundary. Use fictional data only.

## Delivery and deployment

The workspace lazily imports the wizard after admin navigation. The browser imports small navigation, request and text helpers; it fetches role-specific content from the API and does not import the curriculum/answer-key modules. Training CSS is one component file loaded with the wizard. All training modules, CSS and browser dependencies are included in the admin delivery manifest. Training asset/content changes alter its fingerprint. Verification fails on missing or stale assets; build diagnostics report the mailbox-workspace fingerprint.

Deploy only from branch `preview`, using the actual preview D1 UUID and preview Access audience:

```powershell
$env:MMMBC_PREVIEW_DATABASE_ID = "<actual mmmbc-preview database UUID>"
$env:MMMBC_PREVIEW_ACCESS_AUD = "<preview Access application AUD>"
npm run deploy:preview
```

This script builds, verifies admin delivery, applies all migrations including 0021 and 0022 to `mmmbc-preview`, then deploys Worker `mmmbc-preview` with the generated preview configuration. DB, SITE_DB and R2 remain preview resources. Real email, payments, external synchronization and scheduled processing remain blocked. Do not use plain `npm run deploy` for training.

## Validation

```powershell
npm run test:training
npm run test:training:browser
npm test
npm run test:admin
npm run verify:admin-delivery
npx wrangler deploy --dry-run --config wrangler.preview.generated.json
```

The browser test uses installed Chrome by default; set `BROWSER_EXECUTABLE_PATH` for another Chromium executable. It runs the actual authenticated preview Worker against migrated, isolated SQLite/R2 fixtures and intercepts every browser request locally, including the preview hostname. It never contacts the live preview site. Tests cover retry, selected answers/focus/scroll, delayed responses, navigation, review, prerequisites, positioning persistence, a real contact dialog, reset confirmation, reduced motion and desktop/tablet/mobile/landscape/short viewport bounds. Screenshots are written to ignored `artifacts/training/`.

See [training validation results](training-validation.md) for the verification results and outstanding live/device checks for this change.
