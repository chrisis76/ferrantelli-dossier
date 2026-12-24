/**
 * @file js/tracking.js
 * @module 01 - Fondamenta & Tracking
 * @doc docs/01_modulo_tracking.md
 * @description Inizializza window.dataLayer, gestisce lo stato di consenso (opt-in)
 *              in localStorage e invia eventi personalizzati per GTM/GA4.
 */

window.dataLayer = window.dataLayer || [];

const CONSENT_KEY = "marketing_lab_consent_analytics";

/**
 * Restituisce lo stato attuale del consenso: "granted", "denied" o null (mai scelto).
 */
function getConsentStatus() {
  return localStorage.getItem(CONSENT_KEY);
}

/**
 * Aggiorna lo stato del consenso e notifica il dataLayer.
 */
function setConsentStatus(status) {
  localStorage.setItem(CONSENT_KEY, status);
  window.dataLayer.push({
    event: "consent_update",
    analytics_storage: status
  });
  updateBannerUI();
  console.info("[Tracking] Consenso aggiornato a:", status);
}

/**
 * Invia un evento strutturato al dataLayer (letto da GTM/GA4).
 */
function trackEvent(eventName, params = {}) {
  const consent = getConsentStatus();

  if (consent !== "granted") {
    console.warn(`[Tracking] Evento "${eventName}" bloccato: consenso non concesso (${consent || "in attesa"}).`);
    return;
  }

  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...params
  };

  window.dataLayer.push(payload);
  console.log("[Tracking] Evento inviato al dataLayer:", payload);
}

/**
 * Aggiorna la visibilità del banner e del badge di stato.
 */
function updateBannerUI() {
  const banner = document.getElementById("consent-banner");
  const statusBadge = document.getElementById("consent-status");
  const status = getConsentStatus();

  if (statusBadge) {
    statusBadge.textContent = status === "granted" ? "Attivo (granted)" : "Disattivo (denied)";
  }

  if (banner) {
    banner.style.display = status ? "none" : "flex";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateBannerUI();

  // Pulsanti banner consenso
  document.getElementById("btn-accept-consent")?.addEventListener("click", () => {
    setConsentStatus("granted");
  });

  document.getElementById("btn-deny-consent")?.addEventListener("click", () => {
    setConsentStatus("denied");
  });

  document.getElementById("btn-reset-consent")?.addEventListener("click", () => {
    localStorage.removeItem(CONSENT_KEY);
    updateBannerUI();
    console.info("[Tracking] Scelta consenso resettata.");
  });

  // Tracciamento automatico di ogni elemento con attributo data-track-event
  document.querySelectorAll("[data-track-event]").forEach((el) => {
    el.addEventListener("click", () => {
      const eventName = el.getAttribute("data-track-event");
      const eventLabel = el.getAttribute("data-track-label") || el.textContent.trim();
      trackEvent(eventName, {
        label: eventLabel,
        page_path: window.location.pathname
      });
    });
  });
});