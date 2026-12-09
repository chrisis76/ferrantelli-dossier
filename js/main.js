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
  const contactLink = document.getElementById("id-card-contact-link");
  const idPhoto = document.getElementById("id-card-photo");
  const idMode = document.getElementById("id-card-mode");
  if (!trigger || !modal || !closeBtn) return;

  const syncIdPhoto = () => {
    const isFuturo = document.documentElement.getAttribute("data-theme") === "dark";
    if (idPhoto) {
      idPhoto.src = isFuturo ? "assets/img/preview-foto-6.jpg" : "assets/img/preview-foto-1.jpg";
    }
    if (idMode) {
      idMode.textContent = isFuturo ? "FUTURO // FLUSSI & AI" : "DOSSIER // STUDIO";
    }
  };

  syncIdPhoto();
  window.addEventListener("dossier:themechange", syncIdPhoto);

  const open = () => {
    syncIdPhoto();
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
  if (contactLink) {
    contactLink.addEventListener("click", () => {
      modal.hidden = true;
    });
  }
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) close();
  });
}

function initLabCarousel() {
  const track = document.getElementById("lab-track");
  if (!track) return;

  const slides = Array.from(track.querySelectorAll(".lab-slide"));
  const tabs = Array.from(document.querySelectorAll(".lab-tab"));
  const prevBtn = document.getElementById("lab-prev");
  const nextBtn = document.getElementById("lab-next");
  const counter = document.getElementById("lab-counter");
  let current = 0;

  const syncUi = (idx) => {
    current = Math.max(0, Math.min(slides.length - 1, idx));
    tabs.forEach((tab, i) => {
      const active = i === current;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (counter) counter.textContent = `${current + 1} / ${slides.length}`;
  };

  const goTo = (idx) => {
    const target = (idx + slides.length) % slides.length;
    syncUi(target);
    const slide = slides[target];
    if (slide) {
      track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => goTo(Number(tab.dataset.labIdx || 0)));
  });
  if (prevBtn) prevBtn.addEventListener("click", () => goTo(current - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goTo(current + 1));

  let scrollTimer = null;
  track.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const width = track.clientWidth || 1;
      const idx = Math.round(track.scrollLeft / width);
      if (idx !== current) syncUi(idx);
    }, 60);
  }, { passive: true });
}

function initHeroVisualSync() {
  const heroImg = document.getElementById("hero-visual-img");
  if (!heroImg) return;

  const syncHeroVisual = () => {
    const isFuturo = document.documentElement.getAttribute("data-theme") === "dark";
    heroImg.src = isFuturo ? "assets/img/hero-futuro-mobile.jpg" : "assets/img/hero-dossier-mobile.jpg";
    heroImg.alt = isFuturo
      ? "Christian Ferrantelli — Stile Futuro: automazioni, flussi e soluzioni AI"
      : "Christian Ferrantelli — Stile Dossier: processi, web, dati e soluzioni";
  };

  syncHeroVisual();
  window.addEventListener("dossier:themechange", syncHeroVisual);
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initInspectModal();
  initPhotoModal();
  initLocalFormNotice();
  initLabCarousel();
  initHeroVisualSync();
});
