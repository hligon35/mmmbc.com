const fs = require('fs');
const path = require('path');
const { describe, test } = require('node:test');
const assert = require('node:assert/strict');

function expect(actual) {
  return {
    toContain(expected) {
      assert.ok(String(actual).includes(expected), `${String(actual)} does not contain ${expected}`);
    },
    toMatch(pattern) {
      assert.match(String(actual), pattern);
    },
    not: {
      toContain(expected) {
        assert.ok(!String(actual).includes(expected), `${String(actual)} unexpectedly contains ${expected}`);
      },
      toMatch(pattern) {
        assert.doesNotMatch(String(actual), pattern);
      },
      toBeNull() {
        assert.notStrictEqual(actual, null);
      }
    }
  };
}

// Git may check CSS out with CRLF on Windows. Keep the declaration checks
// identical across platforms without changing the delivered styles.
const readCss=(...segments)=>fs.readFileSync(path.join(__dirname,...segments),'utf8').replace(/\r\n?/g,'\n');
const staticCss = readCss('..','static-style.css');

describe('Admin layout delivery', () => {
  const indexHtml = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');

  test('ships the refined layout directly instead of relying on Worker HTML injection', () => {
    expect(indexHtml).toContain('id="mmmbc-admin-structure-js"');
    expect(indexHtml).toContain('/admin/admin-structure-overrides.js?v=20261005a');
    expect(indexHtml).toContain('/admin/admin.js?v=20261005a');
  });
});

describe('Admin shell selection', () => {
  const indexHtml = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');

  test('uses the mailbox workspace as the primary shell while retaining legacy module panels', () => {
    expect(indexHtml).toContain('window.MMWorkspaceEnabled = true');
    expect(indexHtml).toContain('/admin/workspace/shell.mjs');
    expect(indexHtml).toContain('/admin/workspace/workspace.css');
    expect(indexHtml).toContain('id="tabBtn-content"');
    expect(indexHtml).toContain('id="tabBtn-events"');
    expect(indexHtml).toContain('id="tabBtn-submissions"');
  });
});

