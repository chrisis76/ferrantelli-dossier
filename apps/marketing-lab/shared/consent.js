/* Marketing Lab — Shared GDPR, Consent Mode v2 & Opt-in Analytics Manager
 * Zero external requests until explicit user opt-in.
 * When analytics_storage === 'granted':
 *   - Loads GA4 (G-TKYCP0K4QG) and sends page_view on every Marketing Lab page
 *   - Tracks active time spent per page (event: mklab_time_on_page)
 *   - Tracks clicks on buttons & action links (event: mklab_button_click)
 * When ad_storage & ad_user_data === 'granted':
 *   - Allows opt-in Meta Pixel loading (used in Modulo 15)
 */
(function () {
  const STORAGE_KEY = 'mklab_consent_v1';
  const GA4_ID = 'G-TKYCP0K4QG';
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
  let ga4Loaded = false;
  let trackingBound = false;
  let visibleStart = document.visibilityState === 'visible' ? Date.now() : null;
  let activeMs = 0;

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

  function hasMarketing() {
    const s = readState();
    return s.ad_storage === 'granted' && s.ad_user_data === 'granted';
  }

  function hasAnalytics() {
    return readState().analytics_storage === 'granted';
  }

  function sendGaEvent(name, params) {
    if (!hasAnalytics() || typeof window.gtag !== 'function') return;
    window.gtag('event', name, params || {});
  }

  function loadGa4IfConsented() {
    if (!hasAnalytics() || ga4Loaded) return ga4Loaded;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, {
      send_page_view: true,
      page_path: window.location.pathname,
      page_title: document.title,
      debug_mode: true,
    });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(s);
    ga4Loaded = true;
    bindEngagementTracking();
    return true;
  }

  function flushTimeOnPage(reason) {
    if (visibleStart !== null) {
      activeMs += Date.now() - visibleStart;
      visibleStart = document.visibilityState === 'visible' ? Date.now() : null;
    }
    const sec = Math.round(activeMs / 1000);
    if (sec >= 2 && hasAnalytics()) {
      sendGaEvent('mklab_time_on_page', {
        seconds_active: sec,
        exit_trigger: reason,
        page_path: window.location.pathname,
        page_title: document.title,
        transport_type: 'beacon',
      });
      activeMs = 0;
    }
  }

  function bindEngagementTracking() {
    if (trackingBound) return;
    trackingBound = true;

    // 1. Active time spent per page
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        flushTimeOnPage('tab_hidden');
        visibleStart = null;
      } else {
        visibleStart = Date.now();
      }
    });
    window.addEventListener('pagehide', () => flushTimeOnPage('pagehide'));

    // 2. Click tracking on buttons & action links
    document.addEventListener('click', (ev) => {
      if (!hasAnalytics()) return;
      const target = ev.target && ev.target.closest ? ev.target.closest('button, a') : null;
      if (!target) return;
      if (target.closest('#mklabConsentBar') || target.classList.contains('mklab-consent-pill')) return;

      const text = (target.innerText || target.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      const href = target.tagName === 'A' ? (target.getAttribute('href') || '') : '';
      const btnId = target.id || target.getAttribute('data-pick') || target.getAttribute('data-mode') || target.getAttribute('data-track') || '';

      sendGaEvent('mklab_button_click', {
        button_text: text || '(senza testo)',
        button_target: href || btnId || target.tagName.toLowerCase(),
        button_type: target.tagName.toLowerCase(),
        page_path: window.location.pathname,
        page_title: document.title,
      });
    }, true);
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

    if (merged.analytics_storage === 'granted') {
      loadGa4IfConsented();
    }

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

  function loadMetaPixelIfConsented(pixelId) {
    if (!pixelId || !hasMarketing()) return false;
    if (metaPixelLoadedId === pixelId && typeof window.fbq === 'function') return true;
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
        Di default <strong>tutti i tracker sono bloccati (0 cookie)</strong>. Attivando i consensi qui sotto, la scelta vale per tutti i moduli del Marketing Lab e abilita GA4 (pagine, tempo e clic pulsanti) e i test Meta Pixel/CAPI.
        <a href="${privacyHref}">Informativa Privacy</a>.
      </p>
      <div class="mklab-consent-checks">
        <label><input type="checkbox" id="mklabChkAnalytics"> Analytics GA4 (<code>analytics_storage</code>)</label>
        <label><input type="checkbox" id="mklabChkMarketing"> Marketing &amp; Meta Pixel/CAPI (<code>ad_storage</code>, <code>ad_user_data</code>, <code>ad_personalization</code>)</label>
      </div>
      <div class="mklab-consent-btns">
        <button type="button" class="mklab-cbtn primary" id="mklabAcceptAll">Accetta tutto (GA4 + Meta)</button>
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
    if (hasAnalytics()) loadGa4IfConsented();
    bindMarkdownViewerLinks();
    renderFlowSoftwareBadges();
  }

  // Enriches every .mklab-flow-step across all 19 modules with crisp inline SVG software badges
  function renderFlowSoftwareBadges() {
    const swNodes = document.querySelectorAll('.mklab-flow-step .mklab-flow-sw');
    if (!swNodes.length) return;

    const ICONS = [
      { key: 'telegram', label: 'Telegram', re: /telegram/i, svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="#26A5E4"/><path d="M11.7 5.1L4.2 8.0c-.5.2-.5.5-.1.6l1.9.6 4.4-2.8c.2-.1.4 0 .2.1l-3.6 3.2-.1 2c.2 0 .3-.1.4-.2l1-1 2 1.5c.4.2.6.1.7-.3l1.3-6.1c.1-.5-.2-.7-.6-.5z" fill="#fff"/></svg>' },
      { key: 'n8n', label: 'n8n', re: /\bn8n\b|webhook/i, svg: '<svg viewBox="0 0 16 16"><rect x=".5" y=".5" width="15" height="15" rx="4" fill="#EA4B71"/><circle cx="4.5" cy="8" r="1.7" fill="#fff"/><circle cx="11.5" cy="5.2" r="1.7" fill="#fff"/><circle cx="11.5" cy="10.8" r="1.7" fill="#fff"/><path d="M6.2 7.5L9.8 5.8M6.2 8.5L9.8 10.2" stroke="#fff" stroke-width="1.3"/></svg>' },
      { key: 'gemini', label: 'Gemini AI', re: /gemini|tutor/i, svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="#7C3AED"/><path d="M8 2.6C8.6 5.5 10.5 7.4 13.4 8 10.5 8.6 8.6 10.5 8 13.4 7.4 10.5 5.5 8.6 2.6 8 5.5 7.4 7.4 5.5 8 2.6z" fill="#fff"/></svg>' },
      { key: 'sheets', label: 'Google Sheets', re: /sheets|calendario|storico|capi_log|riepilogo|meta_db/i, svg: '<svg viewBox="0 0 16 16"><rect x="1.5" y="1" width="13" height="14" rx="2.5" fill="#16A34A"/><path d="M4 5.5h8M4 8.5h8M4 11.5h8M7.5 5.5v6" stroke="#fff" stroke-width="1.1"/></svg>' },
      { key: 'github', label: 'GitHub', re: /github/i, svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="#334155"/><circle cx="5.5" cy="5.2" r="1.4" fill="#f8fafc"/><circle cx="5.5" cy="11.2" r="1.4" fill="#f8fafc"/><circle cx="10.8" cy="7.5" r="1.4" fill="#f8fafc"/><path d="M5.5 6.6V9.8M7 5.8C8.6 6 9.6 6.6 9.6 7.5" stroke="#f8fafc" stroke-width="1.2" fill="none"/></svg>' },
      { key: 'instagram', label: 'Instagram', re: /instagram|\big\b|reel/i, svg: '<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="4" fill="#E1306C"/><rect x="4" y="4" width="8" height="8" rx="2.2" fill="none" stroke="#fff" stroke-width="1.3"/><circle cx="8" cy="8" r="1.8" fill="none" stroke="#fff" stroke-width="1.2"/><circle cx="10.6" cy="5.4" r=".7" fill="#fff"/></svg>' },
      { key: 'facebook', label: 'Facebook', re: /facebook|\bfb\b/i, svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="#1877F2"/><path d="M9.3 13V8.6h1.5l.2-1.7H9.3V5.8c0-.5.2-.8.9-.8h.9V3.5c-.2 0-.7-.1-1.3-.1-1.3 0-2.2.8-2.2 2.2v1.3H6.2v1.7h1.4V13h1.7z" fill="#fff"/></svg>' },
      { key: 'meta', label: 'Meta API', re: /\bmeta\b|pixel|capi|marketing api/i, svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="#0668E1"/><path d="M3.4 9.6c0-1.9 1.2-3.3 2.3-3.3 1 0 1.7.9 2.3 2 .6-1.1 1.3-2 2.3-2 1.1 0 2.3 1.4 2.3 3.3 0 1.2-.7 2-1.7 2-.9 0-1.6-.7-2.9-2.6-1.3 1.9-2 2.6-2.9 2.6-1 0-1.7-.8-1.7-2z" fill="none" stroke="#fff" stroke-width="1.3"/></svg>' },
      { key: 'ga4', label: 'Google GA4', re: /ga4|analytics|google mp|measurement/i, svg: '<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="3.5" fill="#F9AB00"/><rect x="4" y="9" width="2" height="4" rx=".8" fill="#fff"/><rect x="7" y="6.5" width="2" height="6.5" rx=".8" fill="#fff"/><rect x="10" y="3.5" width="2" height="9.5" rx=".8" fill="#fff"/></svg>' },
      { key: 'gtm', label: 'GTM', re: /\bgtm\b|tag manager|tag assistant/i, svg: '<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="3.5" fill="#246FDB"/><path d="M8 3.5L12.5 8 8 12.5 3.5 8z" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="8" cy="8" r="1.4" fill="#fff"/></svg>' },
      { key: 'google', label: 'Google', re: /google|search console|sitemap|robots/i, svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="#4285F4"/><path d="M11.6 8.2c0-.3 0-.6-.1-.8H8v1.6h2c-.1.5-.4 1-.9 1.3v1.1h1.4c.8-.8 1.1-1.9 1.1-3.2zM8 12c1 0 1.9-.3 2.5-.9L9.1 10c-.3.2-.7.4-1.1.4-.9 0-1.6-.6-1.9-1.4H4.7v1.1C5.3 11.2 6.6 12 8 12zM6.1 9c-.1-.3-.1-.6-.1-1s0-.7.1-1V5.9H4.7C4.3 6.5 4 7.2 4 8s.3 1.5.7 2.1L6.1 9zM8 5.6c.6 0 1.1.2 1.5.6l1.1-1.1C9.9 4.4 9 4 8 4 6.6 4 5.3 4.8 4.7 5.9L6.1 7c.3-.8 1-1.4 1.9-1.4z" fill="#fff"/></svg>' },
      { key: 'linkedin', label: 'LinkedIn', re: /linkedin/i, svg: '<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="3" fill="#0A66C2"/><circle cx="4.8" cy="5" r="1" fill="#fff"/><rect x="4" y="6.8" width="1.6" height="5.2" fill="#fff"/><path d="M7.2 6.8h1.5v.8c.3-.5.9-.9 1.7-.9 1.3 0 2.1.8 2.1 2.3v3H11V9.3c0-.7-.3-1.2-.9-1.2-.6 0-1 .4-1 1.2V12H7.2V6.8z" fill="#fff"/></svg>' },
      { key: 'python', label: 'Python / MCP', re: /python|\bmcp\b/i, svg: '<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="3.5" fill="#3776AB"/><rect x="4" y="3.5" width="5.5" height="4" rx="1.5" fill="#FFD43B"/><rect x="6.5" y="8.5" width="5.5" height="4" rx="1.5" fill="#fff"/></svg>' },
      { key: 'gdpr', label: 'GDPR Consent', re: /consent|gdpr/i, svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="#059669"/><path d="M5.5 7.5V6a2.5 2.5 0 0 1 5 0v1.5M4.8 7.5h6.4v4.5H4.8z" fill="none" stroke="#fff" stroke-width="1.3"/></svg>' },
      { key: 'json', label: 'JSON / Data', re: /json|datalayer|localstorage|schema/i, svg: '<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="3.5" fill="#0284C7"/><text x="8" y="11" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700" font-family="monospace">{}</text></svg>' },
      { key: 'web', label: 'HTML / JS', re: /html|browser|form|url|js|netlify|dashboard|calcolo|modulo/i, svg: '<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="3.5" fill="#475569"/><path d="M5.8 5.2L3 8l2.8 2.8M10.2 5.2L13 8l-2.8 2.8" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-linecap="round"/></svg>' },
    ];

    swNodes.forEach((el) => {
      if (el.getAttribute('data-badges-done') === '1') return;
      const raw = (el.textContent || '').trim();
      const matched = [];
      for (const ic of ICONS) {
        if (ic.re.test(raw)) {
          // Avoid duplicate generic Google when GA4/GTM/Sheets/Gemini already matched unless explicitly "Google" search/console
          if (ic.key === 'google' && matched.some(m => ['ga4', 'gtm', 'sheets', 'gemini'].includes(m.key)) && !/search|sitemap|robots|google\s*\+/i.test(raw)) {
            continue;
          }
          matched.push(ic);
        }
      }
      if (!matched.length) matched.push(ICONS[ICONS.length - 1]);

      const wrap = document.createElement('div');
      wrap.className = 'mklab-sw-badges';
      wrap.innerHTML = matched
        .slice(0, 3)
        .map((ic) => `<span class="mklab-sw-badge">${ic.svg}<span>${ic.label}</span></span>`)
        .join('');
      el.setAttribute('data-badges-done', '1');
      el.insertAdjacentElement('afterend', wrap);
    });
  }

  // Intercepts all local .md links across Marketing Lab and opens them in doc-viewer.html in a new tab
  function bindMarkdownViewerLinks() {
    if (window.location.pathname.endsWith('/doc-viewer.html')) return;
    document.addEventListener('click', (ev) => {
      const a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a) return;
      const href = (a.getAttribute('href') || '').trim();
      if (!href || /^https?:\/\//i.test(href) || !/\.md(#.*)?$/i.test(href)) return;
      try {
        const resolved = new URL(href, window.location.href);
        const marker = '/apps/marketing-lab/';
        const idx = resolved.pathname.indexOf(marker);
        if (idx === -1) return;
        const relFile = resolved.pathname.slice(idx + marker.length);
        const viewerUrl = `${resolved.origin}${marker}doc-viewer.html?file=${encodeURIComponent(relFile)}`;
        ev.preventDefault();
        window.location.href = viewerUrl;
      } catch (_e) {}
    });
  }

  window.MarketingLabConsent = {
    get: readState,
    set: writeState,
    hasMarketing,
    hasAnalytics,
    getCookie,
    loadGa4IfConsented,
    sendGaEvent,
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
