/* Marketing Lab — Shared External Console Quick Links Box
 * Styling lives centrally in ../shared/flow-blocks.css (.mklab-ext-links).
 * Reads ../setup-e-link/data/platform_links.json and renders only the links
 * relevant to data-module="Mod. XX". Zero trackers, zero secrets.
 */
(function () {
  function ensureCssLoaded() {
    const exists = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
      .some((l) => (l.getAttribute('href') || '').includes('flow-blocks.css'));
    if (!exists) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '../shared/flow-blocks.css';
      document.head.appendChild(link);
    }
  }

  async function mountAll() {
    const boxes = document.querySelectorAll('.mklab-ext-links[data-module]');
    if (!boxes.length) return;
    ensureCssLoaded();

    let links = [];
    try {
      const res = await fetch('../setup-e-link/data/platform_links.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      links = Array.isArray(data.links) ? data.links : [];
    } catch (_e) {
      return;
    }

    boxes.forEach((box) => {
      const mod = box.getAttribute('data-module');
      const matched = links.filter((l) => Array.isArray(l.modules) && l.modules.includes(mod));
      if (!matched.length) {
        box.style.display = 'none';
        return;
      }
      const pills = matched
        .map(
          (l) =>
            `<a class="mklab-ext-pill" href="${l.url}" target="_blank" rel="noopener noreferrer" title="${(l.purpose || '').replace(/"/g, '&quot;')}">${l.title} ↗</a>`
        )
        .join('');
      box.innerHTML = `
        <div class="mklab-ext-head">
          <strong>🔗 Console &amp; Impostazioni Esterne (${mod})</strong>
          <a class="mklab-ext-all" href="../setup-e-link/index.html">Guida Setup da Zero &amp; tutti i link →</a>
        </div>
        <div class="mklab-ext-pills">${pills}</div>
      `;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else {
    mountAll();
  }
})();
