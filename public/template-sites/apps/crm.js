if (window.self !== window.top) document.body.classList.add("embedded");

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const shortDate = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
const isoDate = new Intl.DateTimeFormat("sv-SE", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Kolkata" });
const stages = ["New", "Qualified", "Proposal", "Won"];
const probability = { New: 0.2, Qualified: 0.45, Proposal: 0.7, Won: 1 };
const owners = { Ananya: "AS", Rohan: "RD", Meera: "MB" };
const relative = (days) => isoDate.format(Date.now() + days * 86400000);
const formatDate = (value) => shortDate.format(new Date(value + "T00:00:00Z"));
const today = relative(0);

const fixtures = [
  ["Hillside Foods","Nisha Rao","New","Ananya",24000,0,"Send a catalogue example"],
  ["Meadow Home","Rishav Dey","New","Meera",30000,2,"Confirm scope and page count"],
  ["Summit Wellness","Priya Kapur","New","Rohan",42000,3,"Gather appointment requirements"],
  ["North Bengal Traders","Karan Paul","Qualified","Rohan",48000,1,"Book a discovery call"],
  ["Forest Road Coffee","Tara Roy","Qualified","Ananya",28000,0,"Share the gifting workflow"],
  ["Eastline Systems","Neel Das","Qualified","Meera",74000,4,"Review inventory requirements"],
  ["Orchard Studio","Isha Dutta","Proposal","Meera",36000,0,"Walk through the proposal"],
  ["Cedar Ridge Stay","Sana Mistry","Proposal","Ananya",62000,2,"Review the booking journey"],
  ["Axis Toolworks","Dev Shah","Proposal","Rohan",95000,5,"Confirm approval requirements"],
  ["Cedar Supply Co.","Maya Basu","Won","Rohan",55000,null,""],
  ["Studio North","Ria Pal","Won","Meera",45000,null,""],
];

const views = {
  board: ["Pipeline","Sales pipeline","Manage deals, owners and the next action from one workspace.","Deal stages"],
  deals: ["Deals","All deals","Find a company, review the record and update its next step.","Deal register"],
  followups: ["Follow-ups","Follow-up queue","See the next actions due across your team.","Scheduled follow-ups"],
  activity: ["Activity","Activity history","Review deal changes and follow-up notes from this session.","Activity log"],
};
const qs = (selector) => document.querySelector(selector);
const drawer = qs("[data-drawer]");
const form = qs("[data-deal-form]");
const noteForm = qs("[data-note-form]");
const resetDialog = qs("[data-reset-dialog]");
const data = qs("[data-data]");
const search = qs("[data-search]");
const ownerFilter = qs("[data-owner-filter]");
const nav = [...document.querySelectorAll("[data-view]")];
let deals = [];
let activity = [];
let nextId = 112;
let view = "board";
let activeId = null;
const field = (name) => form.elements.namedItem(name);

function element(tag, text = "", className = "") {
  const result = document.createElement(tag);
  if (text) result.textContent = text;
  if (className) result.className = className;
  return result;
}
function button(text, action, className = "text-button") {
  const result = element("button", text, className);
  result.type = "button";
  result.addEventListener("click", action);
  return result;
}
function avatar(owner) {
  const badge = element("span", owners[owner], "avatar");
  badge.dataset.owner = owner;
  badge.setAttribute("aria-label", owner);
  return badge;
}
function log(deal, description, time = new Date()) {
  activity.unshift({ id: deal.id, company: deal.company, description, time });
}
function restore() {
  deals = fixtures.map(([company, contact, stage, owner, value, due, next], index) => ({
    id: `D-${101 + index}`, company, contact, stage, owner, value, date: due === null ? "" : relative(due), next,
  }));
  activity = [];
  log(deals[3], "Discovery notes added", new Date(Date.now() - 4 * 3600000));
  log(deals[6], "Proposal sent for review", new Date(Date.now() - 140 * 60000));
  log(deals[0], "Deal created from a website enquiry", new Date(Date.now() - 30 * 60000));
  nextId = 112;
}
function dueLabel(deal) {
  if (!deal.date) return "";
  const due = formatDate(deal.date);
  if (deal.date < today) return `Overdue · ${due}`;
  return deal.date === today ? "Due today" : due;
}
function followups(records = deals) {
  return records.filter((deal) => deal.date && deal.stage !== "Won").sort((a, b) => a.date.localeCompare(b.date));
}
function total(records) {
  return records.reduce((sum, deal) => sum + deal.value, 0);
}
function renderMetrics() {
  const open = deals.filter(({ stage }) => stage !== "Won");
  const due = followups().filter((deal) => deal.date <= today).length;
  const won = deals.filter(({ stage }) => stage === "Won");
  const forecast = open.reduce((sum, deal) => sum + deal.value * probability[deal.stage], 0);
  const metrics = [
    ["Open pipeline", money.format(total(open)), `${open.length} active deals`],
    ["Weighted forecast", money.format(forecast), "Based on stage probability"],
    ["Won revenue", money.format(total(won)), `${won.length} closed deals`],
    ["Due follow-ups", String(due), `${followups().length} scheduled`],
  ];
  qs("[data-metrics]").replaceChildren(...metrics.map(([label, value, details]) => {
    const card = element("article", "", "metric");
    card.append(element("small", label), element("strong", value), element("p", details));
    return card;
  }));
  qs("[data-nav-count]").textContent = due ? String(due) : "";
}
function announce(message) {
  qs("[data-notice]").textContent = message;
}
function move(deal, stage) {
  if (!stages.includes(stage) || stage === deal.stage) return;
  const previous = deal.stage;
  deal.stage = stage;
  log(deal, `Moved from ${previous} to ${stage}`);
  announce(`${deal.company} moved to ${stage}.`);
  render();
}
function renderBoard(list) {
  const board = element("div", "", "board");
  let drag = null;
  let suppressClick = false;
  const laneAt = (event) => document.elementFromPoint(event.clientX, event.clientY)?.closest(".lane");

  board.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const card = event.target.closest(".deal");
    const deal = card && deals.find(({ id }) => id === card.dataset.dealId);
    if (deal) drag = { deal, card, x: event.clientX, y: event.clientY, moved: false };
  });
  board.addEventListener("pointermove", (event) => {
    if (!drag || event.buttons !== 1) return;
    if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 7) return;
    if (!drag.moved) {
      drag.moved = true;
      board.setPointerCapture(event.pointerId);
      drag.card.dataset.dragging = "";
    }
    const target = laneAt(event);
    for (const lane of board.querySelectorAll(".lane")) {
      lane.toggleAttribute("data-drop", lane === target && lane.dataset.stage !== drag.deal.stage);
    }
  });
  const finish = (event) => {
    if (!drag) return;
    const { deal, card, moved } = drag;
    drag = null;
    delete card.dataset.dragging;
    for (const lane of board.querySelectorAll("[data-drop]")) delete lane.dataset.drop;
    if (!moved) return;
    suppressClick = true;
    window.setTimeout(() => { suppressClick = false; }, 0);
    const target = event.type === "pointerup" && laneAt(event);
    if (target && board.contains(target)) move(deal, target.dataset.stage);
  };
  board.addEventListener("pointerup", finish);
  board.addEventListener("pointercancel", finish);
  board.addEventListener("pointerleave", () => { if (!drag?.moved) drag = null; });

  for (const stage of stages) {
    const records = list.filter((deal) => deal.stage === stage);
    const lane = element("section", "", "lane");
    lane.dataset.stage = stage;
    const heading = element("header", "", "lane-header");
    const title = element("h3", stage, "lane-title");
    title.append(element("span", String(records.length), "lane-count"));
    heading.append(title, element("span", money.format(total(records)), "lane-value"));
    lane.append(heading);
    if (!records.length) lane.append(element("p", "No deals here", "empty"));

    for (const deal of records) {
      const card = button("", () => { if (!suppressClick) openDeal(deal); }, "deal");
      card.dataset.dealId = deal.id;
      const meta = element("span", "", "deal-bottom");
      meta.append(element("b", money.format(deal.value)), avatar(deal.owner));
      card.append(element("strong", deal.company), element("small", deal.contact || deal.id), meta);
      if (deal.date && deal.stage !== "Won") card.append(element("span", dueLabel(deal), "due-flag"));
      lane.append(card);
    }
    board.append(lane);
  }
  return board;
}
function renderTable(list) {
  const wrap = element("div", "", "table-wrap");
  wrap.tabIndex = 0;
  wrap.setAttribute("aria-label", view === "followups" ? "Follow-up records" : "Deal records");
  const table = element("table", "", "deal-table");
  const header = table.createTHead().insertRow();
  for (const label of ["Company", "Owner", "Stage", view === "followups" ? "Next action" : "Value", "Follow-up", "Action"]) {
    const th = element("th", label); th.scope = "col"; header.append(th);
  }
  const body = table.createTBody();
  for (const deal of list) {
    const row = body.insertRow();
    row.insertCell().append(element("strong", deal.company), element("small", deal.contact || deal.id));
    const owner = element("div", "", "row-person");
    owner.append(avatar(deal.owner), element("span", deal.owner));
    row.insertCell().append(owner);
    row.insertCell().append(element("span", deal.stage, "stage-pill"));
    row.insertCell().textContent = view === "followups" ? deal.next || "Follow up" : money.format(deal.value);
    row.insertCell().textContent = dueLabel(deal) || "—";
    const open = button("Open", () => openDeal(deal), "control");
    open.dataset.dealId = deal.id;
    open.setAttribute("aria-label", `Open ${deal.company}`);
    row.insertCell().append(open);
  }
  wrap.append(table);
  return wrap;
}
function listActivity(entries, includeCompany = true) {
  const list = element("ul", "", "log-list");
  for (const event of entries) {
    const row = element("li", "", "log-row");
    const text = element("div");
    if (includeCompany) text.append(element("strong", event.company));
    text.append(element("p", event.description));
    const when = element("time", new Intl.DateTimeFormat("en-IN", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(event.time));
    when.dateTime = event.time.toISOString();
    row.append(text, when);
    list.append(row);
  }
  return entries.length ? list : element("p", "No activity recorded yet.", "empty");
}
function renderSummary() {
  const due = followups().slice(0, 3);
  const list = element("ul", "", "summary-rows");
  for (const deal of due) {
    const row = element("li", "", "summary-row");
    const copy = element("div");
    copy.append(element("strong", deal.company), element("p", deal.next || "Follow up"), element("small", `${dueLabel(deal)} · ${deal.owner}`));
    const open = button("Open", () => openDeal(deal));
    open.setAttribute("aria-label", `Open ${deal.company} follow-up`);
    row.append(copy, open);
    list.append(row);
  }
  qs("[data-upcoming]").replaceChildren(due.length ? list : element("p", "No upcoming follow-ups.", "empty"));
  qs("[data-recent]").replaceChildren(listActivity(activity.slice(0, 3)));
}
function render() {
  const [crumb, title, subtitle, heading] = views[view];
  qs("[data-breadcrumb]").textContent = crumb;
  qs("[data-title]").textContent = title;
  qs("[data-subtitle]").textContent = subtitle;
  qs("[data-list-title]").textContent = heading;
  qs("[data-records]").hidden = view === "activity";
  qs("[data-summary]").hidden = view !== "board";
  qs("[data-activity]").hidden = view !== "activity";
  for (const item of nav) {
    if (item.dataset.view === view) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  }

  renderMetrics();
  if (view === "activity") qs("[data-log]").replaceChildren(listActivity(activity));
  else {
    const needle = search.value.trim().toLowerCase();
    const candidates = view === "followups" ? followups() : deals;
    const visible = candidates.filter((deal) =>
      (!ownerFilter.value || deal.owner === ownerFilter.value) &&
      `${deal.id} ${deal.company} ${deal.contact}`.toLowerCase().includes(needle));
    qs("[data-result-count]").textContent = `${visible.length} ${visible.length === 1 ? "deal" : "deals"}`;
    const result = view === "board" ? renderBoard(visible)
      : visible.length ? renderTable(visible) : element("p", "No deals match this view.", "empty");
    data.replaceChildren(result);
    if (view === "board") renderSummary();
  }
}
function changeView(next) {
  view = next;
  search.value = "";
  ownerFilter.value = "";
  render();
}
function refreshDrawer(deal) {
  qs("[data-complete]").disabled = !deal.date;
  qs("[data-deal-history]").replaceChildren(listActivity(activity.filter((item) => item.id === deal.id), false));
}
let returnFocus = null;
function openDeal(deal) {
  returnFocus = document.activeElement;
  activeId = deal?.id ?? null;
  qs("#drawer-title").textContent = deal?.company ?? "New deal";
  qs("[data-drawer-reference]").textContent = deal?.id ?? "Sales pipeline";
  qs("[data-save]").textContent = deal ? "Save deal" : "Create deal";
  field("company").value = deal?.company ?? "";
  field("contact").value = deal?.contact ?? "";
  field("value").value = deal?.value ?? "";
  field("owner").value = deal?.owner ?? "Ananya";
  field("stage").value = deal?.stage ?? "New";
  field("due").value = deal?.date ?? "";
  field("next").value = deal?.next ?? "";
  noteForm.reset();
  qs("[data-error]").textContent = "";
  qs("[data-deal-timeline]").hidden = !deal;
  if (deal) refreshDrawer(deal);
  drawer.showModal();
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const company = field("company").value.trim();
  if (!company) {
    qs("[data-error]").textContent = "Enter a company name.";
    field("company").focus();
    return;
  }
  const next = {
    company, contact: field("contact").value.trim(), value: field("value").valueAsNumber,
    owner: field("owner").value, stage: field("stage").value, date: field("due").value, next: field("next").value.trim(),
  };
  const current = deals.find((deal) => deal.id === activeId);
  if (current) {
    const oldStage = current.stage;
    Object.assign(current, next);
    log(current, oldStage === next.stage ? "Deal details updated" : `Moved from ${oldStage} to ${next.stage}`);
  } else {
    const added = { id: `D-${nextId++}`, ...next };
    deals.push(added);
    log(added, "Deal created");
  }
  render();
  announce(`${company} ${current ? "saved" : "added"}.`);
  drawer.close();
});
noteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const deal = deals.find((item) => item.id === activeId);
  const note = noteForm.elements.namedItem("note").value.trim();
  if (!deal || !note) return;
  log(deal, note);
  noteForm.reset();
  refreshDrawer(deal);
  render();
  announce(`Note added to ${deal.company}.`);
});
qs("[data-complete]").addEventListener("click", () => {
  const deal = deals.find((item) => item.id === activeId);
  if (!deal?.date) return;
  log(deal, `Completed follow-up${deal.next ? `: ${deal.next}` : ""}`);
  deal.date = "";
  deal.next = "";
  field("due").value = "";
  field("next").value = "";
  refreshDrawer(deal);
  render();
  announce(`Follow-up completed for ${deal.company}.`);
});
qs("[data-close]").addEventListener("click", () => drawer.close());
drawer.addEventListener("close", () => {
  const target = returnFocus?.isConnected ? returnFocus : [...document.querySelectorAll("[data-deal-id]")].find((item) => item.dataset.dealId === activeId);
  (target ?? qs("[data-new]")).focus();
});
for (const item of nav) item.addEventListener("click", () => changeView(item.dataset.view));
for (const item of document.querySelectorAll("[data-open-view]")) item.addEventListener("click", () => {
  const target = item.dataset.openView;
  changeView(target);
  nav.find((control) => control.dataset.view === target).focus();
});
qs("[data-new]").addEventListener("click", () => openDeal());
qs("[data-reset]").addEventListener("click", () => { resetDialog.returnValue = ""; resetDialog.showModal(); });
resetDialog.addEventListener("close", () => {
  if (resetDialog.returnValue !== "reset") return;
  restore();
  changeView("board");
  announce("Sample data restored.");
});
search.addEventListener("input", render);
ownerFilter.addEventListener("change", render);
for (const name of Object.keys(owners)) {
  ownerFilter.add(new Option(name));
  field("owner").add(new Option(name));
}
for (const stage of stages) field("stage").add(new Option(stage));
restore();
render();
