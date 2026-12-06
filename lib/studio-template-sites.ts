import { escape as html } from "./template-site-html";
import { templateSitePath, websiteTemplatesPath, type WebsiteTemplate } from "./website-templates";

export const formaSlug = "forma-interiors";
export const homeworksSlug = "steadfast-home";
type Item = WebsiteTemplate["collection"]["items"][number];

const areas = ["Siliguri", "Matigara", "Bagdogra"];
const projectTypes = ["One room", "Several rooms", "Full home renovation"];

const projectNotes: Record<string, { challenge: string; approach: string; scope: string }> = {
  "garden-apartment": {
    challenge: "The living and dining area needed storage without losing the light from its widest window.",
    approach: "We put the storage on the longest wall and kept the seating low near the glass. Oak, linen and stone supply the texture across both parts of the room.",
    scope: "Living room, dining area and fitted storage",
  },
  "courtyard-house": {
    challenge: "The dining room and courtyard were used separately, even when the family had people over.",
    approach: "A continuous floor finish links the two spaces. Low benches make use of the edges and keep the route from the kitchen clear.",
    scope: "Ground-floor circulation, courtyard edge and seating",
  },
  "sunday-studio": {
    challenge: "One room needed to work as a study during the day and give overnight guests a little privacy.",
    approach: "A sliding partition closes off the sleeping area. The wall-mounted desk folds away when the room is used for meals.",
    scope: "Compact apartment, joinery and furniture layout",
  },
};

const tradeNotes: Record<string, { work: string; preparation: string }> = {
  carpentry: { work: "Shelving, fitted storage, worktops and repairs to existing cabinets.", preparation: "A photo of the wall or cabinet and an approximate width are enough for an initial conversation. Measurements are checked on site." },
  "room-renovations": { work: "Preparation, removal, fitting and finishing for kitchens, offices and utility rooms.", preparation: "Describe the room, what you want to keep and when the property will be available for a visit." },
  maintenance: { work: "Small property repairs that can be grouped into one scheduled visit.", preparation: "Make a short list of the jobs and let us know which are urgent. The team can ask for photos when they follow up." },
};

function optionList(values: string[]) {
  return values.map((value) => `<option value="${html(value)}">${html(value)}</option>`).join("");
}

function pageHeading(label: string, title: string, description: string) {
  return `<header class="page-heading"><p class="label">${html(label)}</p><h1>${html(title)}</h1><p>${html(description)}</p></header>`;
}

function confirmation(title: string, note: string) {
  return `<section class="confirmation" data-confirmation aria-labelledby="review-title" hidden>
    <h2 id="review-title" tabindex="-1">${html(title)}</h2><dl data-summary></dl><p>${html(note)}</p>
    <button class="button outline" type="button" data-edit>Edit details</button>
  </section>`;
}

function formaProjects(root: string, items: Item[]) {
  return `<div class="project-grid">${items.map((item) => `<article><a class="project-card" href="${root}/projects/${item.slug}">
    <img src="/template-sites/items/${item.slug}.webp" alt="" loading="lazy">
    <p class="label">${html(item.category)}</p>
    <h2>${html(item.title)}</h2><p>${html(item.summary)}</p><span class="text-link">Read case study <span aria-hidden="true">↗</span></span>
  </a></article>`).join("")}</div>`;
}

function formaHome(root: string, items: Item[]) {
  return `<section class="forma-opening wrap">
    <div class="forma-title"><div><p class="label">Forma Interiors · Residential design</p><h1>Rooms that work for the way you live.</h1></div>
      <div><p>We design rooms, apartments and family homes. Start with the portfolio to see the decisions behind each space.</p><div class="actions"><a class="button" href="${root}/projects">View projects</a><a class="text-link" href="${root}/project-brief">Start a project ↗</a></div></div>
    </div>
    <figure class="forma-feature"><img src="/template-sites/forma-interiors.webp" alt="A living room with a linen sofa, oak finishes and light from a tall window" fetchpriority="high"><figcaption><a href="${root}/projects/garden-apartment">The Garden Apartment ↗</a><span>Living and dining</span></figcaption></figure>
  </section>
  <section class="wrap section" aria-labelledby="forma-projects"><div class="section-row"><h2 id="forma-projects">Selected projects</h2><a class="text-link" href="${root}/projects">See the portfolio ↗</a></div>${formaProjects(root, items)}</section>
  <section class="wrap studio-note"><div><p class="label">Working with Forma</p><h2>Start with what needs to change.</h2><p>A floor plan helps, but a few photos and an idea of how you use the room are enough to begin.</p></div><a class="button outline" href="${root}/about">How we work</a></section>`;
}

