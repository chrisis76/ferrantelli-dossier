import { initThemeToggle } from "./components/theme.js";

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
