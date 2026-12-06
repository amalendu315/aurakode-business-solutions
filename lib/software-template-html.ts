import { escape as html } from "./template-site-html";
import { websiteTemplatesPath } from "./website-templates";
import type { SoftwareTemplate } from "./software-templates";

const actions: Record<SoftwareTemplate["kind"], string> = {
  crm: "New deal", inventory: "Adjust stock", operations: "Assign a job", portal: "Review a deliverable", ledger: "Match a payment",
};

export function softwareDocument(template: SoftwareTemplate) {
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>${html(template.name)} | AuraKode Software Demo</title>
<link rel="stylesheet" href="/template-sites/apps/workspace.css">
<script defer src="/template-sites/apps/workspace.js"></script>
</head>
<body data-app="${template.kind}" style="--accent:${template.accent}">
<a class="skip" href="#main">Skip to workspace</a>
<div class="sample"><span>Interactive software demo · sample data</span><a href="${websiteTemplatesPath}/${template.slug}">Back to template</a></div>
<div class="layout">
  <aside class="sidebar">
    <a class="wordmark" href="#main"><span aria-hidden="true">${template.name.slice(0, 1)}</span>${html(template.name)}</a>
    <nav aria-label="Workspace views">
      <button type="button" data-view="workspace" aria-current="page">${html(template.headline)}</button>
      <button type="button" data-view="activity">Activity history</button>
    </nav>
    <div class="sidebar-foot"><span aria-hidden="true">AK</span><div><strong>Sample workspace</strong><small>Powered by AuraKode</small></div></div>
  </aside>
  <main id="main" class="workspace">
    <header class="workspace-header">
      <div><p class="eyebrow">${html(template.category)}</p><h1>${html(template.headline)}</h1><p>${html(template.description)}</p></div>
      <div class="actions"><button class="button secondary" type="button" data-reset>Reset demo</button><button class="button primary" type="button" data-primary>${actions[template.kind]}</button></div>
    </header>
    <p class="notification" role="status" data-notification></p>
    <div class="metrics" data-metrics></div>
    <section class="panel" data-workspace>
      <div class="panel-head">
        <h2 data-section-title>Overview</h2>
        <div class="filters" data-filters><label>Search <input type="search" data-search placeholder="Search records"></label><label data-status-filter hidden>Show <select data-filter></select></label></div>
      </div>
      <div data-content></div>
    </section>
    <section class="panel" data-activity hidden>
      <div class="panel-head"><h2>Activity history</h2></div>
      <ol class="history" data-history></ol>
    </section>
    <p class="privacy">Changes stay in this preview session. Use sample details only.</p>
  </main>
</div>
<dialog data-editor aria-labelledby="editor-title">
  <div class="editor-header"><h2 id="editor-title"></h2><button type="button" class="button secondary" data-close aria-label="Close editor">Close</button></div>
  <form method="dialog" data-editor-form>
    <div class="editor-fields" data-fields></div>
    <p role="alert" data-error></p>
    <button class="button primary" type="submit" data-submit>Save</button>
  </form>
</dialog>
</body>
</html>`;
}