describe('Admin accessibility redesign guards', () => {
  const indexHtml = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  const cloudflareIndexHtml = fs.readFileSync(path.join(__dirname, '..', 'cf_site', 'admin', 'index.html'), 'utf8');
  const adminJs = fs.readFileSync(path.join(__dirname, 'public', 'admin.js'), 'utf8');
  const adminCss = readCss('public','admin-style.css');
  const overrideJs = fs.readFileSync(path.join(__dirname, 'public', 'admin-structure-overrides.js'), 'utf8');
  const workerJs = fs.readFileSync(path.join(__dirname, '..', 'src', 'worker.js'), 'utf8');
  const adminAuthJs = fs.readFileSync(path.join(__dirname, '..', 'src', 'admin-auth.js'), 'utf8');
  const workerAuthWrapperJs = fs.readFileSync(path.join(__dirname, '..', 'src', 'worker-auth-wrapper.js'), 'utf8');
  const workerAdminWrapperJs = fs.readFileSync(path.join(__dirname, '..', 'src', 'worker-admin-api-wrapper.js'), 'utf8');

  test('Home is the default section after authentication', () => {
    expect(indexHtml).toContain('id="tabBtn-home"');
    expect(indexHtml).toContain('aria-controls="tab-home"');
    expect(adminJs).toContain("home: { section: 'tab-home' }");
    expect(adminJs).toContain("|| 'home'");
  });

  test('Admin HTML contains no unresolved merge-conflict markers', () => {
    expect(indexHtml).not.toMatch(/^(<<<<<<<|=======|>>>>>>>)/m);
    expect(cloudflareIndexHtml).not.toMatch(/^(<<<<<<<|=======|>>>>>>>)/m);
    expect(indexHtml).toContain('/admin/admin-ministry-profiles.js');
    expect(cloudflareIndexHtml).toContain('/admin/admin-ministry-profiles.js');
  });

  test('Home task cards map to expected sections', () => {
    expect(indexHtml).toContain('id="tabBtn-content"');
    expect(indexHtml).toContain('id="tabBtn-events"');
    expect(indexHtml).toContain('id="tabBtn-newsletter"');
    expect(indexHtml).toContain('id="tabBtn-photos"');
    expect(adminJs).toContain("closest('.tab--nav,[data-section-target]')");
  });

  test('Sidebar labels and groups render with plain-language naming', () => {
    expect(indexHtml).toContain('Website Updates');
    expect(indexHtml).toContain('Communication');
    expect(indexHtml).toContain('Administration');
    expect(indexHtml).not.toContain('Edit Website Pages');
    expect(indexHtml).toContain('Help &amp; Support');
  });

  test('Drawer toggle states are present', () => {
    expect(indexHtml).toContain('Open Menu');
    expect(adminJs).toContain("const label = isOpen ? 'Close menu' : 'Open menu';");
  });

  test('Signed-in status stacks label above username', () => {
    expect(indexHtml).toContain('id="authStatus"');
    expect(adminJs).toContain("label.className = 'headerSignedIn__label';");
    expect(adminJs).toContain("name.className = 'headerSignedIn__name';");
    expect(adminCss).toContain('#adminHeader .headerSignedIn__label{');
    expect(adminCss).toContain('#adminHeader .headerSignedIn__name{');
  });

  test('Advanced Photo Tools are collapsed by default', () => {
    expect(indexHtml).toContain('id="advancedPhotoTools"');
    expect(indexHtml).toContain('Advanced Photo Tools');
    expect(indexHtml).toContain('Most administrators will not need to use them.');
    expect(indexHtml).not.toContain('id="advancedPhotoTools" open');
  });

  test('Opening advanced photo tools uses lazy loading and keeps photo APIs intact', () => {
    expect(adminJs).toContain("$('advancedPhotoTools').addEventListener('toggle'"
    );
    expect(adminJs).toContain('loadR2Tree(r2Prefix).catch((e) => setR2Status(e.message));');
    expect(adminJs).toContain("await api(`/api/gallery/r2tree?prefix=${encodeURIComponent(r2Prefix)}&limit=1000`, { method: 'GET' });");
  });

  test('Photo image-name toggle keeps one aligned label row in source and override styles', () => {
    expect(indexHtml).toContain('id="photoShowImageNames"');
    expect(indexHtml).toContain('class="photoSettingToggle__label"');
    expect(adminCss).toContain('.photoSettingToggle__label{');
    expect(adminCss).toContain('#tab-photos #photoToolbar > .photoSettingToggle .photoSettingToggle__label');
    expect(overrideJs).not.toContain('contentEventsSplit__eventHeader');
  });

  test('Bulk controls appear with dynamic labels and count-aware delete copy', () => {
    expect(indexHtml).toContain('id="photoBulkBar"');
    expect(adminJs).toContain("const label = n === 1 ? 'Edit 1 selected photo' : `Edit ${n} selected photos`;");
    expect(adminJs).toContain("setActionIconButton(editBtn, 'edit', label);");
    expect(adminJs).toContain("const label = n === 1 ? 'Delete 1 selected photo' : `Delete ${n} selected photos`;");
    expect(adminJs).toContain("setActionIconButton(deleteBtn, 'delete', label);");
    expect(adminJs).toContain('This will remove the selected images from the photo gallery and public website after refresh.');
  });

  test('Newsletter recipient count and workflow summaries are present', () => {
    expect(indexHtml).toContain('Step 1: Choose Recipients');
    expect(indexHtml).toContain('Step 2: Write Newsletter');
    expect(indexHtml).toContain('Step 3: Review and Send');
    expect(indexHtml).toContain('id="newsletterRecipientSummary"');
    expect(adminJs).toContain('This newsletter will be sent to ${recipients}');
  });

  test('Website Messages type filters show count badges and drive filtering', () => {
    expect(indexHtml).toContain('class="formRow submissionsControls"');
    expect(indexHtml).toContain('data-submission-type-filter="all"');
    expect(indexHtml).toContain('data-submission-type-filter="contact"');
    expect(indexHtml).toContain('data-submission-type-filter="facility_rental"');
    expect(indexHtml).toContain('id="submissionsTypeCountAll"');
    expect(indexHtml).toContain('id="submissionsTypeCountContact"');
    expect(indexHtml).toContain('id="submissionsTypeCountFacility"');
    expect(adminCss).toContain('#tab-submissions .submissionsTypeFilters{');
    expect(adminCss).toContain('background:var(--danger);');
    expect(adminJs).toContain('let submissionsTypeFilter = \'all\';');
    expect(adminJs).toContain('function updateSubmissionTypeFilters(counts)');
    expect(adminJs).toContain("type: submissionsTypeFilter");
  });

  test('Newsletter actions retain send/test/draft/schedule behavior', () => {
    expect(adminJs).toContain("await api('/api/newsletter/send'");
    expect(adminJs).toContain("await api('/api/newsletter/test'");
    expect(adminJs).toContain("await mutateNewsletterRecord('save_draft', payload);");
    expect(adminJs).toContain("await mutateNewsletterRecord('schedule', payload);");
  });

  test('Newsletter compose fields use responsive grouped rows without changing existing ids', () => {
    expect(indexHtml).toContain('newsletterComposeGrid newsletterComposeGrid--lead');
    expect(indexHtml).toContain('newsletterComposeGrid newsletterComposeGrid--schedule');
    expect(indexHtml).toContain('id="newsletterSubject"');
    expect(indexHtml).toContain('id="newsletterWeekOfDate"');
    expect(indexHtml).toContain('id="newsletterScheduleTimezone"');
    expect(adminCss).toContain('.newsletterComposeGrid--schedule{');
    expect(adminCss).toContain('#tab-newsletter .newsletterComposeGrid--schedule');
  });

  test('Unsaved-change warnings trigger only when dirty state exists', () => {
    expect(adminJs).toContain('const UNSAVED_WARNING_TEXT =');
    expect(adminJs).toContain('function hasUnsavedChanges()');
    expect(adminJs).toContain('window.addEventListener(\'beforeunload\'');
  });

  test('Appearance controls support light dark and device options', () => {
    expect(indexHtml).toContain('id="appearanceSelect"');
    expect(indexHtml).toContain('id="headerThemeToggle"');
    expect(indexHtml).toContain('data-appearance-mode="light"');
    expect(indexHtml).toContain('data-appearance-mode="system"');
    expect(indexHtml).toContain('data-appearance-mode="dark"');
    expect(indexHtml).toContain('option value="light"');
    expect(indexHtml).toContain('option value="dark"');
    expect(indexHtml).toContain('option value="system"');
    expect(adminJs).toContain('applyAppearancePreference');
    expect(adminJs).toContain('function syncAppearanceControls(selected)');
    expect(adminJs).toContain("document.querySelectorAll('[data-appearance-mode]')");
    expect(adminJs).toContain('document.documentElement.style.colorScheme');
    expect(adminCss).toContain('#adminHeader .headerThemeToggle{');
    expect(adminCss).toContain('html body #adminHeader .headerThemeToggle{');
    expect(adminCss).toContain('html body #adminHeader .adminHeader__tabs #adminSideNav .sideNav__groupLabel');
    expect(adminCss).toContain('body.theme-light,');
    expect(adminCss).toContain('body.theme-system.theme-effective-light');
    expect(adminCss).toContain('body.theme-dark .input:not([type="time"])');
    expect(adminCss).toContain('body.theme-light .select,');
    expect(adminCss).toContain('background-repeat:no-repeat;');
    expect(adminCss).toContain('body.theme-dark .settingsMatrix td[data-access="manage"]');
    expect(adminCss).toContain('body.theme-dark .newsletterTemplate,');
  });

  test('Keyboard accessibility handlers remain for tabs and popovers', () => {
    expect(adminJs).toContain("$('newsletterTestRecipientsInput').addEventListener('keydown'");
  });

  test('Unsaved-state tracking includes file selections and upload progress', () => {
    expect(adminJs).toContain('const unsavedFileSelections = new Set();');
    expect(adminJs).toContain('const formUploadsInProgress = new Set();');
    expect(adminJs).toContain('function fileSignature(file)');
    expect(adminJs).toContain("markFormUploadState(form, true);");
    expect(adminJs).toContain('You selected file changes that have not been uploaded yet.');
  });

  test('Cloudflare Access authentication and CSRF behavior remains wired', () => {
    expect(adminJs).toContain("await fetch('/api/csrf'");
    expect(adminJs).toContain("await api('/api/me', { method: 'GET' })");
    expect(adminJs).toContain("window.location.assign('/cdn-cgi/access/logout');");
    expect(adminJs).toContain('Cloudflare Access did not provide an administrator session.');
    expect(adminJs).not.toContain("window.location.assign('/admin/');");
    expect(adminJs).not.toContain('/cdn-cgi/access/login?returnTo=');
    expect(indexHtml).not.toContain('id="authShell"');
    expect(indexHtml).not.toContain('id="accessPanel"');
  });

  test('Legacy authentication and header invite UI are absent', () => {
    expect(indexHtml).not.toContain('accounts.google.com');
    expect(indexHtml).not.toContain('id="loginForm"');
    expect(indexHtml).not.toContain('id="recoverForm"');
    expect(indexHtml).not.toContain('id="inviteForm"');
    expect(indexHtml).not.toContain('id="inviteAdminBtn"');
    expect(indexHtml).not.toContain('id="inviteAdminDialog"');
    expect(adminJs).not.toContain("api('/api/auth/google'");
    expect(adminJs).not.toContain("api('/api/auth/login'");
    expect(adminJs).not.toContain("api('/api/auth/recover'");
    expect(adminJs).not.toContain("api('/api/users/invite'");
  });

  test('Developer diagnostics are gated by explicit capability checks across local and worker paths', () => {
    expect(adminJs).toContain('capabilities?.diagnostics?.view === true');
    expect(adminJs).toContain("await api('/api/admin/storage-health', { method: 'GET' });");
    expect(adminAuthJs).toContain('DEVELOPER_EMAILS');
    expect(workerAuthWrapperJs).toContain('handleMeRequest');
    expect(workerAdminWrapperJs).toContain('Developer diagnostics access is required for this action.');
    expect(workerJs).toContain('hasDeveloperDiagnosticsAccess');
  });

  test('Announcements and events combine without injecting a duplicate events heading block', () => {
    expect(overrideJs).not.toContain('sectionHeader--compact contentEventsSplit__eventHeader');
    expect(overrideJs).toContain("eventDescription.textContent = 'Add, edit, and delete service times, meetings, and church programs.';");
  });
});