function formaCase(root: string, item: Item) {
  const notes = projectNotes[item.slug];
  return `<article class="wrap inner">
    <a class="text-link crumb" href="${root}/projects">← All projects</a>
    ${pageHeading(item.category, item.title, item.summary)}
    <figure class="case-image"><img src="/template-sites/items/${item.slug}.webp" alt="${html(item.title)} interior concept" fetchpriority="high"></figure>
    <div class="detail-layout case-detail">
      <div><h2>What needed to change</h2><p>${html(notes.challenge)}</p><h2>How we approached it</h2><p>${html(notes.approach)}</p></div>
      <aside class="note"><h2>Project scope</h2><p>${html(notes.scope)}</p><p>Concept project</p><a class="button outline" href="${root}/project-brief?item=${item.slug}">Discuss a similar project</a></aside>
    </div>
  </article>`;
}

function formaStudio(root: string) {
  return `<div class="wrap inner">
    ${pageHeading("The studio", "A small residential design practice.", "We take on room refreshes, renovations and full-home layouts, with drawings and material choices you can discuss with your contractor.")}
    <div class="detail-layout"><ol class="process"><li><h2>Tell us how you use the space</h2><p>We talk through what already works, what gets in the way and what you want to keep.</p></li><li><h2>Review a layout together</h2><p>We agree on how the room should work before choosing finishes or furniture.</p></li><li><h2>Agree on what to hand over</h2><p>After the layout review, we confirm the drawings, specifications and sourcing notes your project needs.</p></li></ol>
    <aside class="note"><h2>Before the first call</h2><p>Photos, a floor plan if you have one, and a rough budget help us discuss a suitable scope.</p><a class="button outline" href="${root}/project-brief">Start a project brief</a></aside></div>
  </div>`;
}

function formaBrief(items: Item[]) {
  return `<div class="wrap inner">${pageHeading("Project enquiries", "Tell us about your space.", "Share the room, a rough budget and when you’d like to start.")}
    <div class="detail-layout">
      <form method="dialog" class="enquiry-form" data-request>
        <label>Type of project<select name="scope" required data-summary-label="Project type"><option value="">Choose a project type</option>${optionList(projectTypes)}</select></label>
        <label>Budget range<select name="budget" required data-summary-label="Budget range"><option value="">Choose a range</option>${optionList(["Under ₹2 lakh", "₹2–5 lakh", "₹5–10 lakh", "Over ₹10 lakh", "Still exploring"])}</select></label>
        <label>When would you like to start?<select name="timing" required data-summary-label="Timing"><option value="">Choose a timeframe</option>${optionList(["Within a month", "In 1–3 months", "In 3–6 months", "No date yet"])}</select></label>
        <label>Portfolio reference <span>(optional)</span><select name="item" data-summary-label="Portfolio reference"><option value="">No project selected</option>${items.map((item) => `<option value="${item.slug}">${html(item.title)}</option>`).join("")}</select></label>
        <label>What would you like to change? <span>(optional)</span><textarea name="details" rows="3" maxlength="280" data-summary-label="Notes"></textarea></label>
        <button type="submit" class="button">Review project brief</button>
      </form>
      <aside class="note"><h2>Helpful to have</h2><p>A couple of photos, your rough measurements, and the furniture or finishes you’d like to keep.</p></aside>
    </div>
    ${confirmation("Your project brief", "This sample stays in your browser. It won’t send an enquiry.")}
  </div>`;
}

