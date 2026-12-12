# Training field coverage and full-suite validation — 2026-12-11

The field-reference expansion was developed on `preview` from `be69346`. The subsequent suite repair starts from `99eab79` and updates test expectations/fixtures to match the shipped behavior. No production merge or deployment was performed.

## Audit result

The independent HTML/JavaScript inventory maps **415 control declarations/families** to **37 reference topics**: 173 active HTML declarations and 242 JavaScript factory, template, prompt or interaction declarations. It follows the active import graph and executable module panel definitions. Fifty-two hidden/decorative HTML declarations, fifteen dormant/helper source declarations, the disabled Profile Manager and the replaced legacy dashboard have explicit exclusion reasons in [the full field table](admin-control-audit.md).

Repeated record rows, parameterized controls and desktop/mobile mirrors are families, not a count of church records. Every covered declaration has individual guidance, an explicit target or native-prompt entry point, and applicable select choices/HTML constraints. The wizard adds eleven Field reference lessons without changing original lesson IDs or step counts. Administrator now has 43 lessons / 77 steps.

| Role | Total lessons | Steps | New reference lessons |
| --- | --- | --- | --- |
| Administrator | 43 | 77 | 11 |
| Website Manager | 31 | 59 | 9 |
| Finance Entry | 14 | 33 | 4 |
| Finance Officer | 18 | 37 | 4 |
| Support Viewer | 2 | 6 | 1 |

## Completed checks

| Check | Result |
| --- | --- |
| `npm run audit:training` | Passed: 415 declarations / 37 topics; checked-in table matches guidance and reviewed source |
| `npm run test:training` | 26/26 passed: original training regressions, coverage parser/gates, permissions, prerequisites, reset isolation and delivery fingerprints |
| `npm run test:training:browser` | All ten original authenticated wizard scenarios passed |
| `npm run test:training:coverage:browser` | 75 authenticated UI states passed across all five roles; 327/415 declarations observed directly in the DOM |
| Long reference lesson checks | Passed at 390×844, 844×390 and 390×300; field selection survives hints, keyboard focus remains usable, and controls stay within viewport bounds |
| `npm run build:cf` / `npm run verify:admin-delivery` | Passed, including the required control-contract helper loading before renderers and both reference modules |
| Preview Worker dry-run | Passed with preview-only generated bindings and fictional local UUID/audience; no deployment occurred |
| Full `npm test` | 176/176 passed |
| Admin Jest suites | Both suites passed, 6/6 tests |
| Admin static UI suite | 40/40 passed |
| `npm run test:all` | Passed end to end: 176 root tests, six admin server tests and 40 admin UI tests; zero failures/skips |
| `git diff --check` | Passed |

The source tests deliberately inject a new HTML field, altered select choices, changed field constraints, missing guidance, a removed field, an imported module containing a new control, and re-enabled Profile Manager. All fail coverage, including when accepting source hashes. Parser regressions cover conditional/disabled controls, native prompts and interpolated HTML. Role tests verify every allowed module's reference lesson and exact Administrator control-ID coverage. The two new reference modules are included in missing/stale-asset and fingerprint-change tests.

The runtime scanner independently enumerates rendered fields, buttons, links, summaries, tabs and interactive page indicators and matches them to the catalogue. States include Mailbox/compose/rentals; event create/edit/time/print; directory filters, full contact form, subscriber rows, group/list and import/export dialogs; photo visibility/storage/preview; announcement and bulletin create/edit; newsletter sections, recipients, scheduling and all record tabs; reports; every account lifecycle status, role matrix and confirmation; appearance/support/diagnostics; finance details/payment/review/history/filters/list manager/void reason/reports/receipt picker; disabled preview Zeffy controls; responsive mirrors; and every permitted module for all five roles.

The native group prompt workflow was exercised and saved with its actual name/category/description/status prompts. The updated group saved-result check validates those available fields, rather than requiring a nonexistent membership editor. A selected reference field was highlighted in the real support form. The original browser suite retains answer/DOM/focus/scroll, stale-response, retry, review, prerequisite, positioning and reset tests.

The remaining 88 declarations were not directly observed in this browser run. They include native prompt callers, helper/duplicate implementation sites and conditional/error/provider states; the source inventory and individual guidance cover them. This is full reviewed declaration coverage with broad runtime checks, not a claim that every action was executed or every external result was certified. Browser requests and Worker external fetches were blocked/intercepted locally; no production service was contacted.

Browser artifacts are regenerated under ignored `artifacts/training/`: `control-coverage.json` includes observed IDs, unobserved IDs and state counts, and `field-reference-desktop.png` / `field-reference-mobile.png` show the long reference layout.

## Findings reflected in the curriculum