describe('Users and roles settings', () => {
  const indexHtml = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  const adminJs = fs.readFileSync(path.join(__dirname, 'public', 'admin.js'), 'utf8');
  const adminCss = readCss('public','admin-style.css');

  test('Settings navigation and administrator list expose the required structure', () => {
    expect(indexHtml).toContain('id="tabBtn-settings"');
    expect(indexHtml).toContain('aria-controls="tab-settings"');
    expect(indexHtml).toContain('id="settingsAddUserForm"');
    expect(indexHtml).toContain('id="settingsUserSearch"');
    expect(indexHtml).toContain('id="settingsRoleFilter"');
    expect(indexHtml).toContain('id="settingsStatusFilter"');
    expect(indexHtml).toMatch(/<th>Name<\/th><th>Email<\/th><th>Role<\/th><th>Status<\/th><th>Last login<\/th><th>Date added<\/th><th>Actions<\/th>/);
    expect(indexHtml).toContain('id="settingsConfirmDialog"');
    expect(indexHtml).toContain('id="settingsAuditBody"');
  });

  test('Settings uses all canonical user, role, audit, and lifecycle endpoints', () => {
    expect(adminJs).toContain("api('/api/admin/settings/roles'");
    expect(adminJs).toContain("api('/api/admin/settings/users'");
    expect(adminJs).toContain("api('/api/admin/settings/users/audit?page=1&pageSize=10'");
    expect(adminJs).toContain("method: 'PATCH'");
    expect(adminJs).toContain("pending: ['activate']");
    expect(adminJs).toContain("active: ['suspend', 'revoke']");
    expect(adminJs).toContain("suspended: ['reactivate', 'revoke']");
  });

  test('Retired livestream, theme, and export handlers are not shipped', () => {
    expect(adminJs).not.toContain('/api/livestream');
    expect(adminJs).not.toContain('/api/export');
    expect(adminJs).not.toContain('Exported to website files');
  });

  test('Main sections and Settings are hidden from users without matching permissions', () => {
    expect(adminJs).toContain("'tab-content': 'announcements.view'");
    expect(adminJs).toContain("'tab-events': 'events.view'");
    expect(adminJs).toContain("'tab-photos': 'photos.view'");
    expect(adminJs).toContain("'tab-newsletter': 'newsletter.view'");
    expect(adminJs).toContain("'tab-directory': 'directory.view'");
    expect(adminJs).toContain("'tab-support': 'support.send'");
    expect(adminJs).toContain("'tab-settings': USERS_MANAGE_PERMISSION");
    expect(adminJs).toContain('element.hidden = !allowed;');
    expect(adminJs).toContain('if (requiredPermission && !currentPermissions.has(requiredPermission))');
  });

  test('User and audit records are rendered with DOM nodes and textContent', () => {
    const userRenderer = adminJs.slice(adminJs.indexOf('function renderSettingsUsers'), adminJs.indexOf('function renderSettingsAudit'));
    const auditRenderer = adminJs.slice(adminJs.indexOf('function renderSettingsAudit'), adminJs.indexOf('async function loadSettingsRoles'));
    expect(userRenderer).toContain("document.createElement('tr')");
    expect(userRenderer).toContain('body.replaceChildren(...rows);');
    expect(userRenderer).not.toContain('innerHTML');
    expect(auditRenderer).toContain("document.createElement('tr')");
    expect(auditRenderer).toContain('body.replaceChildren(...rows);');
    expect(auditRenderer).not.toContain('innerHTML');
  });

  test('Role summary and permission matrix distinguish all access levels', () => {
    expect(adminJs).toContain("return 'Manage'");
    expect(adminJs).toContain("return 'View'");
    expect(adminJs).toContain("return 'No access'");
    expect(adminJs).toContain('role.description');
    expect(adminCss).toContain('.settingsMatrix td[data-access="manage"]');
    expect(adminCss).toContain('.settingsRolesDialog__inner{');
  });
});

