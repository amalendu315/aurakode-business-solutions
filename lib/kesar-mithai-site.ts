import { formatPrice } from "./pricing";
import { escape as html } from "./template-site-html";
import { templateSitePath, websiteTemplatesPath, type WebsiteTemplate } from "./website-templates";

export const kesarSlug = "kesar-mithai";
const root = templateSitePath(kesarSlug);
const art = "/template-sites/kesar";
const timeSlots = ["10 am – noon", "Noon – 2 pm", "2 pm – 5 pm", "5 pm – 8 pm"];
const occasions = ["A visit", "A festival", "A wedding", "Team gifting"];

type Sweet = WebsiteTemplate["collection"]["items"][number];

const productImage = (sweet: Sweet, lazy = false) =>
  `<img src="/template-sites/items/${sweet.slug}.webp" alt="${html(sweet.title)}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>`;

const isGift = (item: Sweet) => item.category === "Gift boxes";

function price(item: Sweet) {
  return formatPrice(item.price ?? 0);
}

function productCard(item: Sweet) {
  return `<article class="product" data-product data-category="${isGift(item) ? "gifts" : "sweets"}">
    <a href="${root}/menu/${item.slug}" class="product-link">
      <div class="product-image">${productImage(item, true)}</div>
      <div class="product-information">
        <div><p class="overline">${html(item.facts[0])}</p><h3>${html(item.title)}</h3></div>
        <strong>${price(item)}</strong>
      </div>
      <p class="product-description">${html(item.summary)}</p>
      <span class="text-link">View sweet <span aria-hidden="true">↗</span></span>
    </a>
  </article>`;
}

function locationPanel() {
  return `<section class="visit-strip wrap">
    <div><p class="overline">Visit the shop</p><h2>Palampur, Himachal Pradesh</h2></div>
    <dl><dt>Opening hours</dt><dd>Daily, 10 am to 8 pm</dd><dt>Pickup</dt><dd>Choose a time window in your request</dd></dl>
    <a class="button button-outline" href="${root}/about">Shop hours &amp; directions <span aria-hidden="true">↗</span></a>
  </section>`;
}

function home(items: Sweet[]) {
  return `<section class="hero">
    <div class="hero-inner wrap">
      <div class="hero-copy">
        <p class="overline">Palampur, Himachal Pradesh</p>
        <h1>Mithai to take home or give away.</h1>
        <p>Come by for a box of motichoor or kaju katli. If you’re bringing sweets to a wedding or a family visit, choose your boxes ahead of time.</p>
        <div class="buttons">
          <a class="button button-primary" href="#favourites">See the sweet menu</a>
          <a class="text-link hero-gift" href="${root}/gifting">Plan a gift <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <figure class="hero-media"><img src="${art}/hero-mobile.webp" width="720" height="720" fetchpriority="high" alt="An open burgundy box filled with assorted Indian sweets"><figcaption>Assorted mithai for gifting</figcaption></figure>
    </div>
  </section>
  <div class="service-strip"><div class="wrap"><span>Sweets by the box</span><span>Celebration &amp; bulk gifting</span><span>Local pickup in Palampur</span></div></div>
  <section class="section wrap" id="favourites" data-reveal aria-labelledby="favourites-heading">
    <div class="section-heading">
      <div><h2 id="favourites-heading">From the mithai counter</h2></div>
      <a class="text-link" href="${root}/menu">Browse all sweets <span aria-hidden="true">↗</span></a>
    </div>
    <div class="product-grid">${items.slice(0, 3).map(productCard).join("")}</div>
  </section>
  <section class="gift-section wrap" data-reveal>
    <div class="gift-visual">${productImage(items.find(isGift)!, true)}</div>
    <div class="gift-copy">
      <h2>Gift boxes for visits and celebrations</h2>
      <p>Pick an assortment and tell us how many boxes you need. You can see the estimated total before choosing a pickup time.</p>
      <a class="button button-gold" href="${root}/gifting">Plan your gift boxes <span aria-hidden="true">↗</span></a>
    </div>
  </section>
  ${locationPanel()}`;
}

function heading(eyebrow: string, title: string, description: string) {
  return `<header class="page-heading"><p class="overline">${eyebrow}</p><h1>${title}</h1><p>${description}</p></header>`;
}

