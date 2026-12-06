if (window.self !== window.top) document.body.classList.add("embedded");

const kind = document.body.dataset.app;
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const currency = (value) => money.format(value);
const jobStages = ["Queued", "Assigned", "In transit", "Delivered"];
const reviewStages = ["Awaiting review", "Revision requested", "Approved"];
const owners = ["Unassigned", "Ananya", "Rohan", "Meera"];
const examples = {
  inventory: [
    { id: "HB-6205", name: "Shielded bearing", location: "Warehouse A", stock: 27, threshold: 10 },
    { id: "HS-040", name: "Hydraulic seal", location: "Warehouse A", stock: 6, threshold: 12 },
    { id: "PT-206", name: "Pillow block housing", location: "Warehouse B", stock: 18, threshold: 8 },
    { id: "BL-M16", name: "Steel socket bolt", location: "Warehouse B", stock: 3, threshold: 25 },
  ],
  operations: [
    { id: "JOB-901", name: "Darjeeling retail delivery", owner: "Unassigned", status: "Queued", due: "Today · 4 pm", note: "Three cartons from warehouse A" },
    { id: "JOB-902", name: "Collect warehouse returns", owner: "Ananya", status: "Assigned", due: "Today · 6 pm", note: "Collect from dispatch counter" },
    { id: "JOB-903", name: "Kalimpong route", owner: "Rohan", status: "In transit", due: "Tomorrow · 10 am", note: "Call at delivery point" },
    { id: "JOB-904", name: "Retail display installation", owner: "Meera", status: "Delivered", due: "Yesterday", note: "" },
  ],
  portal: [
    { id: "RV-501", name: "Homepage concept", version: "Version 2", status: "Awaiting review", excerpt: "Review the revised first screen, updated project headline and prominent enquiry action.", note: "" },
    { id: "RV-502", name: "Product detail layout", version: "Version 1", status: "Awaiting review", excerpt: "Review the product photo, price display and primary add-to-basket interaction on mobile.", note: "" },
    { id: "RV-503", name: "Brand colour palette", version: "Version 2", status: "Approved", excerpt: "A warm neutral foundation paired with a dark evergreen accent.", note: "Palette approved for the launch" },
  ],
  ledger: [
    { id: "TX-01", name: "Orchard Studio", date: "12 Mar", amount: 18000, invoice: "" },
    { id: "TX-02", name: "North Bengal Traders", date: "13 Mar", amount: 24000, invoice: "" },
    { id: "TX-03", name: "Hillside Foods", date: "14 Mar", amount: 12000, invoice: "" },
  ],
};
const invoices = [
  { id: "INV-110", name: "Orchard Studio", amount: 18000 },
  { id: "INV-112", name: "North Bengal Traders", amount: 24000 },
  { id: "INV-114", name: "Hillside Foods", amount: 12000 },
  { id: "INV-116", name: "Meadow Home", amount: 16500 },
];
let records = structuredClone(examples[kind]);
let activity = [];
let view = "workspace";
const controls = document.querySelector("[data-filters]");
const search = controls.querySelector("[data-search]");
const filter = controls.querySelector("[data-filter]");
const dialog = document.querySelector("[data-editor]");
const form = dialog.querySelector("form");
const fields = form.querySelector("[data-fields]");
const error = form.querySelector("[data-error]");
const content = document.querySelector("[data-content]");
const notice = document.querySelector("[data-notification]");
let save = null;

function node(tag, text = "", className = "") {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}
function button(text, action, className = "button secondary table-action") {
  const result = node("button", text, className);
  result.type = "button";
  result.addEventListener("click", action);
  return result;
}
function badges(text) {
  return node("span", text, "badge");
}
function status(record) {
  if (kind === "inventory") return record.stock <= record.threshold ? "Low stock" : "In stock";
  if (kind === "ledger") return record.invoice ? "Matched" : "Unmatched";
  return record.status;
}
const statuses = {
  inventory: ["Low stock", "In stock"], operations: jobStages, portal: reviewStages, ledger: ["Unmatched", "Matched"],
};
filter.append(new Option("All records", ""), ...statuses[kind].map((value) => new Option(value, value)));
filter.parentElement.hidden = false;

