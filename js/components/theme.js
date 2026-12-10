/**
 * Gestione tema Chiaro (default) / Scuro con persistenza locale minima.
 * Salva solo la stringa "light" o "dark" in localStorage (dato puramente tecnico di UI).
 */

const STORAGE_KEY = "ferrantelli-dossier-theme";

export function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = readStoredTheme();
  applyTheme(savedTheme || "light", toggleBtn);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next, toggleBtn);
    saveStoredTheme(next);
  });
}

function applyTheme(theme, button) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    document.documentElement.setAttribute("data-variant", "tech");
    if (button) {
      button.textContent = "Stile Chiaro";
      button.setAttribute("aria-label", "Attiva Stile Chiaro");
      button.setAttribute("aria-pressed", "true");
    }
  } else {
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.setAttribute("data-variant", "editorial");
    if (button) {
      button.textContent = "Stile Scuro";
      button.setAttribute("aria-label", "Attiva Stile Scuro");
      button.setAttribute("aria-pressed", "false");
    }
  }
  window.dispatchEvent(new CustomEvent("dossier:themechange", { detail: { theme } }));
}

function readStoredTheme() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveStoredTheme(theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Fallback silenzioso se localStorage non è disponibile
  }
}
