if (window.self !== window.top) document.body.classList.add("embedded");

const products = JSON.parse(document.querySelector("#site-products").textContent);
const url = new URL(window.location.href);
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const compact = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
const validProduct = (id) => products.find((product) => product.slug === id);

const filters = document.querySelector("[data-filters]");
if (filters) {
  const search = filters.querySelector("[data-search]");
  const category = filters.querySelector("[data-category-filter]");
  const sort = filters.querySelector("[data-sort]");
  const catalogue = document.querySelector("[data-catalogue]");
  const listings = [...document.querySelectorAll("[data-listing]")];
  const update = () => {
    const query = search.value.trim().toLowerCase();
    const visible = listings.filter((listing) => {
      const text = listing.textContent.toLowerCase();
      const matched = !query || text.includes(query) || (compact(query) && compact(text).includes(compact(query)));
      listing.hidden = !(matched && (!category.value || category.value === listing.dataset.category));
      return !listing.hidden;
    });
    document.querySelector("[data-results]").textContent = visible.length
      ? `${visible.length} ${visible.length === 1 ? "result" : "results"}`
      : "No matches. Try another search or category.";
  };
  search.addEventListener("input", update);
  category.addEventListener("change", update);
  if (url.searchParams.has("q")) {
    search.value = url.searchParams.get("q");
    update();
  }
  sort?.addEventListener("change", () => {
    const arranged = [...listings];
    if (sort.value !== "featured") {
      const direction = sort.value === "asc" ? 1 : -1;
      arranged.sort((a, b) => direction * (Number(a.dataset.price) - Number(b.dataset.price)));
    }
    catalogue.append(...arranged);
    update();
  });
}

