import { websiteTemplatesPath } from "./website-templates";

export function crmDocument() {
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>Pipeline CRM | Sales Workspace</title>
<link rel="stylesheet" href="/template-sites/apps/crm.css">
<script defer src="/template-sites/apps/crm.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to pipeline</a>
<div class="app">
  <aside class="rail">
    <div class="brand"><span class="brand-icon" aria-hidden="true">P</span><div><strong>Pipeline</strong><small>Sales workspace</small></div></div>
    <p class="rail-label">Workspace</p>
    <nav class="workspace-nav" aria-label="CRM workspace">
      <button type="button" data-view="board" aria-current="page"><span aria-hidden="true">▥</span> Pipeline</button>
      <button type="button" data-view="deals"><span aria-hidden="true">▤</span> Deals</button>
      <button type="button" data-view="followups"><span aria-hidden="true">◷</span> Follow-ups <small data-nav-count></small></button>
      <button type="button" data-view="activity"><span aria-hidden="true">≋</span> Activity</button>
    </nav>
    <div class="rail-footer"><span class="avatar" data-owner="Ananya">AS</span><div><strong>Ananya Sen</strong><small>Sales lead · Demo team</small></div></div>
  </aside>
  <main id="main" class="main">
    <header class="topbar"><span>Sales <span aria-hidden="true">/</span> <strong data-breadcrumb>Pipeline</strong></span><span class="demo-indicator">Sample workspace</span><a href="${websiteTemplatesPath}/pipeline-crm" class="back-link">Back to template ↗</a></header>
    <div class="content">
      <header class="work-header">
        <div><h1 data-title>Sales pipeline</h1><p data-subtitle>Manage deals, owners and the next action from one workspace.</p></div>
        <div class="header-actions"><button type="button" class="control" data-reset>Reset sample</button><button type="button" class="control primary" data-new><span aria-hidden="true">+</span> New deal</button></div>
      </header>
      <p role="status" class="notice" data-notice></p>
      <div class="metrics" data-metrics></div>
      <section class="pipeline" data-records>
        <div class="toolbar">
          <div><h2 data-list-title>Deal stages</h2><p data-result-count></p></div>
          <div class="filters">
            <label><span class="visually-hidden">Find a deal</span><input type="search" placeholder="Search company or contact" data-search></label>
            <label><span class="visually-hidden">Deal owner</span><select data-owner-filter><option value="">All owners</option></select></label>
          </div>
        </div>
        <div data-data></div>
      </section>
      <div class="summary-grid" data-summary>
        <section class="summary-card"><header><h2>Upcoming follow-ups</h2><button class="text-button" type="button" data-open-view="followups">View all ↗</button></header><div data-upcoming></div></section>
        <section class="summary-card"><header><h2>Recent activity</h2><button class="text-button" type="button" data-open-view="activity">View log ↗</button></header><div data-recent></div></section>
      </div>
      <section class="pipeline" data-activity hidden><div class="toolbar"><h2>Activity log</h2></div><div data-log></div></section>
      <p class="demo-note">Changes apply to this sample session. Use fictional contact details.</p>
    </div>
  </main>
</div>
<dialog class="drawer" aria-labelledby="drawer-title" data-drawer>
  <header class="drawer-header"><div><p class="kicker" data-drawer-reference></p><h2 id="drawer-title"></h2></div><button type="button" class="control" data-close aria-label="Close deal details">Close</button></header>
  <div class="drawer-body">
    <form method="dialog" data-deal-form>
      <div class="form-grid">
        <label>Company<input name="company" maxlength="70" required></label>
        <label>Primary contact<input name="contact" maxlength="60"></label>
        <label>Deal value (₹)<input name="value" type="number" min="1" max="10000000" required></label>
        <label>Owner<select name="owner" required></select></label>
        <label>Stage<select name="stage" required></select></label>
        <label>Follow-up date<input name="due" type="date"></label>
      </div>
      <label>Next action<textarea name="next" maxlength="180" rows="2"></textarea></label>
      <p role="alert" class="error" data-error></p>
      <button type="submit" class="control primary" data-save>Save deal</button>
    </form>
    <section class="deal-timeline" data-deal-timeline hidden>
      <div class="timeline-heading"><h3>Deal activity</h3><button type="button" class="text-button" data-complete>Complete follow-up</button></div>
      <form method="dialog" class="note-form" data-note-form>
        <label><span class="visually-hidden">Activity note</span><input name="note" placeholder="Log a call or add a note" maxlength="200" required></label>
        <button type="submit" class="control">Log note</button>
      </form>
      <div data-deal-history></div>
    </section>
  </div>
</dialog>
<dialog class="confirmation" aria-labelledby="reset-title" data-reset-dialog>
  <form method="dialog">
    <h2 id="reset-title">Restore sample data?</h2><p>This clears deals and activity added during this preview session.</p>
    <div class="header-actions"><button type="submit" class="control" value="cancel">Cancel</button><button type="submit" class="control primary" value="reset">Reset sample</button></div>
  </form>
</dialog>
</body></html>`;
}
