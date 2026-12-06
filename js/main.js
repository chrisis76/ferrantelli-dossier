/**
 * Entry point JavaScript ES6+ Vanilla di ferrantelli-dossier.
 */

import { initThemeToggle } from "./components/theme.js";
import { initInspectModal } from "./components/inspect-modal.js";

function initLocalFormNotice() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  const isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.protocol === "file:";

  if (!isLocal) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent =
      "Anteprima locale rilevata: il modulo è configurato per Netlify Forms e invierà automaticamente le richieste una volta pubblicato online.";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initInspectModal();
  initLocalFormNotice();
});
