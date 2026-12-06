if (window.self !== window.top) document.body.classList.add("embedded");

const catalog = JSON.parse(document.querySelector("#kesar-products").textContent);
const params = new URLSearchParams(location.search);
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

const menu = document.querySelector("[data-menu-controls]");
if (menu) {
  const buttons = [...menu.querySelectorAll("[data-filter]")];
  const search = menu.querySelector("[data-menu-search]");
  const products = [...document.querySelectorAll("[data-product]")];
  const status = document.querySelector("[data-menu-results]");
  let category = "all";

  const filter = () => {
    const query = search.value.trim().toLowerCase();
    const visible = products.filter((product) => {
      const matches = (category === "all" || product.dataset.category === category) &&
        product.textContent.toLowerCase().includes(query);
      product.hidden = !matches;
      return matches;
    });
    status.textContent = visible.length ? `${visible.length} ${visible.length === 1 ? "box" : "boxes"}` : "No boxes match. Try another search or category.";
  };

  buttons.forEach((button) => button.addEventListener("click", () => {
    category = button.dataset.filter;
    buttons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
    filter();
  }));
  search.addEventListener("input", filter);
  menu.hidden = false;
}

for (const form of document.querySelectorAll("[data-order]")) {
  const selected = form.elements.namedItem("item");
  const quantity = form.elements.namedItem("quantity");
  const name = form.querySelector("[data-summary-name]");
  const unit = form.querySelector("[data-unit-price]");
  const estimate = form.querySelector("[data-estimate]");
  const decrement = form.querySelector('[data-quantity-adjust="-1"]');
  const increment = form.querySelector('[data-quantity-adjust="1"]');
  const product = () => catalog.find(({ slug }) => slug === selected.value);

  const updateEstimate = () => {
    const item = product();
    const count = quantity.valueAsNumber;
    const invalid = !Number.isInteger(count) || count < 1 || count > 99;
    name.textContent = item.title;
    unit.textContent = `${currency.format(item.price)} per box`;
    estimate.textContent = invalid ? "—" : currency.format(item.price * count);
    decrement.disabled = !invalid && count === 1;
    increment.disabled = !invalid && count === 99;
  };

  for (const button of [decrement, increment]) {
    button.addEventListener("click", () => {
      const count = Number.isInteger(quantity.valueAsNumber) ? quantity.valueAsNumber : 1;
      quantity.value = String(Math.min(99, Math.max(1, count + Number(button.dataset.quantityAdjust))));
      quantity.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  form.addEventListener("input", updateEstimate);
  form.addEventListener("change", updateEstimate);

  if (form.hasAttribute("data-pickup")) {
    const date = form.elements.namedItem("date");
    const time = form.elements.namedItem("time");
    const occasion = form.elements.namedItem("occasion");
    const confirmation = document.querySelector("[data-confirmation]");
    const summary = confirmation.querySelector("[data-request-details]");
    const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });
    date.min = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format();

    if (catalog.some(({ slug }) => slug === params.get("item"))) selected.value = params.get("item");
    const initialCount = Number(params.get("quantity"));
    if (Number.isInteger(initialCount) && initialCount > 0 && initialCount <= 99) quantity.value = String(initialCount);
    if ([...occasion.options].some(({ value }) => value === params.get("occasion"))) occasion.value = params.get("occasion");

    form.addEventListener("input", () => { confirmation.hidden = true; });
    form.addEventListener("change", () => { confirmation.hidden = true; });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const item = product();
      const count = quantity.valueAsNumber;
      const fields = [
        ["Selection", item.title],
        ["Boxes", String(count)],
        ["Pickup date", dateFormat.format(new Date(`${date.value}T00:00:00Z`))],
        ["Time window", time.value],
      ];
      if (occasion.value) fields.push(["Occasion", occasion.value]);
      fields.push(["Estimated subtotal", currency.format(item.price * count)]);

      summary.replaceChildren();
      for (const [label, value] of fields) {
        const key = document.createElement("dt");
        const definition = document.createElement("dd");
        key.textContent = label;
        definition.textContent = value;
        summary.append(key, definition);
      }
      confirmation.hidden = false;
      const title = confirmation.querySelector("h2");
      title.tabIndex = -1;
      title.focus();
    });
    confirmation.querySelector("[data-edit]").addEventListener("click", () => {
      confirmation.hidden = true;
      date.focus();
    });
  }
  updateEstimate();
}

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("revealed");
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.15 });
  document.querySelectorAll("[data-reveal]").forEach((element) => reveal.observe(element));
}