function tradeServices(root: string, items: Item[]) {
  return `<ul class="trade-services">${items.map((item) => `<li><a href="${root}/services/${item.slug}">
    <div><h2>${html(item.title)}</h2><p>${html(item.summary)}</p></div><span aria-hidden="true">↗</span>
  </a></li>`).join("")}</ul>`;
}

function coverage(root: string) {
  return `<section class="wrap coverage" id="coverage">
    <div><p class="label">Where we work</p><h2>Check your area</h2><p>We schedule visits in Siliguri, Matigara and Bagdogra.</p></div>
    <form method="dialog" data-coverage>
      <label>Area<select name="area" required><option value="">Choose an area</option>${optionList(areas)}<option value="outside" data-outside>Somewhere else</option></select></label>
      <button type="submit" class="button">Check coverage</button>
      <p role="status" data-coverage-message></p>
      <a class="text-link" href="${root}/request-quote" data-coverage-link hidden>Request a site visit ↗</a>
    </form>
  </section>`;
}

function tradeHome(root: string, items: Item[]) {
  return `<section class="trade-opening"><div class="wrap trade-title">
    <div><p class="label">Carpentry, renovations and repairs · Siliguri</p><h1>Get the small jobs done. Plan the bigger ones.</h1>
      <p>Tell us what needs fixing or fitting. We’ll arrange a visit to see the job before we put a quote together.</p>
      <div class="actions"><a class="button" href="${root}/request-quote">Request a site visit</a><a class="text-link" href="#coverage">Check your area</a></div>
    </div>
    <figure><img src="/template-sites/steadfast-home.webp" alt="A carpenter fitting a cabinet on site" fetchpriority="high"></figure>
  </div></section>
  <section class="wrap section trade-overview"><div><p class="label">Services</p><h2>What needs doing?</h2></div>${tradeServices(root, items)}</section>
  ${coverage(root)}
  <section class="wrap studio-note"><div><h2>What happens after you enquire?</h2><p>We check the job and access, agree on a visit, then put the labour and materials into a written quote.</p></div><a class="button outline" href="${root}/about">See how we work</a></section>`;
}

function tradeCase(root: string, item: Item) {
  const notes = tradeNotes[item.slug];
  return `<section class="wrap inner">
    <a class="text-link crumb" href="${root}/services">← All services</a>
    ${pageHeading("Services", item.title, item.summary)}
    <div class="detail-layout">
      <article class="service-detail"><h2>What we cover</h2><p>${html(notes.work)}</p><h2>What to have ready</h2><p>${html(notes.preparation)}</p></article>
      <aside class="note"><h2>Get a written quote</h2><p>${html(item.details)}</p><a class="button" href="${root}/request-quote?item=${item.slug}">Request a site visit</a></aside>
    </div>
  </section>`;
}

function tradeAbout(root: string) {
  return `<div class="wrap inner">
    ${pageHeading("About Steadfast", "How a job gets booked.", "We arrange home and small commercial work in Siliguri and nearby areas.")}
    <div class="detail-layout"><ol class="process"><li><h2>Tell us what needs doing</h2><p>Choose a service and the property area. A short job description helps us plan the visit.</p></li><li><h2>Arrange a site visit</h2><p>We confirm a time and check measurements, access and what can be repaired.</p></li><li><h2>Review the quote</h2><p>Check the labour and materials before deciding whether you want to go ahead.</p></li></ol>
    <aside class="note"><h2>Working hours</h2><p>Monday to Saturday<br>Scheduled site visits</p><a class="button outline" href="${root}/request-quote">Request a site visit</a></aside></div>
    ${coverage(root)}
  </div>`;
}

