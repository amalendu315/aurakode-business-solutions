import { escape as html } from "./template-site-html";
import { templateSitePath, websiteTemplatesPath, type WebsiteTemplate } from "./website-templates";

export const willowSlug = "willow-dental";
const root = templateSitePath(willowSlug);
type Treatment = WebsiteTemplate["collection"]["items"][number];

const appointment = (slug: string) => `${root}/appointments?item=${slug}`;

function header(title: string, description: string, label: string) {
  return `<header class="page-heading"><p class="location">${html(label)}</p><h1>${html(title)}</h1><p>${html(description)}</p></header>`;
}

function treatmentsList(items: Treatment[]) {
  return `<ul class="care-list">${items.map((item) => `<li><a href="${root}/treatments/${item.slug}"><div><h2>${html(item.title)}</h2><p>${html(item.summary)}</p></div><span aria-hidden="true">↗</span></a></li>`).join("")}</ul>`;
}

function home(items: Treatment[]) {
  return `<section class="welcome wrap">
    <div class="welcome-copy">
      <p class="location">Dental practice · Siliguri</p>
      <h1>Dental care, with time to talk.</h1>
      <p>Coming in for a check-up or have something you’d like to ask about? See what to expect and choose a time that works for you.</p>
      <div class="actions"><a class="button" href="${root}/appointments">Request an appointment</a><a class="text-link" href="${root}/about">Your first visit <span aria-hidden="true">↗</span></a></div>
    </div>
    <figure class="welcome-picture"><img src="/template-sites/willow-dental.webp" alt="A dental chair beside the treatment room window" fetchpriority="high"><figcaption>The treatment room</figcaption></figure>
  </section>
  <div class="hours"><div class="wrap"><dl><dt>Clinic hours</dt><dd>Mon–Sat, 9 am–6 pm</dd></dl><dl><dt>Appointments</dt><dd>New and returning patients</dd></dl><a class="text-link" href="${root}/about#first-visit">What to bring <span aria-hidden="true">↗</span></a></div></div>
  <section class="wrap editorial" aria-labelledby="care"><div class="section-intro"><p class="location">Treatments</p><h2 id="care">How can we help?</h2><p>Start with the type of visit you need. If you’re unsure, choose a check-up and mention what you’d like to discuss when reception gets back to you.</p></div>${treatmentsList(items)}</section>
  <section class="wrap first-visit-teaser"><div><p class="location">First time at Willow?</p><h2>Here’s how your visit starts.</h2><p>Check in at reception, tell us what brought you in, and take time to ask any questions you have.</p></div><a class="button outline" href="${root}/about">Read the first-visit guide</a></section>`;
}

function detail(item: Treatment) {
  const first = item.slug === "check-up";
  return `<div class="wrap inner">
    <a class="text-link crumb" href="${root}/treatments">← All treatments</a>
    <div class="detail-grid">
      <article>${header(item.title, item.summary, item.category)}
        <section class="detail-copy"><h2>What to expect</h2><p>${html(item.details)}</p></section>
        <div class="actions"><a class="button" href="${appointment(item.slug)}">Request this visit</a><a class="text-link" href="${root}/about">First-visit guide</a></div>
      </article>
      <aside class="info-card"><h2>Planning your visit</h2><ul>${item.facts.map((fact) => `<li>${html(fact)}</li>`).join("")}</ul><p>${first ? "If you’re new to Willow, arrive a few minutes early to check in." : "Reception can confirm the expected visit length when arranging your appointment."}</p></aside>
    </div>
  </div>`;
}

function about() {
  return `<div class="wrap inner guide">${header("Your first visit", "From check-in to your next steps, here’s what the appointment looks like.", "Patient information")}
    <div class="detail-grid" id="first-visit"><div>
      <ol class="steps"><li><h2>Before you come in</h2><p>Bring any previous dental records you have, along with the questions you want to ask.</p></li><li><h2>Check in with reception</h2><p>Tell reception your name and the time they confirmed. If you need help getting into the clinic, ask when arranging the visit.</p></li><li><h2>Talk through your visit</h2><p>Explain what prompted the appointment and ask about any next steps before you leave.</p></li></ol>
    </div><aside class="info-card"><h2>Clinic hours</h2><p>Monday to Saturday<br>9 am to 6 pm</p><p>Willow Dental is a fictional practice based in Siliguri for this preview.</p><a class="button outline" href="${root}/appointments">Request a visit</a></aside></div>
    <section class="questions"><h2>Questions before you book?</h2><details><summary>Is my appointment confirmed when I choose a time?</summary><p>The request records your preference. Reception needs to confirm the appointment separately. This example doesn’t send a request.</p></details><details><summary>What if I’m unsure which visit to choose?</summary><p>Start with a check-up, or ask reception which type of visit to request.</p></details></section>
  </div>`;
}