function update(message) {
  notice.textContent = message;
  activity.unshift({ message, time: new Date() });
  render();
}
function fieldsFor(inputs) {
  fields.replaceChildren();
  for (const spec of inputs) {
    if (spec.text) {
      fields.append(node("p", spec.text));
      continue;
    }
    const label = node("label", spec.label);
    const input = document.createElement(spec.options ? "select" : spec.multiline ? "textarea" : "input");
    input.name = spec.name;
    input.required = spec.required ?? true;
    if (spec.options) {
      input.append(...spec.options.map((value) => new Option(
        typeof value === "string" ? value : value.label,
        typeof value === "string" ? value : value.value,
      )));
    } else if (!spec.multiline) input.type = spec.type || "text";
    if (spec.maxLength) input.maxLength = spec.maxLength;
    if (spec.min !== undefined) input.min = String(spec.min);
    input.value = String(spec.value ?? "");
    label.append(input);
    fields.append(label);
  }
}
function editor(title, inputs, confirm, submitLabel = "Save changes") {
  dialog.querySelector("h2").textContent = title;
  form.querySelector("[data-submit]").textContent = submitLabel;
  fieldsFor(inputs);
  error.textContent = "";
  save = confirm;
  dialog.showModal();
}
function adjustStock(record) {
  editor("Adjust stock", [
    { label: "SKU", name: "sku", options: records.map((item) => ({ value: item.id, label: `${item.id} · ${item.name} · ${item.stock} on hand` })), value: record?.id ?? records[0].id },
    { label: "Movement", name: "movement", options: ["Receive", "Issue"], value: "Receive" },
    { label: "Units", name: "units", type: "number", min: 1, value: 1 },
    { label: "Reference", name: "note", required: false, maxLength: 90 },
  ], (data) => {
    const item = records.find(({ id }) => id === data.get("sku"));
    const units = Number(data.get("units"));
    const issue = data.get("movement") === "Issue";
    if (issue && units > item.stock) return { error: `Only ${item.stock} units are available for ${item.id}.` };
    item.stock += issue ? -units : units;
    const note = data.get("note").trim();
    return { message: `${units} units ${issue ? "issued from" : "received into"} ${item.id}. ${item.stock} on hand.${note ? ` Reference: ${note}` : ""}` };
  }, "Apply adjustment");
}
function assign(record) {
  if (!record) return;
  editor(`Edit ${record.id}`, [
    { text: `${record.name} · ${record.due}` },
    { label: "Assignee", name: "owner", options: owners, value: record.owner },
    { label: "Status", name: "status", options: jobStages, value: record.status },
    { label: "Dispatch note", name: "note", multiline: true, maxLength: 240, required: false, value: record.note },
  ], (data) => {
    const owner = data.get("owner");
    const nextStatus = data.get("status");
    if (owner === "Unassigned" && nextStatus !== "Queued") return { error: "Choose an assignee to move this job out of the queue." };
    Object.assign(record, { owner, status: nextStatus, note: data.get("note").trim() });
    return { message: `${record.id} · ${nextStatus} · ${owner}.` };
  });
}
function review(record) {
  if (!record) return;
  editor(record.name, [
    { text: `${record.version} · ${record.excerpt}` },
    { label: "Decision", name: "status", options: ["Approved", "Revision requested"], value: record.status === "Revision requested" ? record.status : "Approved" },
    { label: "Review feedback", name: "note", multiline: true, required: false, maxLength: 240, value: record.note },
  ], (data) => {
    const decision = data.get("status");
    const feedback = data.get("note").trim();
    if (decision === "Revision requested" && !feedback) return { error: "Add feedback so the team knows what to revise." };
    Object.assign(record, { status: decision, note: feedback });
    return { message: `${record.name} · ${decision}.${feedback ? ` ${feedback}` : ""}` };
  }, "Save decision");
}
function reconcile(record) {
  if (!record) return;
  const eligible = invoices.filter(({ id }) => !records.some((item) => item.invoice === id));
  editor(`Match ${record.id}`, [
    { text: `Bank credit · ${record.name} · ${currency(record.amount)}` },
    { label: "Invoice", name: "invoice", options: [{ value: "", label: "Choose an invoice" }, ...eligible.map((invoice) => ({ value: invoice.id, label: `${invoice.id} · ${invoice.name} · ${currency(invoice.amount)}` }))], value: "" },
  ], (data) => {
    const invoice = eligible.find(({ id }) => id === data.get("invoice"));
    if (!invoice) return { error: "Choose an unmatched invoice." };
    if (invoice.amount !== record.amount) return { error: `The amounts differ by ${currency(Math.abs(record.amount - invoice.amount))}. Choose an equal amount to match.` };
    record.invoice = invoice.id;
    return { message: `${record.id} matched to ${invoice.id} for ${currency(record.amount)}.` };
  }, "Confirm match");
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = save(new FormData(form));
  if (result.error) {
    error.textContent = result.error;
    return;
  }
  dialog.close();
  update(result.message);
  document.querySelector("[data-primary]").focus();
});
dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());