describe('Event printing and responsive layout', () => {
  const indexHtml = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  const adminJs = fs.readFileSync(path.join(__dirname, 'public', 'admin.js'), 'utf8');
  const adminCss = readCss('public','admin-style.css');
  const serverJs = fs.readFileSync(path.join(__dirname, 'server.js'), 'utf8');

  test('Event printing moved out of Finances and into the Events tab', () => {
    expect(indexHtml).toContain('id="eventsPrintMenu"');
    expect(indexHtml).toContain('id="printEventsAllBtn"');
    expect(indexHtml).toContain('id="printEventsGroupBtn"');
    expect(indexHtml).toContain('id="printEventId"');

    expect(indexHtml).not.toContain('id="tab-finances"');

    const eventsSectionMatch = indexHtml.match(/<section class="tabPanel"[^>]*id="tab-events"[\s\S]*?<\/section>/);
    expect(eventsSectionMatch).not.toBeNull();
    expect(eventsSectionMatch[0]).toContain('printEventsAllBtn');
  });

  test('refreshEventsPrintOptions repopulates both event print selectors', () => {
    expect(adminJs).toContain('function refreshEventsPrintOptions() {');
    expect(adminJs).toContain("const groupSel = $('printEventsGroupTitle');");
    expect(adminJs).toContain("const eventSel = $('printEventId');");
    expect(adminJs).toContain('groupSel.replaceChildren();');
    expect(adminJs).toContain('eventSel.replaceChildren();');
  });

  test('Responsive layout guards cover tablet and phone overflow points', () => {
    expect(staticCss).toContain('Final responsive layout pass');
    expect(staticCss).toContain('body:not(.admin-page) .nav-links a {');
    expect(staticCss).toContain('width: min(360px, calc(100vw - 24px));');
    expect(staticCss).toContain('white-space: normal;');
    expect(adminCss).toContain('Final responsive layout pass');
    expect(adminCss).toContain('@media (min-width: 901px) and (max-width: 1100px)');
    expect(adminCss).toContain('#tab-photos .iconGroup__row {');
    expect(adminCss).toContain('overflow-x: auto;');
  });
});