const cart = new Map();
for (const entry of (url.searchParams.get("cart") ?? "").split(",")) {
  const [id, rawQuantity] = entry.split(":");
  const quantity = Number(rawQuantity);
  if (validProduct(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= 99) {
    cart.set(id, quantity);
  }
}

const cartPanel = document.querySelector("[data-cart]");
const initialItem = url.searchParams.get("item");
if (cartPanel && validProduct(initialItem)) {
  cart.set(initialItem, Math.min(99, (cart.get(initialItem) ?? 0) + 1));
}

function syncLinks() {
  const state = [...cart].map(([id, count]) => `${id}:${count}`).join(",");
  for (const link of document.querySelectorAll('a[href^="/template-sites/"]')) {
    const target = new URL(link.href);
    const selected = link.dataset.addItem;
    if (selected && validProduct(selected)) {
      const nextBasket = new Map(cart);
      nextBasket.set(selected, Math.min(99, (nextBasket.get(selected) ?? 0) + 1));
      target.searchParams.delete("item");
      target.searchParams.set("cart", [...nextBasket].map(([id, count]) => `${id}:${count}`).join(","));
    } else if (state) target.searchParams.set("cart", state);
    else target.searchParams.delete("cart");
    link.href = target.href;
  }

  if (cartPanel) {
    url.searchParams.delete("item");
    if (state) url.searchParams.set("cart", state);
    else url.searchParams.delete("cart");
    try {
      history.replaceState(null, "", url);
    } catch {
      // The embedded preview can still carry the basket in its navigation links.
    }
  }
}

if (cart.size || cartPanel || document.querySelector("[data-add-item]")) syncLinks();

if (cartPanel) {
  const lines = cartPanel.querySelector("[data-cart-lines]");
  const total = cartPanel.querySelector("[data-total]");
  const checkout = cartPanel.querySelector("[data-checkout]");
  let amount = 0;
  const render = () => {
    lines.replaceChildren();
    amount = 0;
    for (const [id, count] of cart) {
      const item = validProduct(id);
      amount += item.price * count;
      const row = document.createElement("div");
      row.className = "cart-row";

      const name = document.createElement("strong");
      name.textContent = item.title;
      const cost = document.createElement("span");
      cost.textContent = money.format(item.price * count);

      const label = document.createElement("label");
      label.textContent = "Quantity ";
      const quantity = document.createElement("input");
      quantity.type = "number";
      quantity.min = "1";
      quantity.max = "99";
      quantity.value = String(count);
      quantity.setAttribute("aria-label", `Quantity for ${item.title}`);
      const updateQuantity = () => {
        const next = quantity.valueAsNumber;
        if (!Number.isInteger(next) || next < 1 || next > 99) return;
        cart.set(id, next);
        syncLinks();
        cost.textContent = money.format(item.price * next);
        amount = [...cart].reduce((sum, [key, units]) => sum + validProduct(key).price * units, 0);
        total.textContent = `Subtotal ${money.format(amount)}`;
        checkout.querySelector("output").textContent = "";
      };
      quantity.addEventListener("input", updateQuantity);
      quantity.addEventListener("change", () => {
        if (!quantity.validity.valid || !quantity.value) quantity.value = String(cart.get(id));
        updateQuantity();
      });
      label.append(quantity);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", `Remove ${item.title}`);
      remove.addEventListener("click", () => {
        cart.delete(id);
        syncLinks();
        render();
        checkout.querySelector("output").textContent = "";
        (lines.querySelector("button") ?? document.querySelector("a.crumb")).focus();
      });
      row.append(name, label, cost, remove);
      lines.append(row);
    }
    total.textContent = cart.size ? `Subtotal ${money.format(amount)}` : "Your basket is empty.";
    checkout.hidden = cart.size === 0;
  };
  checkout.addEventListener("change", () => { checkout.querySelector("output").textContent = ""; });
  checkout.addEventListener("submit", (event) => {
    event.preventDefault();
    const choices = [...checkout.querySelectorAll("select")].map((field) => field.value);
    checkout.querySelector("output").textContent = `Sample order ready · ${money.format(amount)} · ${choices.join(" · ")}. No payment was taken.`;
  });
  render();
}

const workflow = document.querySelector("[data-workflow]");
if (workflow) {
  const mode = workflow.dataset.workflow;
  const field = (name) => workflow.elements.namedItem(name);
  const output = workflow.querySelector("output");
  if (field("item") && validProduct(initialItem)) field("item").value = initialItem;
  for (const name of ["start", "end", "quantity"]) {
    const input = field(name);
    const value = url.searchParams.get(name);
    if (!input || !value) continue;
    if (input.type === "date" && /^\d{4}-\d{2}-\d{2}$/.test(value)) input.value = value;
    if (input.type === "number" && Number.isInteger(Number(value)) && Number(value) >= Number(input.min) && Number(value) <= Number(input.max)) input.value = value;
  }

  workflow.addEventListener("change", () => { output.textContent = ""; });
  workflow.addEventListener("submit", (event) => {
    event.preventDefault();
    const item = validProduct(field("item")?.value);
    const option = field("option")?.value;
    const count = field("quantity")?.valueAsNumber;
    const start = field("start");
    const end = field("end");
    if (mode === "stay") {
      const nights = (end.valueAsNumber - start.valueAsNumber) / 86400000;
      if (!Number.isInteger(nights) || nights <= 0) {
        output.textContent = "Choose a check-out date after check-in.";
        return;
      }
      output.textContent = `${item.title} · ${nights} ${nights === 1 ? "night" : "nights"} · ${count} ${count === 1 ? "guest" : "guests"} · ${money.format(item.price * nights)}. Sample rate only.`;
      return;
    }
    const details = [item?.title, start?.value, count && `Quantity: ${count}`, option];
    if (mode === "trip") details.push(money.format(item.price * count));
    output.textContent = `Sample request ready · ${details.filter(Boolean).join(" · ")}. Nothing was sent.`;
  });
}

const coverage = document.querySelector("[data-coverage]");
if (coverage) {
  const area = coverage.elements.namedItem("area");
  const result = coverage.querySelector("output");
  const link = coverage.querySelector("[data-coverage-link]");
  area.addEventListener("change", () => { result.textContent = ""; link.hidden = true; });
  coverage.addEventListener("submit", (event) => {
    event.preventDefault();
    const covered = ["Siliguri", "Matigara"].includes(area.value);
    link.hidden = !covered;
    result.textContent = covered ? `${area.value} is in the sample service area.` : "This location is outside the sample service area.";
  });
}

const finder = document.querySelector("[data-course-finder]");
if (finder) {
  const interest = finder.elements.namedItem("interest");
  const link = finder.querySelector("[data-course-link]");
  interest.addEventListener("change", () => { link.hidden = true; });
  finder.addEventListener("submit", (event) => {
    event.preventDefault();
    link.href = interest.value;
    link.hidden = false;
    link.focus();
  });
}
