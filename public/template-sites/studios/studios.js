if (window.self !== window.top) document.body.classList.add("embedded");

const coverage = document.querySelector("[data-coverage]");
if (coverage) {
  const area = coverage.elements.namedItem("area");
  const message = coverage.querySelector("[data-coverage-message]");
  const link = coverage.querySelector("[data-coverage-link]");
  const requestUrl = new URL(link.href);

  area.addEventListener("change", () => {
    message.textContent = "";
    link.hidden = true;
  });
  coverage.addEventListener("submit", (event) => {
    event.preventDefault();
    const supported = area.value && !area.selectedOptions[0].hasAttribute("data-outside");
    link.hidden = !supported;
    if (supported) {
      requestUrl.searchParams.set("area", area.value);
      link.href = requestUrl.href;
      message.textContent = `${area.value} is in the service area.`;
    } else {
      message.textContent = "This location is outside the areas covered by this preview.";
    }
  });
}

const request = document.querySelector("[data-request]");
if (request) {
  const fields = [...request.querySelectorAll("[data-summary-label]")];
  const params = new URLSearchParams(window.location.search);
  for (const name of ["item", "area"]) {
    const field = request.elements.namedItem(name);
    const value = params.get(name);
    if (field && [...field.options].some((option) => option.value === value)) field.value = value;
  }

  const confirmation = document.querySelector("[data-confirmation]");
  const summary = confirmation.querySelector("[data-summary]");
  request.addEventListener("input", () => { confirmation.hidden = true; });
  request.addEventListener("submit", (event) => {
    event.preventDefault();
    summary.replaceChildren();
    for (const field of fields) {
      if (!field.value.trim()) continue;
      const label = document.createElement("dt");
      const value = document.createElement("dd");
      label.textContent = field.dataset.summaryLabel;
      value.textContent = field.selectedOptions?.[0]?.textContent ?? field.value.trim();
      summary.append(label, value);
    }
    confirmation.hidden = false;
    confirmation.querySelector("h2").focus();
  });
  confirmation.querySelector("[data-edit]").addEventListener("click", () => {
    confirmation.hidden = true;
    fields[0].focus();
  });
}
