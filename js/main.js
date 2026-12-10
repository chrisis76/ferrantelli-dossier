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
  const idPhoto = document.getElementById("id-card-photo");
  const idMode = document.getElementById("id-card-mode");
  if (!heroImg && !idPhoto) return;

  const syncHeroVisual = () => {
    const isFuturo = document.documentElement.getAttribute("data-theme") === "dark";
    if (heroImg) {
      heroImg.src = isFuturo ? "assets/img/hero-futuro-mobile.jpg" : "assets/img/hero-dossier-mobile.jpg";
      heroImg.alt = isFuturo
        ? "Christian Ferrantelli — Stile Futuro: automazioni, flussi e soluzioni AI"
        : "Christian Ferrantelli — Stile Dossier: processi, web, dati e soluzioni";
    }
    if (idPhoto) {
      idPhoto.src = isFuturo ? "assets/img/preview-foto-6.jpg" : "assets/img/preview-foto-1.jpg";
    }
    if (idMode) {
      idMode.textContent = isFuturo ? "FUTURO // FLUSSI & AI" : "DOSSIER // STUDIO";
    }
  };

  syncHeroVisual();
  window.addEventListener("dossier:themechange", syncHeroVisual);
}

function initSmartHeroAndNextNav() {
  const nextBtn = document.getElementById("section-next-btn");
  const nextLabel = document.getElementById("section-next-label");
  const nextArrow = document.getElementById("section-next-arrow");
  const header = document.querySelector(".site-header");
  if (!nextBtn || !nextLabel || !nextArrow) return;

  let currentTargetId = "interventi";
  let isArrowVisible = false;

  const getHeaderHeight = () => (header ? header.getBoundingClientRect().height : 74);

  const getFocusElement = (id) => {
    const el = document.getElementById(id);
    if (!el) return null;
    if (el.classList.contains("dossier-section")) {
      return el.querySelector(".section-header") || el;
    }
    return el;
  };

  const stops = [
    { id: "profilo", label: "Profilo" },
    { id: "soluzioni-ai", label: "01 Soluzioni AI" },
    { id: "aree-banner", label: "02 Panoramica" },
    { id: "interventi", label: "03 Interventi" },
    { id: "nota-01", label: "Nota 01" },
    { id: "progetti", label: "04 Progetti" },
    { id: "nota-02", label: "Nota 02" },
    { id: "contatti", label: "05 Contatti" },
  ]
    .map((s) => ({ ...s, el: getFocusElement(s.id) }))
    .filter((s) => s.el);

  const scrollToStop = (id) => {
    if (id === "profilo") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = getFocusElement(id);
    if (!el) return;
    const margin = id.startsWith("nota-") ? 0 : 12;
    const top = window.scrollY + el.getBoundingClientRect().top - getHeaderHeight() - margin;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  const updateFloatingAnchor = () => {
    if (!isArrowVisible || stops.length < 2) return;

    const headerH = getHeaderHeight();
    const triggerY = headerH + 64;
    let activeIdx = 0;

    for (let i = 0; i < stops.length; i += 1) {
      if (stops[i].el.getBoundingClientRect().top <= triggerY) {
        activeIdx = i;
      }
    }

    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (atBottom || activeIdx >= stops.length - 1) {
      currentTargetId = "profilo";
      nextBtn.href = "#profilo";
      nextLabel.textContent = "Torna su";
      nextArrow.innerHTML = "&uarr;";
      nextBtn.setAttribute("aria-label", "Torna all'inizio della pagina");
    } else {
      const target = stops[activeIdx + 1];
      currentTargetId = target.id;
      nextBtn.href = `#${target.id}`;
      nextLabel.textContent = target.label;
      nextArrow.innerHTML = "&darr;";
      nextBtn.setAttribute("aria-label", `Vai a ${target.label}`);
    }

    nextBtn.hidden = false;
  };

  nextBtn.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToStop(currentTargetId);
  });

  window.setTimeout(() => {
    isArrowVisible = true;
    updateFloatingAnchor();
  }, 1500);

  window.addEventListener(
    "scroll",
    () => {
      if (!isArrowVisible && window.scrollY > 30) {
        isArrowVisible = true;
      }
      updateFloatingAnchor();
    },
    { passive: true }
  );
  window.addEventListener("resize", updateFloatingAnchor, { passive: true });
}

function initAreasBanner() {
  const banner = document.getElementById("areas-banner");
  if (!banner) return;

  const slides = Array.from(banner.querySelectorAll(".areas-slide"));
  const pills = Array.from(banner.querySelectorAll(".areas-pill"));
  const bar = document.getElementById("areas-banner-bar");
  if (slides.length === 0) return;

  let current = 0;
  let paused = false;

  const show = (idx) => {
    current = ((idx % slides.length) + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const active = i === current;
      s.hidden = !active;
      s.classList.toggle("is-active", active);
    });
    pills.forEach((p, i) => {
      const active = i === current;
      p.classList.toggle("is-active", active);
      p.setAttribute("aria-selected", String(active));
    });
    if (bar) {
      bar.style.width = `${((current + 1) / slides.length) * 100}%`;
    }
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      show(Number(pill.getAttribute("data-banner-idx") || 0));
    });
  });

  banner.addEventListener("mouseenter", () => { paused = true; });
  banner.addEventListener("mouseleave", () => { paused = false; });
  banner.addEventListener("focusin", () => { paused = true; });
  banner.addEventListener("focusout", () => { paused = false; });

  window.setInterval(() => {
    if (!paused) show(current + 1);
  }, 3800);
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initInspectModal();
  initLocalFormNotice();
  initHeroVisualSync();
  initAreasBanner();
  initSmartHeroAndNextNav();
});