describe('Profile page editor', () => {
  const indexHtml = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  const adminJs = fs.readFileSync(path.join(__dirname, 'public', 'admin-ministry-profiles.js'), 'utf8');
  const sharedAdminJs = fs.readFileSync(path.join(__dirname, 'public', 'admin.js'), 'utf8');
  const directoryJs = fs.readFileSync(path.join(__dirname, 'public', 'admin-directory.js'), 'utf8');
  const adminCss = readCss('public','admin-style.css');

  test('page chips cover all leadership and staff profile pages', () => {
    expect(indexHtml).toContain('id="ministriesProfilePageChips"');
    expect(adminJs).toContain("label: 'Leadership & Staff'");
    expect(adminJs).toContain("label: 'Associate Ministers'");
    expect(adminJs).toContain("label: 'Deacons'");
    expect(adminJs).toContain("label: 'Deaconesses'");
    expect(adminJs).toContain("label: 'Official Team & Trustees'");
    expect(adminJs).toContain("/api/admin/site-pages/${page}/media");
    expect(adminCss).toContain('.ministryProfilePageChip');
  });

  test('editor loads and saves each page independently', () => {
    expect(adminJs).toContain('Promise.all(PROFILE_PAGES.map');
    expect(adminJs).toContain('/draft');
    expect(adminJs).toContain('/publish');
    expect(adminJs).toContain('/restore-previous');
    expect(indexHtml).toContain('id="ministryProfileGroup"');
  });

  test('profile controls use Material Icons and the requested form layout', () => {
    expect(indexHtml).toContain('https://fonts.googleapis.com/icon?family=Material+Icons+Round');
    expect(indexHtml).toContain('id="ministriesRefreshBtn"');
    expect(indexHtml).toContain('title="Refresh ministry profiles"');
    expect(indexHtml).toContain('title="Add ministry profile"');
    expect(indexHtml).toContain('>person_add</span>');
    expect(indexHtml).toContain('id="ministriesProfilePageChips"');
    expect(indexHtml).toContain('class="ministryPageForm__divider"');
    assert.ok(indexHtml.indexOf('id="ministriesProfilePageChips"') < indexHtml.indexOf('class="ministryPageForm__divider"'));
    assert.ok(indexHtml.indexOf('class="ministryPageForm__divider"') < indexHtml.indexOf('id="ministriesPageTitle"'));
    expect(adminJs).toContain("icon.className = 'material-icons-round';");
    expect(adminJs).not.toContain('actionIconBtn__svg');
    expect(sharedAdminJs).toContain("return `<span class=\"material-icons-round\"");
    expect(directoryJs).toContain('material-icons-round');
    expect(directoryJs).not.toContain('actionIconBtn__svg');
    expect(adminCss).toContain('.material-icons-round{');
    expect(adminCss).toContain('.actionIconBtn .material-icons-round');
    expect(sharedAdminJs).toContain("el.setAttribute('title', safeLabel);");
    expect(directoryJs).toContain("title=\"${safeLabel}\"");
    expect(adminJs).toContain("iconNames = { edit: 'edit', up: 'arrow_upward', down: 'arrow_downward', delete: 'delete' }");
  });

  test('ministry publishing actions align with the label editor and print action has a visible background', () => {
    assert.ok(indexHtml.indexOf('id="ministriesPageTitle"') < indexHtml.indexOf('id="ministriesSaveDraftBtn"'));
    expect(indexHtml).toContain('aria-label="Ministry profile publishing actions"');
    expect(adminCss).toContain('.ministryPageForm__fields{\n  grid-template-columns:minmax(220px,.75fr) minmax(320px,1.25fr) auto;');
    expect(adminCss).toContain('.eventsPrintMenu--inline > summary.actionIconBtn{');
    expect(adminCss).toContain('background:var(--accent);');
  });
});