function tradeQuote(items: Item[]) {
  return `<div class="wrap inner">
    ${pageHeading("Quote enquiries", "Request a site visit.", "Tell us where the job is and what you need done. The quote comes after someone has checked the job.")}
    <div class="detail-layout"><form method="dialog" class="enquiry-form" data-request>
      <label>Service<select name="item" required data-summary-label="Service"><option value="">Choose a service</option>${items.map((item) => `<option value="${item.slug}">${html(item.title)}</option>`).join("")}</select></label>
      <label>Property area<select name="area" required data-summary-label="Property area"><option value="">Choose an area</option>${optionList(areas)}</select></label>
      <label>Property type<select name="property" required data-summary-label="Property type"><option value="">Choose a property type</option>${optionList(["Home", "Shop or office", "Managed property"])}</select></label>
      <label>Preferred visit window<select name="window" required data-summary-label="Preferred visit window"><option value="">Choose a window</option>${optionList(["Morning", "Afternoon", "Either works"])}</select></label>
      <label>What needs doing? <span>(optional)</span><textarea name="details" rows="3" maxlength="280" data-summary-label="Job notes"></textarea></label>
      <button type="submit" class="button">Review visit request</button>
    </form><aside class="note"><h2>Before the visit</h2><p>Make a list of the jobs and take a couple of photos if you can. A visit time is arranged separately.</p></aside></div>
    ${confirmation("Your site-visit request", "This sample doesn’t send the request or schedule a visit.")}
  </div>`;
}

export function studioTemplateDocument(template: WebsiteTemplate, pages: string[]) {
  const isForma = template.slug === formaSlug;
  const root = templateSitePath(template.slug);
  const { collection, action } = template;
  const [section, id] = pages;
  let content: string;
  let title: string;

  if (!section) {
    title = isForma ? "Residential interiors" : "Carpentry, renovations and repairs";
    content = isForma ? formaHome(root, collection.items) : tradeHome(root, collection.items);
  } else if (section === collection.slug && pages.length === 1) {
    title = isForma ? "Portfolio" : "Services";
    content = `<section class="wrap inner">${pageHeading(template.name, title, isForma ? "Three residential concepts and the design choices behind them." : "See what’s included before you request a visit.")}${isForma ? formaProjects(root, collection.items) : tradeServices(root, collection.items)}</section>`;
  } else if (section === collection.slug && pages.length === 2) {
    const item = collection.items.find((entry) => entry.slug === id);
    if (!item) return null;
    title = item.title;
    content = isForma ? formaCase(root, item) : tradeCase(root, item);
  } else if (section === "about" && pages.length === 1) {
    title = isForma ? "The studio" : "About";
    content = isForma ? formaStudio(root) : tradeAbout(root);
  } else if (section === action.slug && pages.length === 1) {
    title = isForma ? "Project brief" : "Request a site visit";
    content = isForma ? formaBrief(collection.items) : tradeQuote(collection.items);
  } else {
    return null;
  }

  const nav = [[collection.slug, isForma ? "Projects" : "Services"], ["about", isForma ? "The studio" : "How we work"]];
  const wordmark = isForma ? "Forma<span>Interiors</span>" : "Steadfast<span>Homeworks</span>";
  return `<!doctype html>
<html lang="en-IN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow">
<title>${html(title)} | ${html(template.name)}</title>
<link rel="stylesheet" href="/template-sites/studios/studios.css"><script defer src="/template-sites/studios/studios.js"></script>
</head><body data-site="${isForma ? "forma" : "homeworks"}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap header-row">
<a class="brand" href="${root}" aria-label="${html(template.name)} home">${wordmark}</a>
<nav aria-label="Main navigation">${nav.map(([path, label]) => `<a href="${root}/${path}"${section === path ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
<a class="button compact" href="${root}/${action.slug}">${isForma ? "Start a project" : "Request a visit"}</a>
</div></header>
<main id="main">${content}</main>
<footer class="site-footer"><div class="wrap footer-row">
<div><a class="brand" href="${root}">${wordmark}</a><p>${isForma ? "Residential interior design" : "Repairs, carpentry and renovations · Siliguri"}</p></div>
<nav aria-label="Footer navigation"><a href="${root}/${collection.slug}">${isForma ? "Projects" : "Services"}</a><a href="${root}/${action.slug}">${isForma ? "Project enquiries" : "Site visit enquiries"}</a></nav>
<small>Fictional business · AuraKode website sample <a class="sample-back" href="${websiteTemplatesPath}/${template.slug}">Back to template</a></small>
</div></footer>
</body></html>`;
}
