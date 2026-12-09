for (const form of document.querySelectorAll("[data-note-form]")) {
  if (!(form instanceof HTMLFormElement)) continue;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const status = form.querySelector("[data-note-status]");
    if (!(status instanceof HTMLElement)) return;
    status.replaceChildren();
    const heading = document.createElement("h2");
    heading.tabIndex = -1;
    heading.textContent = "Thank you";
    const lead = document.createElement("p");
    lead.textContent = "We will be in touch.";
    status.append(heading, lead);
    heading.focus();
  });
}
