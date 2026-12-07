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

function initPhotoModal() {
  const trigger = document.getElementById("avatar-trigger");
  const modal = document.getElementById("photo-modal");
  const closeBtn = document.getElementById("photo-modal-close");
  if (!trigger || !modal || !closeBtn) return;

  const open = () => {
    modal.hidden = false;
    closeBtn.focus();
  };
  const close = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    trigger.focus();
  };

  trigger.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initInspectModal();
  initPhotoModal();
  initLocalFormNotice();
});
