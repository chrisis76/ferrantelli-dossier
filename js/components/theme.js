/**
 * Gestione tema Chiaro (default) / Scuro con persistenza locale minima.
 * Salva solo la stringa "light" o "dark" in localStorage (dato puramente tecnico di UI).
 */

const STORAGE_KEY = "ferrantelli-dossier-theme";

export function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const savedTheme = readStoredTheme();
  applyTheme(savedTheme || "light", toggleBtn);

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
    button.textContent = "Tema chiaro";
    button.setAttribute("aria-label", "Attiva tema chiaro");
    button.setAttribute("aria-pressed", "true");
  } else {
    document.documentElement.removeAttribute("data-theme");
    button.textContent = "Tema scuro";
    button.setAttribute("aria-label", "Attiva tema scuro");
    button.setAttribute("aria-pressed", "false");
  }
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
