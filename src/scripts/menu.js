const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const panel = document.querySelector("#site-menu");
const label = toggle?.querySelector(".menu-toggle-label");
const desktop = window.matchMedia("(min-width: 1080px)");

if (header instanceof HTMLElement && toggle instanceof HTMLButtonElement && panel instanceof HTMLElement && label) {
  function setOpen(open) {
    if (desktop.matches) open = false;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    panel.classList.toggle("is-open", open);
    label.textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("menu-open", open);
    if (open) {
      panel.style.top = `${header.getBoundingClientRect().bottom}px`;
      panel.querySelector("a")?.focus();
    } else {
      panel.style.removeProperty("top");
    }
  }

  toggle.addEventListener("click", () => {
    const next = toggle.getAttribute("aria-expanded") !== "true";
    setOpen(next);
    if (!next) toggle.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (desktop.matches || toggle.getAttribute("aria-expanded") !== "true") return;
    if (event.key === "Escape") {
      setOpen(false);
      toggle.focus();
      return;
    }
    if (event.key !== "Tab") return;
    const items = [toggle, ...panel.querySelectorAll("a")];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  panel.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
  });

  desktop.addEventListener("change", () => setOpen(false));
  window.addEventListener("resize", () => {
    if (toggle.getAttribute("aria-expanded") === "true") {
      panel.style.top = `${header.getBoundingClientRect().bottom}px`;
    }
  });
}
