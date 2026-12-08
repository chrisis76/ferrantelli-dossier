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
    document.documentElement.setAttribute("data-variant", "tech");
    button.textContent = "Stile Dossier";
    button.setAttribute("aria-label", "Attiva Stile Dossier (chiaro editoriale)");
    button.setAttribute("aria-pressed", "true");
  } else {
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.setAttribute("data-variant", "editorial");
    button.textContent = "Stile Futuro";
    button.setAttribute("aria-label", "Attiva Stile Futuro (scuro tech)");
    button.setAttribute("aria-pressed", "false");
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
