# Training wizard validation — 2026-12-11

Changes were developed on `preview` from `cd8650d`. No production merge or deployment was performed.

## Completed checks

| Check | Result |
| --- | --- |
| `npm run test:training` | 20/20 passed: training behavior, authenticated permissions/progress/prerequisites/reset, request cancellation/timeouts, text formatting and delivery fingerprints |
| `npm run test:training:browser` | All 10 scenarios passed in installed Chrome with the real authenticated preview Worker, isolated migrated SQLite/R2 and intercepted local browser requests |
| `npm run build:cf` and `npm run verify:admin-delivery` | Passed; every required training asset is fingerprinted and verified |
| Preview local D1 migrations | All migrations through `0022_training_replay.sql` applied successfully with Wrangler/Miniflare |
| Preview Worker dry-run | Passed with generated preview-only bindings and fictional local UUID/audience; no deployment occurred |
| Full `npm test` | 170 tests: 161 passed, 9 failed; all nine failure names reproduced on original preview code |
| Admin Jest suites | Both suites passed, 6/6 tests |
| Admin static UI suite | 40 tests: 38 passed, 2 failed; same two failures reproduced after building original preview code |
| `git diff --check` | Passed |

Browser coverage includes an actionable initial 503/Retry; real practice preparation; exact message-control highlighting; selected radio and DOM preservation; keyboard activation/focus tooltips; instruction scroll preservation; incorrect-answer feedback; minimize/reopen; a delayed check response after module navigation; a real directory modal; completed-lesson review without changing saved completion; prerequisites and lesson navigation; remembered left/right position without resizing the admin canvas; reset cancellation/confirmation; and no browser curriculum/answer-key import.

Viewport checks used 1440×960 desktop, 820×1180 tablet, 390×844 mobile, 844×390 landscape and a 390×300 short viewport to check keyboard clearance. The instruction area and action row were exercised independently. Reduced-motion was enabled. Local screenshots are generated under ignored `artifacts/training/`.

Reset regression checks cover other participants, real account preservation, unchanged shared finance configuration, renamed/corrected records, voided entries, uploaded objects, shared thumbnails, partial R2 failure/retry, write/reset leases, arbitrary-ID rejection, production rejection and an old in-flight progress check completing after reset.

## Existing repository failures

The original preview snapshot had 12 root-suite failures. This change fixes its three admin-delivery failures; these nine remain:

- RBAC preserves directory access and removes all financial permissions.
- `/api/me` returns stored fields, permissions/capabilities and throttles last login.
- Fresh migrations contain only the lightweight finance workflow tables.
- Giving remains independent and checkout stays opt-in.
- Directory saves/updates/lists contacts without financial donor tables.
- Optional Stripe checkout/webhook work without a finance ledger.
- Live Praise header uses the configured channel live embed.
- Preview/invalid/suppressed newsletter submissions send no confirmation.
- Unauthenticated shell deep links redirect to Access.

The two existing admin UI failures concern ministry publishing-action alignment/print background and contact/profile overlay sizing.

The existing `scripts/test_admin_browser.mjs` also fails while waiting for legacy `#tab-home` to be visible; the current application starts in the mailbox workspace. The new training browser suite runs successfully against that current workspace.

`npm run verify:integrations` could not start its local Worker on Windows: its existing `spawn('npx.cmd', ...)` wrapper throws `EINVAL`. This check is not reported as passed. Local preview migrations, the authenticated training browser harness and Worker dry-run were validated separately.

## Remaining live/device checks and cleanup limits

Live Cloudflare Access sign-in, actual preview D1/R2 configuration, deployed public pages and physical mobile keyboards/notched safe areas were not exercised. The browser test uses the preview hostname but intercepts all requests locally. A short browser viewport is a keyboard-clearance check, not a physical-device keyboard test. No real email, payment or synchronization was attempted.

Legacy records renamed before registry installation cannot be rediscovered safely. Conflicting legacy prefixes require trainer review. Unassigned imports/records and shared configuration are outside reset scope. D1/R2 cleanup is retryable across services rather than one atomic transaction; abandoned write/reset leases expire after ten minutes. Ordinary role permissions still govern access within the shared preview.

## Exact preview deployment commands

Run in the repository, substituting the actual preview settings (the local dry-run values are deliberately fictional):

```powershell
git switch preview
git pull --ff-only origin preview
npm ci
$env:MMMBC_PREVIEW_DATABASE_ID = "<actual mmmbc-preview database UUID>"
$env:MMMBC_PREVIEW_ACCESS_AUD = "<preview Access application AUD>"
npm run deploy:preview
```

The deployment script builds, verifies assets, applies all preview migrations and runs these preview-only operations using its regenerated config:

```powershell
npx wrangler d1 migrations apply mmmbc-preview --remote --config wrangler.preview.generated.json
npx wrangler deploy --config wrangler.preview.generated.json
```

Use the script to regenerate the config before these commands. Do not reuse a fictional local dry-run config or run plain `npm run deploy`, which targets production.
