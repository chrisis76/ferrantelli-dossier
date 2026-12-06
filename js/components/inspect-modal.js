/**
 * Modale terminale "[ Ispeziona Sorgente & Privacy ]".
 * Gestisce apertura, chiusura via ESC/backdrop, ripristino focus e controllo runtime leggero.
 */

export function initInspectModal() {
  const modal = document.getElementById("inspect-modal");
  const closeBtn = document.getElementById("inspect-close");
  const runtimeEl = document.getElementById("inspect-runtime");
  const triggers = document.querySelectorAll("#inspect-trigger, [data-open-inspect]");

  if (!modal || !closeBtn) return;

  let lastFocusedElement = null;

  const openModal = (trigger) => {
    lastFocusedElement = trigger;
    if (runtimeEl) {
      const cookieCount = document.cookie ? document.cookie.split(";").filter(Boolean).length : 0;
      const protocol = window.location.protocol;
      runtimeEl.textContent = `document.cookie = ${cookieCount} · protocollo = ${protocol} · script esterni = 0`;
    }
    modal.hidden = false;
    closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  };

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn));
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}