describe('Admin boot resilience', () => {
  const adminJs = fs.readFileSync(path.join(__dirname, 'public', 'admin.js'), 'utf8');

  test('does not require the removed loginError element during startup failures', () => {
    expect(adminJs).not.toContain("$('loginError').textContent = err.message");
    expect(adminJs).toContain("console.error('Admin initialization failed'");
  });

  test('keeps the dashboard available when a module API fails', () => {
    expect(adminJs).toContain("console.error('Admin section failed to load', sectionId, error)");
    expect(adminJs).not.toContain("if (r.status === 'rejected') throw r.reason");
  });
});


describe('Contact and profile editor overlay sizing', () => {
  const adminCss = readCss('public','admin-style.css');

  test('widens contact and profile editor overlays without breaking mobile layouts', () => {
    expect(adminCss).toContain('#directoryContactDialog{');
    expect(adminCss).toContain('width:min(1180px,calc(100vw - 32px));');
    expect(adminCss).toContain('#directoryContactDialog #directoryContactForm .formRow{');
    expect(adminCss).toContain('grid-template-columns:repeat(3,minmax(0,1fr));');
    expect(adminCss).toContain('#ministryProfileDialog{');
    expect(adminCss).toContain('width:min(1100px,calc(100vw - 32px));');
    expect(adminCss).toContain('#ministryProfileDialog #ministryProfileForm > .formRow{');
    expect(adminCss).toContain('#ministryProfileDialog .ministryProfileImageEditor{');
    expect(adminCss).toContain('#directoryContactDialog,\n  #ministryProfileDialog{');
  });
});
