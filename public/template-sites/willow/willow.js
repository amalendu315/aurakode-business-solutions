if (window.self !== window.top) document.body.classList.add("embedded");

const booking = document.querySelector("[data-booking]");
if (booking) {
  const item = booking.elements.namedItem("item");
  const start = booking.elements.namedItem("start");
  const slot = booking.elements.namedItem("slot");
  const confirmation = document.querySelector("[data-confirmation]");
  const summary = confirmation.querySelector("[data-summary]");
  const query = new URLSearchParams(window.location.search);
  const dateLabel = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format();
  start.min = today;

  const initialAppointment = query.get("item");
  if ([...item.options].some((option) => option.value === initialAppointment)) item.value = initialAppointment;
  const initialDate = query.get("start");
  if (initialDate && /^\d{4}-\d{2}-\d{2}$/.test(initialDate)) start.value = initialDate;
  const validateDate = () => {
    const sunday = start.value && new Date(`${start.value}T00:00:00Z`).getUTCDay() === 0;
    start.setCustomValidity(sunday ? "Willow is closed on Sundays. Choose Monday to Saturday." : "");
  };
  validateDate();

  booking.addEventListener("input", () => {
    validateDate();
    confirmation.hidden = true;
  });
  booking.addEventListener("submit", (event) => {
    event.preventDefault();
    const choices = [
      ["Visit", item.selectedOptions[0].textContent],
      ["Preferred date", dateLabel.format(new Date(`${start.value}T00:00:00Z`))],
      ["Preferred time", slot.value],
    ];
    summary.replaceChildren();
    for (const [label, value] of choices) {
      const key = document.createElement("dt");
      const description = document.createElement("dd");
      key.textContent = label;
      description.textContent = value;
      summary.append(key, description);
    }
    confirmation.hidden = false;
    confirmation.querySelector("h2").focus();
  });
  confirmation.querySelector("[data-edit]").addEventListener("click", () => {
    confirmation.hidden = true;
    start.focus();
  });
}
