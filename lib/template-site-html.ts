import { templateSitePath, websiteTemplatesPath, type WebsiteTemplate } from "./website-templates";
import { experienceFor, itemArtwork } from "./template-experiences";
import { brandFor } from "./template-brand-designs";

type TemplateItem = WebsiteTemplate["collection"]["items"][number];

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function escape(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

function price(template: WebsiteTemplate, item: TemplateItem) {
  if (item.price === undefined) return "";
  const units: Partial<Record<WebsiteTemplate["action"]["mode"], string>> = { stay: " / night", trip: " / traveller" };
  const unit = units[template.action.mode] ?? "";
  return `<strong class="price">${rupees.format(item.price)}${unit}</strong>`;
}

function facts(values: string[]) {
  return `<ul class="facts">${values.map((value) => `<li>${escape(value)}</li>`).join("")}</ul>`;
}

function listing(template: WebsiteTemplate, item: TemplateItem, compare = false) {
  const image = itemArtwork(template, item.slug);
  const href = templateSitePath(template.slug, template.collection.slug, item.slug);
  return `<article class="listing" data-listing data-category="${escape(item.category)}" data-price="${item.price ?? ""}">
    ${image ? `<a class="listing-media" href="${href}" tabindex="-1" aria-hidden="true"><img src="${image}" alt="" loading="lazy"></a>` : ""}
    <div class="listing-copy">
    <span class="eyebrow">${escape(item.category)}</span>
    <h2><a href="${href}">${escape(item.title)} <span aria-hidden="true">↗</span></a></h2>
    <p>${escape(item.summary)}</p>
    ${facts(item.facts)}
    ${price(template, item)}
    ${compare ? `<label class="compare-choice" hidden><input type="checkbox" value="${item.slug}" data-compare-choice> Compare <span class="visually-hidden">${escape(item.title)}</span></label>` : ""}
    </div>
  </article>`;
}

function heading(label: string, title: string, text = "") {
  return `<header class="page-heading"><span class="eyebrow">${escape(label)}</span><h1>${escape(title)}</h1>${text ? `<p>${escape(text)}</p>` : ""}</header>`;
}

function artwork(template: WebsiteTemplate, loading: "eager" | "lazy" = "eager") {
  return `<img src="/template-sites/${template.slug}.webp" alt="${escape(template.imageAlt)}" loading="${loading}">`;
}

function exploration(template: WebsiteTemplate) {
  const experience = experienceFor(template);
  return `<section class="experience" id="explore" aria-labelledby="experience-heading" data-motion data-experience>
    <header class="experience-heading"><h2 id="experience-heading">${escape(experience.heading)}</h2><p>${escape(experience.intro)}</p></header>
    <div class="experience-tabs" aria-labelledby="experience-heading" data-scene-tabs hidden>
      ${experience.scenes.map((scene, index) => `<button id="scene-tab-${index}" type="button" aria-controls="scene-${index}">${escape(scene.tab)}</button>`).join("")}
    </div>
    ${experience.scenes.map((scene, index) => `<article id="scene-${index}" class="scene" data-scene>
      <div class="scene-copy">
        <span class="eyebrow">${escape(scene.tab)}</span>
        <h3>${escape(scene.heading)}</h3>
        <p>${escape(scene.description)}</p>
        <strong class="scene-callout">${escape(scene.callout)}</strong>
        <a class="button" href="${scene.href}">${escape(scene.link)} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="scene-visual" style="--scene-position: ${26 + index * 25}%">
        ${scene.image ? `<img src="${scene.image}" alt="" loading="lazy">` : `${artwork(template, "lazy")}`}
        <span>${escape(scene.tab)}</span>
      </div>
    </article>`).join("")}
  </section>`;
}

function featured(template: WebsiteTemplate) {
  const { collection } = template;
  return `<section class="shelf brand-featured" aria-labelledby="featured-heading" data-motion>
    <div class="section-heading"><h2 id="featured-heading">${escape(collection.label)}</h2>
      <a href="${templateSitePath(template.slug, collection.slug)}">View all <span aria-hidden="true">↗</span></a>
    </div>
    <div class="listing-grid">${collection.items.map((item) => listing(template, item)).join("")}</div>
  </section>`;
}

function quickTool(template: WebsiteTemplate) {
  const { slug, action, collection } = template;
  const tool = templateSitePath(slug, action.slug);
  const itemChoice = (label: string) => `<label>${label}<select name="item">${collection.items.map((item) => `<option value="${item.slug}">${escape(item.title)}</option>`).join("")}</select></label>`;
  const panel = (title: string, description: string, fields: string, button: string) => `<section class="brand-tool" id="quick-tool" aria-labelledby="quick-heading" data-motion><div><h2 id="quick-heading">${title}</h2><p>${description}</p></div><form method="get" action="${tool}" data-quick-form>${fields}<button class="button" type="submit">${button}</button></form></section>`;
  if (action.mode === "stay") return panel("Plan your stay", "Choose a room and dates to estimate your stay.", `${itemChoice("Room")}${date("Check-in", "start")}${date("Check-out", "end")}`, "Check dates");
  if (action.mode === "trip") return panel("Plan your route", "Choose a package, departure and group size for the sample quote.", `${itemChoice("Trip")}${date("Departure", "start")}${quantity("Travellers", 12)}`, "Continue to estimate");
  if (action.mode === "appointment") return panel("Request a visit", "Choose a treatment and your preferred date before completing the request.", `${itemChoice("Treatment")}${date("Preferred date", "start")}`, "Continue to request");
  if (action.mode === "registration") return panel("Plan your Saturday", "Pick a session and the number of seats for your group.", `${itemChoice("Session")}${quantity("Seats", 6)}`, "Preview registration");
  if (slug === "steadfast-home") return `<section class="brand-tool" id="quick-tool" aria-labelledby="quick-heading" data-motion><div><h2 id="quick-heading">Check service coverage</h2><p>See which of the sample service areas cover your property.</p></div><form method="dialog" data-coverage><label>Area <select name="area"><option>Siliguri</option><option>Matigara</option><option>Bagdogra</option><option>Outside these areas</option></select></label><button class="button" type="submit">Check my area</button><output role="status"></output><a href="${tool}" hidden data-coverage-link>Continue to a quote ↗</a></form></section>`;
  if (slug === "fieldwork-academy") return `<section class="brand-tool" id="quick-tool" aria-labelledby="quick-heading" data-motion><div><h2 id="quick-heading">Find your learning path</h2><p>Choose what you want to make, then open the matching curriculum.</p></div><form method="dialog" data-course-finder><label>What do you want to make? <select name="interest"><option value="${templateSitePath(slug, collection.slug, collection.items[0].slug)}">A visual identity</option><option value="${templateSitePath(slug, collection.slug, collection.items[1].slug)}">A responsive website</option><option value="${templateSitePath(slug, collection.slug, collection.items[2].slug)}">A product photo set</option></select></label><button class="button" type="submit">Find a course</button><a hidden data-course-link>Open matching curriculum ↗</a></form></section>`;
  return "";
}

function home(template: WebsiteTemplate) {
  const { collection, action, slug } = template;
  const brand = brandFor(slug);
  const collectionUrl = templateSitePath(slug, collection.slug);
  const quick = quickTool(template);
  const catalogueSearch = brand.variant === "catalogue" ? `<form class="brand-search" action="${collectionUrl}" method="get"><label>Search the catalogue <input name="q" type="search" placeholder="Try AF-6205 or 40 mm"></label><button class="button" type="submit">Find part</button></form>` : "";
  const artworkBlock = `<div class="brand-picture">${artwork(template)}<div class="brand-shade" aria-hidden="true"></div></div>`;
  const actionLink = `<a class="secondary" href="${templateSitePath(slug, action.slug)}">${escape(action.label)} <span aria-hidden="true">↗</span></a>`;
  const primaryPath = quick && ["trade", "school"].includes(brand.variant) ? "#quick-tool" : collectionUrl;
  return `<section class="brand-hero">
    ${artworkBlock}
    <div class="brand-copy">
      <p class="eyebrow">${escape(brand.eyebrow)}</p><h1>${escape(template.headline)}</h1><p class="brand-intro">${escape(brand.subtitle)}</p>
      ${catalogueSearch || `<div class="buttons"><a class="button" href="${primaryPath}">${escape(brand.primary)} <span aria-hidden="true">↗</span></a>${actionLink}</div>`}
    </div>
  </section>
  <div class="brand-proof">${brand.proof.map((value) => `<span>${escape(value)}</span>`).join("")}</div>
  ${quick}
  ${["store", "journal", "catalogue", "folio"].includes(brand.variant) ? featured(template) + exploration(template) : exploration(template) + featured(template)}
  <section class="brand-bottom" data-motion><div><p class="eyebrow">${escape(template.name)}</p><h2>${escape(template.about.title)}</h2><p>${escape(template.about.paragraphs[0])}</p></div><a href="${templateSitePath(slug, "about")}" class="secondary">Explore the details ↗</a></section>`;
}

function collectionPage(template: WebsiteTemplate) {
  const { collection } = template;
  const categories = [...new Set(collection.items.map(({ category }) => category))];
  const compare = ["stay", "trip", "quote", "application"].includes(template.action.mode);
  const priced = collection.items.every((item) => item.price !== undefined);
  return `${heading(template.name, collection.label, collection.intro)}
    <div class="filters" data-filters>
      <label>Search <input type="search" placeholder="Search ${escape(collection.label.toLowerCase())}" data-search></label>
      <label>Category <select data-category-filter><option value="">All categories</option>${categories.map((category) => `<option>${escape(category)}</option>`).join("")}</select></label>
      ${priced ? `<label>Sort by <select data-sort><option value="featured">Featured</option><option value="asc">Price: low to high</option><option value="desc">Price: high to low</option></select></label>` : ""}
    </div>
    <p class="results" data-results role="status">${collection.items.length} results</p>
    <div class="listing-grid" data-catalogue>${collection.items.map((item) => listing(template, item, compare)).join("")}</div>
    ${compare ? `<section hidden class="compare-panel" data-compare aria-labelledby="compare-heading"><h2 id="compare-heading">Side-by-side comparison</h2><p data-compare-hint role="status">Choose two or more items to compare.</p><div class="compare-grid" data-compare-grid></div></section>` : ""}`;
}

function itemPage(template: WebsiteTemplate, item: TemplateItem) {
  const checkout = template.action.mode === "cart";
  const image = itemArtwork(template, item.slug);
  return `<a class="crumb" href="${templateSitePath(template.slug, template.collection.slug)}">← ${escape(template.collection.label)}</a>
    <article class="detail">
      <div>${heading(item.category, item.title, item.summary)}
        ${facts(item.facts)}
        ${price(template, item)}
        <p class="detail-copy">${escape(item.details)}</p>
        <a class="button" href="${templateSitePath(template.slug, template.action.slug)}?item=${item.slug}"${checkout ? ` data-add-item="${item.slug}"` : ""}>${checkout ? "Add to basket" : escape(template.action.label)} <span aria-hidden="true">↗</span></a>
      </div>
      ${image ? `<figure class="detail-image"><img src="${image}" alt="${escape(item.title)}"></figure>` : `<aside class="detail-aside"><span class="eyebrow">${escape(template.name)}</span><h2>At a glance</h2>${facts(item.facts)}</aside>`}
    </article>
    <section class="shelf"><div class="section-heading"><h2>More to explore</h2></div>
      <div class="listing-grid">${template.collection.items.filter((candidate) => candidate !== item).map((candidate) => listing(template, candidate)).join("")}</div>
    </section>`;
}

function aboutPage(template: WebsiteTemplate) {
  return `<section class="detail about">
    <div>${heading(template.name, template.about.title)}
      <div class="prose">${template.about.paragraphs.map((paragraph) => `<p>${escape(paragraph)}</p>`).join("")}</div>
      ${facts(template.about.facts)}
      <a class="button" href="${templateSitePath(template.slug, template.action.slug)}">${escape(template.action.label)}</a>
    </div>
    <div class="about-image">${artwork(template)}</div>
  </section>`;
}

const date = (label: string, name: string) => `<label>${label}<input required type="date" name="${name}"></label>`;
const quantity = (label: string, max: number) => `<label>${label}<input required name="quantity" type="number" value="1" min="1" max="${max}"></label>`;
const choices = (label: string, values: string[]) => `<label>${label}<select required name="option">${values.map((value) => `<option>${escape(value)}</option>`).join("")}</select></label>`;

function actionPage(template: WebsiteTemplate) {
  const { action, collection } = template;
  if (action.mode === "cart") {
    return `${heading(template.name, "Your basket", "Review quantities, then try a sample guest checkout.")}
      <div class="cart" data-cart>
        <div data-cart-lines></div>
        <p class="cart-total" aria-live="polite" data-total></p>
        <form method="dialog" class="workflow" data-checkout hidden>
          <h2>Guest checkout</h2>
          ${choices("Fulfilment", ["Standard delivery", "Store pickup"])}
          ${choices("Sample payment", ["UPI", "Card", "Cash on delivery"])}
          <button class="button" type="submit">Place sample order</button>
          <output aria-live="polite"></output>
        </form>
      </div>
      <a class="crumb" href="${templateSitePath(template.slug, collection.slug)}">← Continue shopping</a>`;
  }

  const fields: Record<Exclude<typeof action.mode, "cart">, string> = {
    enquiry: choices("Preferred follow-up", ["Email follow-up", "Phone consultation", "Site visit"]),
    appointment: date("Preferred date", "start") + choices("Preferred time", ["Morning", "Afternoon", "Evening"]),
    application: choices("Preferred cohort", ["Next weekday cohort", "Next weekend cohort"]),
    quote: quantity("Requested quantity", 10000) + choices("Order type", ["Sample order", "Production order", "Recurring supply"]),
    stay: date("Check-in", "start") + date("Check-out", "end") + quantity("Guests", 12),
    trip: date("Departure date", "start") + quantity("Travellers", 12),
    subscribe: choices("Reading list", ["Monthly digest", "New stories"]),
    registration: quantity("Seats", 6),
  };
  const actionCopy: Record<Exclude<typeof action.mode, "cart">, string> = {
    enquiry: "Choose what you need and how you’d prefer the team to follow up.",
    appointment: "Pick the treatment, date and time window you’d like reception to review.",
    application: "Choose your course and the cohort that fits your schedule.",
    quote: "Provide the part number and quantity your purchasing team needs.",
    stay: "Choose a room and dates to calculate a sample nightly rate and stay total.",
    trip: "Choose a route, departure date and group size to estimate your trip.",
    subscribe: "Choose how often you’d like to receive stories from the journal.",
    registration: "Choose your session and the number of seats to include.",
  };
  const topic = action.mode === "subscribe" ? "" : `<label>Choose an option
    <select name="item" required><option value="">Select one</option>
    ${collection.items.map((item) => `<option value="${item.slug}">${escape(item.title)}</option>`).join("")}
    </select></label>`;
  return `${heading(template.name, action.label, actionCopy[action.mode])}
    <div class="action-layout"><form method="dialog" class="workflow" data-workflow="${action.mode}">
      ${topic}
      ${fields[action.mode]}
      <button type="submit" class="button">${action.mode === "stay" ? "Calculate sample stay" : "Preview request"}</button>
      <output aria-live="polite"></output>
    </form><aside class="action-aside"><p class="eyebrow">${escape(template.name)}</p><h2>${escape(template.about.title)}</h2>${facts(template.about.facts)}<a class="secondary" href="${templateSitePath(template.slug, "about")}">Read more ↗</a><p class="action-note">Preview only. Your selection stays in this browser.</p></aside></div>`;
}

export function templateDocument(template: WebsiteTemplate, pages: string[]) {
  const { slug, collection, action } = template;
  const [section, itemSlug] = pages;
  const item = collection.items.find((candidate) => candidate.slug === itemSlug);
  let content: string;
  let title = template.name;

  if (pages.length === 0) {
    content = home(template);
  } else if (section === collection.slug && pages.length === 1) {
    title = collection.label;
    content = collectionPage(template);
  } else if (section === collection.slug && pages.length === 2 && item) {
    title = item.title;
    content = itemPage(template, item);
  } else if (section === "about" && pages.length === 1) {
    title = template.about.title;
    content = aboutPage(template);
  } else if (section === action.slug && pages.length === 1) {
    title = action.label;
    content = actionPage(template);
  } else {
    return null;
  }

  const nav = [[collection.slug, collection.label], ["about", "About"], [action.slug, action.label]];
  const data = JSON.stringify(collection.items.map(({ slug, title, price, facts }) => ({ slug, title, price, facts }))).replaceAll("<", "\\u003c");

  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>${escape(pages.length ? `${title} | ${template.name}` : template.name)}</title>
<link rel="stylesheet" href="/template-sites/preview.css">
<link rel="stylesheet" href="/template-sites/experience.css">
<link rel="stylesheet" href="/template-sites/brands.css">
<script defer src="/template-sites/preview.js"></script>
<script defer src="/template-sites/experience.js"></script>
</head>
<body data-theme="${slug}" data-brand="${brandFor(slug).variant}" data-layout="${template.group === "Retail & wholesale" ? "commerce" : template.group === "Hospitality & travel" ? "travel" : template.group === "Publishing & campaigns" ? "editorial" : "business"}" data-page="${pages.length === 0 ? "home" : pages.length === 2 ? "story" : "inner"}">
<a class="skip" href="#main">Skip to content</a>
<div class="reading-progress" aria-hidden="true"></div>
<div class="sample">AuraKode website sample <a href="${websiteTemplatesPath}/${slug}">Back to template gallery preview</a></div>
<header class="brand-bar wrap">
  <a class="wordmark" href="${templateSitePath(slug)}">${escape(template.name)}</a>
  <nav aria-label="Website navigation">${nav.map(([path, label]) => `<a href="${templateSitePath(slug, path)}"${section === path ? ' aria-current="true"' : ""}>${escape(label)}</a>`).join("")}</nav>
</header>
<main class="wrap" id="main">${content}</main>
<footer><div class="wrap"><strong>${escape(template.name)}</strong><a href="${templateSitePath(slug)}">Home</a><a href="${templateSitePath(slug, "about")}">About</a><a href="${templateSitePath(slug, action.slug)}">${escape(action.label)}</a></div></footer>
<script type="application/json" id="site-products">${data}</script>
</body>
</html>`;
}
