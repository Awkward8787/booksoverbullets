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

    const lines = [];
    for (const field of form.querySelectorAll("[data-label]")) {
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) {
        lines.push(`${field.getAttribute("data-label")}: ${field.value.trim()}`);
      }
    }

    status.replaceChildren();
    const heading = document.createElement("h2");
    heading.tabIndex = -1;
    heading.textContent = "Note prepared";
    const lead = document.createElement("p");
    lead.textContent = "This note has not been sent. The website does not deliver messages. Copy it if you want to keep it.";
    const card = document.createElement("pre");
    card.className = "note-card";
    card.textContent = lines.join("\n");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button button-solid";
    button.textContent = "Copy note";
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(card.textContent || "");
        button.textContent = "Copied";
      } catch {
        card.tabIndex = -1;
        card.focus();
        button.textContent = "Copy is unavailable. Select the note.";
      }
    });
    status.append(heading, lead, card, button);
    heading.focus();
  });
}
