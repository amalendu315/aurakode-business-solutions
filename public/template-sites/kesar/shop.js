if (window.self !== window.top) document.body.classList.add("embedded");

const catalog = JSON.parse(
  document.querySelector("#kesar-products").textContent,
);
const params = new URLSearchParams(location.search);
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const shopPath = "/template-sites/kesar-mithai";
const productsBySlug = new Map(catalog.map((item) => [item.slug, item]));
const pickup = document.querySelector("[data-pickup]");
const bag = new Map();

function addBoxes(slug, count) {
  if (productsBySlug.has(slug) && Number.isInteger(count) && count > 0 && count <= 99) {
    bag.set(slug, Math.min(99, (bag.get(slug) ?? 0) + count));
  }
}

for (const entry of (params.get("boxes") ?? "").split(",").slice(0, catalog.length)) {
  const [slug, count] = entry.split(":");
  addBoxes(slug, Number(count));
}
if (pickup && params.has("item")) {
  addBoxes(params.get("item"), params.has("quantity") ? Number(params.get("quantity")) : 1);
}
const giftOccasion = params.get("occasion") ?? "";

function syncBagLinks(occasion) {
  const boxes = [...bag].map(([slug, count]) => `${slug}:${count}`).join(",");
  const count = [...bag.values()].reduce((sum, quantity) => sum + quantity, 0);
  const badge = document.querySelector("[data-bag-count]");
  badge.textContent = count;
  badge.hidden = count === 0;

  for (const link of document.querySelectorAll('a[href^="/template-sites/kesar-mithai"]')) {
    const url = new URL(link.href);
    if (url.pathname !== shopPath && !url.pathname.startsWith(`${shopPath}/`)) continue;
    url.searchParams.delete("boxes");
    url.searchParams.delete("occasion");
    if (boxes) url.searchParams.set("boxes", boxes);
    if (occasion && boxes) url.searchParams.set("occasion", occasion);
    link.href = url.pathname + url.search + url.hash;
  }

  for (const input of document.querySelectorAll("[data-carry-boxes]")) input.value = boxes;
  for (const input of document.querySelectorAll("[data-carry-occasion]")) input.value = occasion;
}

syncBagLinks(giftOccasion);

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
      const matches =
        (category === "all" || product.dataset.category === category) &&
        product.textContent.toLowerCase().includes(query);
      product.hidden = !matches;
      return matches;
    });
    status.textContent = visible.length
      ? `${visible.length} ${visible.length === 1 ? "box" : "boxes"}`
      : "No boxes match. Try another search or category.";
  };

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      category = button.dataset.filter;
      buttons.forEach((candidate) =>
        candidate.setAttribute("aria-pressed", String(candidate === button)),
      );
      filter();
    }),
  );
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

  const updateEstimate = () => {
    const item = productsBySlug.get(selected.value);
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
      const count = Number.isInteger(quantity.valueAsNumber)
        ? quantity.valueAsNumber
        : 1;
      quantity.value = String(
        Math.min(
          99,
          Math.max(1, count + Number(button.dataset.quantityAdjust)),
        ),
      );
      quantity.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  form.addEventListener("input", updateEstimate);
  form.addEventListener("change", updateEstimate);

  updateEstimate();
}

if (pickup) {
  const lines = pickup.querySelector("[data-bag-lines]");
  const empty = pickup.querySelector("[data-bag-empty]");
  const add = pickup.querySelector("[data-bag-add]");
  const status = pickup.querySelector("[data-bag-status]");
  const form = pickup.querySelector("[data-pickup-form]");
  const date = form.elements.namedItem("date");
  const time = form.elements.namedItem("time");
  const occasion = form.elements.namedItem("occasion");
  const confirmation = document.querySelector("[data-confirmation]");
  const summary = confirmation.querySelector("[data-request-details]");
  const submit = form.querySelector('button[type="submit"]');
  const total = () => [...bag].reduce((sum, [slug, count]) => sum + productsBySlug.get(slug).price * count, 0);
  const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });
  date.min = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata", dateStyle: "short" }).format();
  if ([...occasion.options].some(({ value }) => value === giftOccasion)) occasion.value = giftOccasion;

  const renderBag = () => {
    lines.replaceChildren();
    for (const [slug, count] of bag) {
      const item = productsBySlug.get(slug);
      const row = document.createElement("li");
      const photo = document.createElement("img");
      photo.src = `/template-sites/items/${slug}.webp`;
      photo.alt = "";
      const details = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = item.title;
      const price = document.createElement("span");
      price.textContent = `${currency.format(item.price)} per box`;
      details.append(name, price);

      const quantity = document.createElement("input");
      Object.assign(quantity, { type: "number", min: "1", max: "99", step: "1", value: String(count), required: true });
      quantity.setAttribute("aria-label", `Boxes of ${item.title}`);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove-box";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", `Remove ${item.title}`);
      const actions = document.createElement("div");
      actions.className = "bag-actions";
      actions.append(quantity, remove);
      row.append(photo, details, actions);
      lines.append(row);

      quantity.addEventListener("change", () => {
        if (!quantity.validity.valid) {
          quantity.value = String(bag.get(slug));
          return;
        }
        bag.set(slug, quantity.valueAsNumber);
        updateTotal();
      });
      remove.addEventListener("click", () => {
        bag.delete(slug);
        status.textContent = `${item.title} removed.`;
        renderBag();
        (lines.querySelector("button") ?? add.elements.namedItem("item")).focus();
      });
    }
    updateTotal();
  };

  function updateTotal() {
    empty.hidden = bag.size > 0;
    submit.disabled = bag.size === 0;
    pickup.querySelector("[data-bag-total]").textContent = currency.format(total());
    confirmation.hidden = true;
    syncBagLinks(occasion.value);
  }

  add.addEventListener("submit", (event) => {
    event.preventDefault();
    const slug = add.elements.namedItem("item").value;
    if (bag.get(slug) === 99) {
      status.textContent = "This selection already has the maximum of 99 boxes.";
      return;
    }
    addBoxes(slug, 1);
    status.textContent = `${productsBySlug.get(slug).title} added.`;
    renderBag();
  });
  const hideConfirmation = () => { confirmation.hidden = true; };
  form.addEventListener("input", hideConfirmation);
  occasion.addEventListener("change", () => syncBagLinks(occasion.value));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bag.size) return;
    const fields = [
      ["Selection", [...bag].map(([slug, count]) => `${count} × ${productsBySlug.get(slug).title}`).join(", ")],
      ["Pickup date", dateFormat.format(new Date(`${date.value}T00:00:00Z`))],
      ["Time window", time.value],
      ...(occasion.value ? [["Occasion", occasion.value]] : []),
      ["Estimated subtotal", currency.format(total())],
    ];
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
    hideConfirmation();
    date.focus();
  });
  pickup.hidden = false;
  renderBag();
}