- Appearance, subscriber state/list actions, photo visibility and storage, content-edit fields, split time inputs, conditional finance/account controls, session aids and the keyboard skip link now have explicit coverage.
- Group metadata is editable; this Groups view has no membership editor. The saved exercise and feedback now match that behavior. Email-list membership is handled through subscriber Add to List / Remove from List prompts.
- The announcement edit Show from input is displayed but `startsAt` is not persisted by the current announcement API. Guidance explicitly says not to rely on it for delayed publication. Bulletin windows are separate and supported.
- Manual photo sorting/album selection is displayed without drag/arrow reorder controls in this release. Guidance does not invent those actions.
- Directory import's displayed workflow names do not imply separate mapping/review screens; the current UI uses its file picker and results.
- External delivery/synchronization remain blocked. Printing, downloaded output, public appearance and independent performance require trainer observation. Reference knowledge completion does not assert that every setting was changed.

## Resolved test failures

All nine previously reported root-test failures and both admin-UI failures are resolved. The repair changes six test files and retains the shipped application behavior and safety boundaries.

| Previous failure | Correction and retained coverage |
| --- | --- |
| RBAC expected every financial permission to be removed | Assert the exact restored finance permission set for each of the five roles, separately check giving synchronization, and retain directory/account-access boundaries. |
| `/api/me` expected no finance capability for Administrator | Require finance.view and an exact capability map matching the authenticated user's returned permissions; retain the last-login throttling checks. |
| Three finance migration/directory/Stripe assertions compared SQLite row prototypes | Compare the ordered table-name values, retaining the exact three lightweight finance tables and the ban on retired advanced tables. The Stripe test also requires no manual finance entry to be created. |
| Giving test expected a direct external redirect and supplied a missing-page fixture | Supply the real giving template and verify the rendered Zeffy form, GET/HEAD behavior, no-store headers and unchanged opt-in checkout requirements. |
| Live Praise test required a removed Watch button | Verify the current subscription action (channel URL, accessible label and safe new-tab attributes), while retaining source/generated channel-player and configured CMS-video checks. The button change was intentional in commit cf7e3d4. |
| Preview signup used the production hostname | Use the configured preview origin/canonical hostname, assert that a production-origin preview request is rejected, verify both persisted subscriber records, and retain zero confirmation email calls plus invalid/suppressed-address rejection. |
| Admin deep-link test required a manufactured Access login redirect | Verify 401 AUTH_REQUIRED for unauthenticated protected routes, no Location, no-store and zero private-asset fetches across GET/HEAD. Bare /admin still has its separate /admin/ normalization check. |
| Two admin CSS tests failed on Windows CRLF | Normalize CSS line endings before the existing declaration assertions. The grid, overlay sizing, responsive selectors and print-button checks remain intact. |

Final execution: `npm run build:cf`, `npm run verify:admin-delivery`, `npm run audit:training` and `npm run test:all` all passed. This repair changed tests/documentation, so the earlier browser and Worker dry-run results above remain evidence for the unchanged runtime; they were not rerun for this test-only repair.

## Remaining checks outside the root/admin suites

The separate legacy admin browser smoke test still waits for `#tab-home` although the application starts in Mailbox, and the Windows integration launcher was previously reported to throw `spawn EINVAL`. Neither is part of `npm run test:all`; these separate checks were not repaired or rerun in this change and are not reported as passed. The authenticated training browser suites passed during the field audit.

Live Cloudflare Access, actual preview D1/R2 configuration and deployed public pages were not exercised. Physical mobile keyboards/notched safe areas remain unverified; the short viewport is a clearance check, not a physical-device test. Disabled Profile Manager/legacy surfaces are excluded rather than taught as available features. Reset limitations for legacy pre-registry renames and shared configuration remain unchanged.

## Review and preview deployment

For intentional UI changes, update individual guidance/contracts first, then run:

```powershell
node scripts/audit_training_coverage.mjs --accept-reviewed-source
npm run audit:training
npm run test:training
npm run test:training:browser
npm run test:training:coverage:browser
```

Accepting hashes cannot bypass unknown controls or changed documented choices/constraints. It is a deliberate review step, not a coverage waiver.

The expansion needs no new migration. Existing migrations through 0022 remain required. Deploy only with actual preview settings:

```powershell
git switch preview
git pull --ff-only origin preview
npm ci
$env:MMMBC_PREVIEW_DATABASE_ID = "<actual mmmbc-preview database UUID>"
$env:MMMBC_PREVIEW_ACCESS_AUD = "<preview Access application AUD>"
npm run deploy:preview
```

This regenerates the preview configuration, verifies assets, applies preview migrations and deploys `mmmbc-preview`. Never reuse the fictional local dry-run config or run plain `npm run deploy`, which targets production.