function appointments(items: Treatment[]) {
  return `<div class="wrap inner booking">${header("Request an appointment", "Choose a visit and a preferred time. Reception confirms appointments separately.", "Appointments")}
    <div class="detail-grid">
      <form class="booking-form" method="dialog" data-booking>
        <label>Type of visit<select name="item" required><option value="">Choose a visit</option>${items.map((item) => `<option value="${item.slug}">${html(item.title)}</option>`).join("")}</select></label>
        <label>Preferred date<input name="start" type="date" required></label>
        <fieldset><legend>Preferred time</legend><div class="slots">
          <label><input type="radio" name="slot" value="Morning, 9 am–noon" required> Morning</label>
          <label><input type="radio" name="slot" value="Early afternoon, noon–3 pm" required> Early afternoon</label>
          <label><input type="radio" name="slot" value="Late afternoon, 3–6 pm" required> Late afternoon</label>
        </div></fieldset>
        <p class="time-note">Select a preferred window. It doesn’t represent live availability.</p>
        <button class="button" type="submit">Review appointment request</button>
      </form>
      <aside class="info-card"><h2>On the day</h2><p>Bring any dental records you have and make a note of anything you want to ask.</p><a class="text-link" href="${root}/about">Read the first-visit guide ↗</a></aside>
    </div>
    <section class="confirmation" data-confirmation aria-labelledby="confirmation-title" hidden>
      <h2 id="confirmation-title" tabindex="-1">Your appointment request</h2>
      <dl data-summary></dl>
      <p>This preview doesn’t submit details or book an appointment.</p>
      <button class="button outline" type="button" data-edit>Edit preferences</button>
    </section>
  </div>`;
}

export function willowDentalDocument(template: WebsiteTemplate, pages: string[]) {
  const items = template.collection.items;
  const [section, id] = pages;
  let body: string;
  let title: string;
  if (!section) {
    body = home(items);
    title = "Dental care in Siliguri";
  } else if (section === "treatments" && pages.length === 1) {
    body = `<section class="wrap inner treatment-directory">${header("Treatments", "See what each visit covers and request an appointment when you’re ready.", "Willow Dental")}${treatmentsList(items)}</section>`;
    title = "Treatments";
  } else if (section === "treatments" && pages.length === 2) {
    const item = items.find(({ slug }) => slug === id);
    if (!item) return null;
    body = detail(item);
    title = item.title;
  } else if (section === "about" && pages.length === 1) {
    body = about();
    title = "Your first visit";
  } else if (section === "appointments" && pages.length === 1) {
    body = appointments(items);
    title = "Request an appointment";
  } else {
    return null;
  }
  const nav = [["treatments", "Treatments"], ["about", "First visit"]];
  const brand = `<a class="brand" href="${root}" aria-label="Willow Dental home"><span class="brand-mark" aria-hidden="true">W</span><span>Willow Dental</span></a>`;
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow">
<title>${html(title)} | Willow Dental</title>
<link rel="stylesheet" href="/template-sites/willow/willow.css"><script defer src="/template-sites/willow/willow.js"></script>
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap header-row">${brand}<nav aria-label="Main navigation">${nav.map(([path, label]) => `<a href="${root}/${path}"${section === path ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav><a class="button compact" href="${root}/appointments">Request a visit</a></div></header>
<main id="main">${body}</main>
<footer class="site-footer"><div class="wrap footer-row"><div>${brand}<p>Siliguri · Monday to Saturday, 9 am to 6 pm</p></div><div><a href="${root}/about">First-visit guide</a><a href="${root}/appointments">Appointments</a></div><small>Fictional practice · AuraKode website sample <a class="sample-back" href="${websiteTemplatesPath}/${willowSlug}">Back to template</a></small></div></footer>
</body></html>`;
}
