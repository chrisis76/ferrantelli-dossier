/* Marketing Lab — Shared GDPR & Consent Mode v2 Manager
 * Zero external requests until explicit user opt-in.
 * Shared across all modules under /apps/marketing-lab/ via localStorage.
 */
(function () {
  const STORAGE_KEY = 'mklab_consent_v1';
  const DEFAULT_STATE = {
    decided: false,
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    updated_at: null,
  };

  const listeners = [];
  let metaPixelLoadedId = null;

  function readState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_STATE, ...parsed };
    } catch (_e) {
      return { ...DEFAULT_STATE };
    }
  }

  function writeState(next) {
    const merged = {
      ...DEFAULT_STATE,
      ...next,
      decided: true,
      updated_at: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch (_e) {}

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'consent_updated',
      analytics_storage: merged.analytics_storage,
      ad_storage: merged.ad_storage,
      ad_user_data: merged.ad_user_data,
      ad_personalization: merged.ad_personalization,
    });

    listeners.forEach((fn) => {
      try { fn(merged); } catch (_e) {}
    });
    updateBannerVisibility();
    return merged;
  }

  function getCookie(name) {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : null;
  }

  function hasMarketing() {
    const s = readState();
    return s.ad_storage === 'granted' && s.ad_user_data === 'granted';
  }

  function hasAnalytics() {
    return readState().analytics_storage === 'granted';
  }

  function loadMetaPixelIfConsented(pixelId) {
    if (!pixelId || !hasMarketing()) return false;
    if (metaPixelLoadedId === pixelId && typeof window.fbq === 'function') return true;
    /* Meta Pixel base snippet injected ONLY after explicit marketing opt-in */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', String(pixelId));
    window.fbq('track', 'PageView');
    metaPixelLoadedId = pixelId;
    return true;
  }

  // Fallback mock when Pixel is not loaded (e.g. consent denied or no Pixel ID)
  window.fbqMock = function (action, eventName, params, options) {
    const log = {
      mode: 'MOCK_PIXEL',
      action,
      event_name: eventName,
      event_id: options && options.eventID ? options.eventID : null,
      params: params || {},
      timestamp: new Date().toISOString(),
    };
    console.log('[MOCK PIXEL BROWSER]', log);
    return log;
  };

  function trackMetaEvent(eventName, params, eventId, pixelId) {
    if (!hasMarketing()) {
      return {
        mode: 'BLOCKED_BY_GDPR',
        event_name: eventName,
        event_id: eventId,
        note: 'Consenso marketing negato: Pixel bloccato.',
      };
    }
    if (pixelId) loadMetaPixelIfConsented(pixelId);
    if (typeof window.fbq === 'function') {
      window.fbq('track', eventName, params || {}, { eventID: eventId });
      return {
        mode: 'REAL_PIXEL',
        pixel_id: String(pixelId || metaPixelLoadedId || ''),
        event_name: eventName,
        event_id: eventId,
        params: params || {},
        fbp: getCookie('_fbp'),
        fbc: getCookie('_fbc'),
      };
    }
    return window.fbqMock('track', eventName, params || {}, { eventID: eventId });
  }

  function injectStyles() {
    if (document.getElementById('mklab-consent-styles')) return;
    const style = document.createElement('style');
    style.id = 'mklab-consent-styles';
    style.textContent = `
      .mklab-consent-bar {
        position: fixed; bottom: 16px; left: 16px; right: 16px; max-width: 760px; margin: 0 auto;
        background: #0b1220; border: 1px solid #38bdf8; border-radius: 12px; padding: 14px 16px;
        color: #e2e8f0; font-family: system-ui, -apple-system, sans-serif; font-size: 13px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.55); z-index: 9999; display: none;
      }
      .mklab-consent-bar.open { display: block; }
      .mklab-consent-bar h4 { font-size: 14px; color: #f8fafc; margin: 0 0 6px; }
      .mklab-consent-bar p { margin: 0 0 10px; color: #94a3b8; line-height: 1.45; }
      .mklab-consent-bar a { color: #38bdf8; }
      .mklab-consent-checks { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 12px; }
      .mklab-consent-checks label { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: #e2e8f0; cursor: pointer; }
      .mklab-consent-btns { display: flex; flex-wrap: wrap; gap: 8px; }
      .mklab-cbtn {
        font-size: 12px; font-weight: 600; padding: 7px 12px; border-radius: 8px; cursor: pointer;
        border: 1px solid #334155; background: #1e293b; color: #e2e8f0;
      }
      .mklab-cbtn.primary { background: #38bdf8; border-color: #38bdf8; color: #0f172a; }
      .mklab-cbtn:hover { opacity: 0.92; }
      .mklab-consent-pill {
        position: fixed; bottom: 14px; right: 14px; z-index: 9998;
        background: #1e293b; color: #e2e8f0; border: 1px solid #334155; border-radius: 999px;
        padding: 6px 12px; font-size: 11.5px; font-weight: 600; cursor: pointer;
        font-family: system-ui, -apple-system, sans-serif; box-shadow: 0 4px 12px rgba(0,0,0,0.35);
      }
      .mklab-consent-pill:hover { border-color: #38bdf8; color: #f8fafc; }
    `;
    document.head.appendChild(style);
  }

  let barEl = null;
  let pillEl = null;

  function updateBannerVisibility() {
    if (!barEl || !pillEl) return;
    const s = readState();
    const statusDot = hasMarketing() ? '🟢' : (hasAnalytics() ? '🟡' : '🔒');
    pillEl.textContent = `${statusDot} Consenso Marketing Lab`;
    const chkAn = barEl.querySelector('#mklabChkAnalytics');
    const chkAd = barEl.querySelector('#mklabChkMarketing');
    if (chkAn) chkAn.checked = s.analytics_storage === 'granted';
    if (chkAd) chkAd.checked = s.ad_storage === 'granted';
  }

  function openManager() {
    if (barEl) {
      updateBannerVisibility();
      barEl.classList.add('open');
    }
  }

  function closeManager() {
    if (barEl) barEl.classList.remove('open');
  }

  function mountUI() {
    if (document.getElementById('mklabConsentBar')) return;
    injectStyles();

    const privacyHref = (window.MKLAB_PRIVACY_URL || '../../../privacy.html');
    barEl = document.createElement('div');
    barEl.id = 'mklabConsentBar';
    barEl.className = 'mklab-consent-bar';
    barEl.setAttribute('role', 'dialog');
    barEl.setAttribute('aria-label', 'Preferenze Consenso Marketing Lab');
    barEl.innerHTML = `
      <h4>Consenso Privacy — App Marketing Lab (Consent Mode v2)</h4>
      <p>
        Di default <strong>tutti i tracker sono bloccati (0 cookie)</strong>. Attivando i consensi qui sotto, la scelta vale per tutti i moduli del Marketing Lab e abilita i test reali su Meta Pixel/CAPI e Google GA4.
        <a href="${privacyHref}">Informativa Privacy</a>.
      </p>
      <div class="mklab-consent-checks">
        <label><input type="checkbox" id="mklabChkAnalytics"> Analytics (<code>analytics_storage</code>)</label>
        <label><input type="checkbox" id="mklabChkMarketing"> Marketing &amp; Meta Pixel/CAPI (<code>ad_storage</code>, <code>ad_user_data</code>, <code>ad_personalization</code>)</label>
      </div>
      <div class="mklab-consent-btns">
        <button type="button" class="mklab-cbtn primary" id="mklabAcceptAll">Accetta tutto (Test Reali)</button>
        <button type="button" class="mklab-cbtn" id="mklabSaveCustom">Salva selezione</button>
        <button type="button" class="mklab-cbtn" id="mklabRejectAll">Rifiuta tutto (0 Tracker)</button>
      </div>
    `;

    pillEl = document.createElement('button');
    pillEl.type = 'button';
    pillEl.className = 'mklab-consent-pill';
    pillEl.addEventListener('click', openManager);

    document.body.appendChild(barEl);
    document.body.appendChild(pillEl);

    barEl.querySelector('#mklabAcceptAll').addEventListener('click', () => {
      writeState({
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
      });
      closeManager();
    });
    barEl.querySelector('#mklabRejectAll').addEventListener('click', () => {
      writeState({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      closeManager();
    });
    barEl.querySelector('#mklabSaveCustom').addEventListener('click', () => {
      const an = barEl.querySelector('#mklabChkAnalytics').checked ? 'granted' : 'denied';
      const mk = barEl.querySelector('#mklabChkMarketing').checked ? 'granted' : 'denied';
      writeState({
        analytics_storage: an,
        ad_storage: mk,
        ad_user_data: mk,
        ad_personalization: mk,
      });
      closeManager();
    });

    updateBannerVisibility();
    if (!readState().decided) barEl.classList.add('open');
  }

  window.MarketingLabConsent = {
    get: readState,
    set: writeState,
    hasMarketing,
    hasAnalytics,
    getCookie,
    loadMetaPixelIfConsented,
    trackMetaEvent,
    openManager,
    closeManager,
    onChange(cb) {
      if (typeof cb === 'function') listeners.push(cb);
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountUI);
  } else {
    mountUI();
  }
})();
