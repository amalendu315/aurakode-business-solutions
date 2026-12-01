"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".ak-site");
    if (!root) return;

    const items = root.querySelectorAll<HTMLElement>("[data-reveal]");
    if (
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches ||
      !window.IntersectionObserver
    ) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    items.forEach((item) => observer.observe(item));
    root.classList.add("ak-motion-ready");

    return () => observer.disconnect();
  }, []);

  return null;
}