function menu(items: Sweet[]) {
  return `<section class="wrap section menu-page">
    ${heading("Sweet menu", "Choose your box.", "Browse by category, then open any sweet for pack size, ingredients and pickup details.")}
    <div class="menu-controls" data-menu-controls hidden>
      <div class="menu-filters" role="group" aria-label="Sweet categories">
        <button type="button" data-filter="all" aria-pressed="true">All sweets</button>
        <button type="button" data-filter="sweets" aria-pressed="false">Mithai</button>
        <button type="button" data-filter="gifts" aria-pressed="false">Gift boxes</button>
      </div>
      <label class="search">Search the menu <input type="search" placeholder="Try laddoo or kaju" data-menu-search></label>
    </div>
    <p class="results" data-menu-results role="status">${items.length} boxes</p>
    <div class="product-grid">${items.map(productCard).join("")}</div>
  </section>`;
}

function quantity(initial = 1) {
  return `<fieldset class="quantity-label"><legend>Boxes</legend>
    <span class="quantity">
      <button type="button" data-quantity-adjust="-1" aria-label="Remove one box">−</button>
      <input type="number" name="quantity" aria-label="Number of boxes" min="1" max="99" step="1" value="${initial}" required>
      <button type="button" data-quantity-adjust="1" aria-label="Add one box">+</button>
    </span>
  </fieldset>`;
}

function orderSummary(item: Sweet, action: string) {
  return `<aside class="order-summary" aria-labelledby="summary-title">
    <div><p class="overline">Your selection</p><h2 id="summary-title" data-summary-name>${html(item.title)}</h2><p data-unit-price>${price(item)} per box</p></div>
    <div class="estimate"><span>Estimated subtotal</span><output aria-live="polite" data-estimate>${price(item)}</output></div>
    <p>Pickup in Palampur. Availability is confirmed by the shop.</p>
    <button class="button button-primary" type="submit">${action} <span aria-hidden="true">↗</span></button>
  </aside>`;
}

function detail(item: Sweet) {
  return `<section class="section wrap detail-page">
    <a class="text-link back" href="${root}/menu">← Back to the menu</a>
    <div class="detail-grid">
      <figure class="detail-media">${productImage(item)}</figure>
      <div class="detail-copy">
        ${heading(html(item.facts[0]), html(item.title), html(item.summary))}
        <p>${html(item.details)}</p>
        <form class="detail-order" method="get" action="${root}/pickup" data-order>
          <input type="hidden" name="item" value="${item.slug}">
          ${quantity()}
          ${orderSummary(item, "Choose pickup time")}
        </form>
        <details><summary>Pack size &amp; ingredients</summary><ul>${item.facts.map((fact) => `<li>${html(fact)}</li>`).join("")}</ul><p>Sweets may be prepared in a shared kitchen. Confirm dietary requirements with the shop.</p></details>
      </div>
    </div>
  </section>`;
}

function gifting(items: Sweet[]) {
  const gift = items.find(isGift)!;
  return `<section class="wrap section">
    ${heading("Kesar gifting", "Make the occasion sweeter.", "Pick the occasion and number of boxes. We’ll carry your estimate into the pickup request.")}
    <div class="gift-builder">
      <figure class="detail-media">${productImage(gift)}</figure>
      <form action="${root}/pickup" method="get" class="builder-form" data-order>
        <fieldset>
          <legend>What’s the occasion?</legend>
          <div class="occasion-options">${occasions.map((occasion, index) => `<label><input type="radio" name="occasion" value="${html(occasion)}" ${index === 0 ? "checked" : ""}> ${html(occasion)}</label>`).join("")}</div>
        </fieldset>
        <label>Choose a box<select name="item">${[gift, ...items.filter((item) => item !== gift)].map((item) => `<option value="${item.slug}">${html(item.title)} · ${price(item)}</option>`).join("")}</select></label>
        ${quantity()}
        ${orderSummary(gift, "Continue to pickup")}
      </form>
    </div>
  </section>`;
}

function pickup(items: Sweet[]) {
  const initial = items[0];
  return `<section class="section wrap">
    ${heading("Local pickup", "Tell us when you’ll come by.", "Review your boxes and a preferred time window. This demo creates a request summary in your browser.")}
    <form class="pickup-grid" method="dialog" data-order data-pickup>
      <div class="pickup-options">
        <label>Sweet or gift box<select name="item" required>${items.map((item) => `<option value="${item.slug}">${html(item.title)} · ${price(item)}</option>`).join("")}</select></label>
        ${quantity()}
        <div class="pickup-times">
          <label>Pickup date<input type="date" name="date" required></label>
          <label>Time window<select name="time" required><option value="">Choose a window</option>${timeSlots.map((time) => `<option>${time}</option>`).join("")}</select></label>
        </div>
        <label>Occasion <span class="optional">(optional)</span><select name="occasion"><option value="">Select an occasion</option>${occasions.map((occasion) => `<option>${html(occasion)}</option>`).join("")}</select></label>
      </div>
      ${orderSummary(initial, "Preview pickup request")}
    </form>
    <section class="pickup-confirmation" data-confirmation hidden aria-labelledby="confirmation-title">
      <p class="overline">Request preview</p><h2 id="confirmation-title">Your pickup details</h2>
      <dl data-request-details></dl>
      <p>This is a sample request. No reservation or payment is made.</p>
      <button class="button button-outline" type="button" data-edit>Change pickup details</button>
    </section>
  </section>`;
}

