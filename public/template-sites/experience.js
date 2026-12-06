(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)");

  for (const experience of document.querySelectorAll("[data-experience]")) {
    const tabList = experience.querySelector("[data-scene-tabs]");
    const tabs = [...tabList.querySelectorAll("button")];
    const panels = [...experience.querySelectorAll("[data-scene]")];
    tabList.setAttribute("role", "tablist");
    tabList.hidden = false;

    const select = (active, moveFocus = false) => {
      tabs.forEach((tab, index) => {
        const selected = index === active;
        tab.tabIndex = selected ? 0 : -1;
        tab.setAttribute("aria-selected", String(selected));
        panels[index].hidden = !selected;
      });
      if (!reduced.matches && moveFocus) {
        panels[active].animate(
          [{ opacity: 0.55, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 280, easing: "cubic-bezier(.2,.7,.25,1)" },
        );
      }
    };

    tabs.forEach((tab, index) => {
      tab.setAttribute("role", "tab");
      panels[index].setAttribute("role", "tabpanel");
      panels[index].setAttribute("aria-labelledby", tab.id);
      tab.addEventListener("click", () => select(index, true));
      tab.addEventListener("keydown", (event) => {
        const targets = {
          ArrowLeft: (index + tabs.length - 1) % tabs.length,
          ArrowRight: (index + 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
        };
        const next = targets[event.key];
        if (typeof next !== "number") return;
        event.preventDefault();
        select(next, true);
        tabs[next].focus();
      });
    });
    select(0);
  }

  const compare = document.querySelector("[data-compare]");
  if (compare) {
    const choices = [...document.querySelectorAll("[data-compare-choice]")];
    const grid = compare.querySelector("[data-compare-grid]");
    const hint = compare.querySelector("[data-compare-hint]");
    const data = JSON.parse(document.querySelector("#site-products").textContent);
    const format = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

    const update = () => {
      const selected = choices.filter((choice) => choice.checked);
      compare.hidden = selected.length === 0;
      hint.textContent = selected.length === 1 ? "Choose one more item for a side-by-side comparison." : `${selected.length} selected`;
      grid.replaceChildren();
      for (const choice of selected) {
        const item = data.find(({ slug }) => slug === choice.value);
        const card = document.createElement("article");
        const title = document.createElement("h3");
        title.textContent = item.title;
        card.append(title);
        const list = document.createElement("ul");
        for (const value of item.facts) {
          const row = document.createElement("li");
          row.textContent = value;
          list.append(row);
        }
        card.append(list);
        if (item.price !== undefined) {
          const price = document.createElement("strong");
          price.textContent = format.format(item.price);
          card.append(price);
        }
        const detail = choice.closest("article").querySelector("h2 a");
        const link = document.createElement("a");
        link.href = detail.href;
        link.textContent = "Open details";
        card.append(link);
        grid.append(card);
      }
    };

    for (const choice of choices) {
      choice.closest("label").hidden = false;
      choice.addEventListener("change", update);
    }
    update();
  }

  if ("IntersectionObserver" in window && !reduced.matches) {
    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("has-entered");
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0.13 });
    for (const element of document.querySelectorAll("[data-motion]")) reveal.observe(element);
  }

  const progress = document.querySelector(".reading-progress");
  if (progress) {
    let pending = false;
    const update = () => {
      const track = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${track > 0 ? window.scrollY / track : 0})`;
      pending = false;
    };
    const schedule = () => {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
  }

  const hero = document.querySelector(".brand-hero");
  if (hero && canTilt.matches && !reduced.matches) {
    hero.addEventListener("pointermove", (event) => {
      if (reduced.matches || event.pointerType !== "mouse") return;
      const box = hero.getBoundingClientRect();
      hero.style.setProperty("--shift-x", `${((event.clientX - box.left) / box.width - 0.5) * 16}px`);
      hero.style.setProperty("--shift-y", `${((event.clientY - box.top) / box.height - 0.5) * 14}px`);
    });
    hero.addEventListener("pointerleave", () => {
      hero.style.removeProperty("--shift-x");
      hero.style.removeProperty("--shift-y");
    });
  }
})();
