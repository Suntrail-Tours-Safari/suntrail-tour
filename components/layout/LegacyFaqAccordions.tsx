"use client";

import { useEffect } from "react";

const FAQ_SELECTOR = ".rts-faq-area .accordion-button[data-bs-target]";

export default function LegacyFaqAccordions() {
  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(FAQ_SELECTOR));

    const setExpanded = (button: HTMLButtonElement, expanded: boolean) => {
      const selector = button.getAttribute("data-bs-target");
      const panel = selector ? document.querySelector<HTMLElement>(selector) : null;
      if (!panel) return;
      button.classList.toggle("collapsed", !expanded);
      button.setAttribute("aria-expanded", String(expanded));
      panel.classList.toggle("show", expanded);
      panel.style.display = expanded ? "block" : "none";
      panel.style.height = expanded ? "auto" : "0";
      panel.style.visibility = expanded ? "visible" : "hidden";
      panel.style.opacity = expanded ? "1" : "0";
    };

    const cleanups = buttons.map((button) => {
      setExpanded(button, button.getAttribute("aria-expanded") === "true");
      const handleClick = (event: MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        const shouldOpen = button.getAttribute("aria-expanded") !== "true";
        button.closest(".accordion")?.querySelectorAll<HTMLButtonElement>(FAQ_SELECTOR)
          .forEach((item) => setExpanded(item, item === button && shouldOpen));
      };
      button.addEventListener("click", handleClick, true);
      return () => button.removeEventListener("click", handleClick, true);
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