function visit() {
  return `<section class="section wrap visit-page">
    ${heading("The shop", "Find us in Palampur.", "Visit the counter to choose sweets in person or use the pickup planner to arrange a box.")}
    <div class="visit-layout">
      <div><p class="overline">Opening hours</p><h2>Daily, 10 am to 8 pm</h2><p>Sample location · Palampur, Himachal Pradesh</p>
        <div class="buttons"><a class="button button-primary" href="${root}/pickup">Plan a pickup</a><a class="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=Palampur%2C%20Himachal%20Pradesh" target="_blank" rel="noopener noreferrer">See the Palampur area on Maps ↗</a></div>
      </div>
      <figure class="detail-media"><img src="${art}/hero-mobile.webp" alt="A selection of sweets in a gift box"></figure>
    </div>
    <div class="faq"><h2>Before you visit</h2><details><summary>Can I order several boxes?</summary><p>Use the gifting planner to estimate your order. The shop confirms stock and pickup timing.</p></details><details><summary>Where can I check ingredients?</summary><p>Open any sweet in the menu to see the pack size and listed allergens. Let the shop know about your dietary requirements.</p></details></div>
  </section>`;
}

export function kesarMithaiDocument(template: WebsiteTemplate, pages: string[]) {
  const items = template.collection.items;
  const [section, productSlug] = pages;
  let content: string;
  let title: string;

  if (pages.length === 0) {
    title = "Handmade Indian Sweets & Gifting";
    content = home(items);
  } else if (section === "menu" && pages.length === 2) {
    const item = items.find((candidate) => candidate.slug === productSlug);
    if (!item) return null;
    title = item.title;
    content = detail(item);
  } else if (section === "menu" && pages.length === 1) {
    title = "Sweet Menu";
    content = menu(items);
  } else if (section === "gifting" && pages.length === 1) {
    title = "Celebration Gifting";
    content = gifting(items);
  } else if (section === "pickup" && pages.length === 1) {
    title = "Plan a Pickup";
    content = pickup(items);
  } else if (section === "about" && pages.length === 1) {
    title = "Visit the Shop";
    content = visit();
  } else {
    return null;
  }

  const navigation = [["menu", "Sweet menu"], ["gifting", "Gifting"], ["about", "Visit us"]];
  const data = JSON.stringify(items.map(({ slug, title, price }) => ({ slug, title, price }))).replaceAll("<", "\\u003c");

  return `<!doctype html>
<html lang="en-IN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>${html(title)} | Kesar Mithai</title>
<link rel="stylesheet" href="${art}/shop.css">
<script defer src="${art}/shop.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap site-header-inner">
  <a class="brand" href="${root}" aria-label="Kesar Mithai home"><span aria-hidden="true" class="brand-mark">✦</span><span>Kesar <span>Mithai</span></span></a>
  <nav aria-label="Main navigation">${navigation.map(([slug, label]) => `<a href="${root}/${slug}"${section === slug ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
  <a class="button header-pickup" href="${root}/pickup">${section === "pickup" ? "Pickup request" : "Plan a pickup"} <span aria-hidden="true">↗</span></a>
</div></header>
<main id="main">${content}</main>
<footer class="footer"><div class="wrap footer-inner"><div><a class="brand" href="${root}"><span aria-hidden="true" class="brand-mark">✦</span><span>Kesar <span>Mithai</span></span></a><p>Indian sweets &amp; celebration gifting · Palampur</p></div>
<nav aria-label="Footer navigation"><a href="${root}/menu">Sweet menu</a><a href="${root}/gifting">Gifting</a><a href="${root}/about">Visit us</a></nav><small class="sample-note">Fictional shop · AuraKode website sample <a class="sample-back" href="${websiteTemplatesPath}/${kesarSlug}">Back to template</a></small></div></footer>
<script type="application/json" id="kesar-products">${data}</script>
</body></html>`;
}