function table(headers, rows) {
  const frame = node("div", "", "table-wrap");
  frame.tabIndex = 0;
  frame.setAttribute("aria-label", "Workspace records");
  const element = node("table");
  const head = element.createTHead().insertRow();
  for (const title of headers) {
    const th = node("th", title);
    th.scope = "col";
    head.append(th);
  }
  const body = element.createTBody();
  for (const row of rows) {
    const next = body.insertRow();
    for (const value of row) {
      const cell = next.insertCell();
      if (value instanceof Node) cell.append(value);
      else cell.textContent = value;
    }
  }
  frame.append(element);
  return frame;
}
const tabular = {
  inventory: { headers: ["SKU / Item", "Location", "On hand", "Reorder at", "Status", "Action"], row: (x) => [`${x.id} · ${x.name}`, x.location, x.stock, x.threshold, badges(status(x)), button("Adjust", () => adjustStock(x))] },
  operations: { headers: ["Job / Reference", "Due", "Assignee", "Status", "Action"], row: (x) => [`${x.id} · ${x.name}`, x.due, x.owner, badges(status(x)), button("Edit job", () => assign(x))] },
  portal: { headers: ["Deliverable", "Version", "Decision", "Action"], row: (x) => [x.name, x.version, badges(status(x)), button("Open review", () => review(x))] },
  ledger: { headers: ["Bank entry", "Date", "Amount", "Invoice", "Action"], row: (x) => [`${x.id} · ${x.name}`, x.date, currency(x.amount), x.invoice || "Unmatched", x.invoice ? button("Undo match", () => {
    const invoice = x.invoice;
    x.invoice = "";
    update(`Match between ${x.id} and ${invoice} undone.`);
    document.querySelector("[data-primary]").focus();
  }) : button("Match", () => reconcile(x))] },
};
const headings = { inventory: "Stock ledger", operations: "Job queue", portal: "Project deliverables", ledger: "Bank entries" };
const count = (target) => records.filter((record) => status(record) === target).length;
const sum = (items, field) => items.reduce((total, item) => total + item[field], 0);
function metrics() {
  if (kind === "inventory") return [["Tracked SKUs", records.length], ["Units on hand", sum(records, "stock")], ["Low-stock alerts", count("Low stock")]];
  if (kind === "operations") return [["Scheduled jobs", records.length], ["Need assignment", records.filter((x) => x.owner === "Unassigned").length], ["Delivered", count("Delivered")]];
  if (kind === "portal") return [["Awaiting review", count("Awaiting review")], ["Revisions requested", count("Revision requested")], ["Approved", count("Approved")]];
  return [["Bank entries", records.length], ["Unmatched", count("Unmatched")], ["Matched value", currency(sum(records.filter((x) => x.invoice), "amount"))]];
}
function render() {
  const match = search.value.trim().toLowerCase();
  const visible = records.filter((x) => (!filter.value || filter.value === status(x)) && Object.values(x).join(" ").toLowerCase().includes(match));
  const cards = metrics().map(([label, value]) => {
    const card = node("article", "", "metric");
    card.append(node("small", label), node("strong", String(value)));
    return card;
  });
  document.querySelector("[data-metrics]").replaceChildren(...cards);
  document.querySelector("[data-section-title]").textContent = `${headings[kind]} · ${visible.length}`;
  const listing = !visible.length
    ? node("p", "No records match your filters.", "empty")
    : table(tabular[kind].headers, visible.map(tabular[kind].row));
  content.replaceChildren(listing);
  const history = document.querySelector("[data-history]");
  history.replaceChildren(...activity.map(({ message, time }) => {
    const item = node("li");
    item.append(node("strong", message), node("time", time.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })));
    return item;
  }));
  if (!activity.length) history.append(node("li", "Changes you make will appear here."));
  document.querySelector("[data-activity]").hidden = view !== "activity";
  document.querySelector("[data-workspace]").hidden = view !== "workspace";
}
search.addEventListener("input", render);
filter.addEventListener("change", render);
document.querySelectorAll("[data-view]").forEach((control) => control.addEventListener("click", () => {
  view = control.dataset.view;
  document.querySelectorAll("[data-view]").forEach((item) => {
    if (item === control) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  render();
}));
document.querySelector("[data-reset]").addEventListener("click", () => {
  records = structuredClone(examples[kind]);
  activity = [];
  search.value = "";
  filter.value = "";
  notice.textContent = "Sample data restored.";
  render();
});
document.querySelector("[data-primary]").addEventListener("click", () => {
  if (kind === "inventory") adjustStock();
  else if (kind === "operations") assign(records.find((x) => x.owner === "Unassigned") ?? records[0]);
  else if (kind === "portal") review(records.find((x) => x.status !== "Approved") ?? records[0]);
  else {
    const bank = records.find((x) => !x.invoice);
    if (bank) reconcile(bank);
    else notice.textContent = "All bank entries are matched. Undo a match to try another.";
  }
});
render();
