/**
 * lens.js — Motore SVG puro ricorsivo (supporta Livello 1, 2, 3, 4+ senza limiti!)
 * con fette pesate proporzionalmente (weight), animazione "Ruota della Fortuna",
 * badge Operativo / Upgrading e link cliccabili (es. ricerca YouTube).
 */

import { initThemeToggle } from "../../js/components/theme.js";
import { LENS_PERSPECTIVES } from "./lens-data.js?v=11";

const FALLBACK_ICONS = {
  laurel: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 20c-3-3-4-7-3-12 2 1 4 3 4 6"/><path d="M17 20c3-3 4-7 3-12-2 1-4 3-4 6"/><path d="M8 20h8"/><path d="M12 4l1.5 3.5L17 9l-3.5 1.5L12 14l-1.5-3.5L7 9l3.5-1.5z"/></svg>`,
  column: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M5 9h14M7 9v10M12 9v10M17 9v10M4 19h16"/></svg>`,
  lens: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`,
  key: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3M14 9l2 2"/></svg>`,
  raven: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18c2-5 6-10 12-11l4 1-3 2c0 5-4 8-9 8H4z"/><circle cx="14.5" cy="9.5" r="0.8"/></svg>`,
  quill: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4c-6 1-11 5-13 11l-3 5 5-3c6-2 10-7 11-13z"/><path d="M8 16l7-7"/></svg>`,
  matrix: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h18M4 10c0 3 2 5 4.5 5S11 13 11 10M13 10c0 3 2 5 4.5 5S20 13 20 10"/><path d="M6 5v2M12 4v3M18 5v2"/></svg>`,
  delta: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L5 20l7-4 7 4L12 3z"/></svg>`,
  saber: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l4-4M9 15L19 5M19 19l-4-4M15 15L5 5"/></svg>`,
  target: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`,
  goggles: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="14" r="3.5"/><circle cx="16" cy="14" r="3.5"/><path d="M11.5 14h1M13 3l-2 4h3l-2 4"/></svg>`,
  bat: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c3-4 6-3 8 0l2-2 2 2c2-3 5-4 8 0-3 1-5 3-6 5-2-2-3-2-4 0-1-2-2-2-4 0-1-2-3-4-6-5z"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18"/></svg>`,
  mustache: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 13c-1.5-2.5-4.5-3-7-1-1.5 1.2-2.5 1-3 .5 1 2.5 3.5 3.5 6 2.5 1.5-.6 3-.6 4 0 1-.6 2.5-.6 4 0 2.5 1 5 0 6-2.5-.5.5-1.5.7-3-.5-2.5-2-5.5-1.5-7 1z"/></svg>`,
  typewriter: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="10" width="18" height="9" rx="2"/><path d="M7 10V5h10v5M7 14h2M11 14h2M15 14h2M8 17h8"/></svg>`,
};

function getFallbackIconSvg(iconKey) {
  return FALLBACK_ICONS[iconKey] || FALLBACK_ICONS.lens;
}

const SVG_NS = "http://www.w3.org/2000/svg";
const CX = 180;
const CY = 180;
const R_OUTER = 170;
const R_INNER = 72;
const R_LABEL = 122;

let state = {
  perspectiveId: "settori",
  path: [],            // Array di nodi attraversati (es. [Area, Categoria] o [Area, Categoria, SottoCat])
  activeLeafIdx: null, // Indice della foglia selezionata quando il nodo corrente ha .leaves
};

export function initDonut({ withTheme = true } = {}) {
  if (!document.getElementById("donut-svg")) return;
  if (withTheme) initThemeToggle();
  initLensControls();
  renderAll("none");
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.body?.dataset.lensStandalone === "true") {
    initDonut({ withTheme: true });
  }
});

function initLensControls() {
  document.getElementById("persp-competenze")?.addEventListener("click", () => setPerspective("competenze"));
  document.getElementById("persp-settori")?.addEventListener("click", () => setPerspective("settori"));
  document.getElementById("center-back-btn")?.addEventListener("click", goBackOneLevel);
}

function goBackOneLevel() {
  if (state.path.length === 0) return;
  state.path.pop();
  state.activeLeafIdx = null;
  renderAll("back");
}

function setPerspective(id) {
  if (state.perspectiveId === id && state.path.length === 0) return;
  state.perspectiveId = id;
  state.path = [];
  state.activeLeafIdx = null;

  const btnComp = document.getElementById("persp-competenze");
  const btnSett = document.getElementById("persp-settori");
  const isComp = id === "competenze";
  btnComp?.classList.toggle("is-active", isComp);
  btnSett?.classList.toggle("is-active", !isComp);
  btnComp?.setAttribute("aria-selected", String(isComp));
  btnSett?.setAttribute("aria-selected", String(!isComp));

  renderAll("forward");
}

function getCurrentPerspective() {
  return LENS_PERSPECTIVES[state.perspectiveId];
}

function getCurrentNode() {
  return state.path.length > 0 ? state.path[state.path.length - 1] : null;
}

function isFlatGroupMode() {
  const node = getCurrentNode();
  return Boolean(node && node.flatGroups && node.children && node.children.length > 0);
}

function getFlatLeaves() {
  const node = getCurrentNode();
  if (!isFlatGroupMode()) return [];
  const out = [];
  node.children.forEach((group) => {
    (group.leaves || []).forEach((leaf) => {
      out.push({ ...leaf, _group: group });
    });
  });
  return out;
}

function isLeafLevel() {
  const node = getCurrentNode();
  if (isFlatGroupMode()) return true;
  return Boolean(node && node.leaves && node.leaves.length > 0 && (!node.children || node.children.length === 0));
}

function getCurrentSlices() {
  const node = getCurrentNode();
  if (!node) return getCurrentPerspective().areas;
  if (isFlatGroupMode()) return getFlatLeaves();
  if (node.children && node.children.length > 0) return node.children;
  if (node.leaves && node.leaves.length > 0) return node.leaves;
  return [];
}

function renderAll(spinDir = "none") {
  renderBreadcrumb();
  renderDonut(spinDir);
  renderQuickNote();
  renderDossierPanel();
}

function renderBreadcrumb() {
  const nav = document.getElementById("lens-breadcrumb");
  if (!nav) return;
  const persp = getCurrentPerspective();

  nav.innerHTML = "";

  const rootBtn = document.createElement("button");
  rootBtn.type = "button";
  rootBtn.className = "crumb-btn";
  rootBtn.textContent = persp.id === "competenze" ? "Profilo 360°" : "Settori";
  rootBtn.addEventListener("click", () => {
    if (state.path.length === 0) return;
    state.path = [];
    state.activeLeafIdx = null;
    renderAll("back");
  });
  nav.appendChild(rootBtn);

  state.path.forEach((node, idx) => {
    nav.appendChild(createSep());
    const isLast = idx === state.path.length - 1;
    if (isLast) {
      const span = document.createElement("span");
      span.textContent = node.shortLabel;
      nav.appendChild(span);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "crumb-btn";
      btn.textContent = node.shortLabel;
      btn.addEventListener("click", () => {
        state.path = state.path.slice(0, idx + 1);
        state.activeLeafIdx = null;
        renderAll("back");
      });
      nav.appendChild(btn);
    }
  });
}

function createSep() {
  const sep = document.createElement("span");
  sep.textContent = "›";
  sep.setAttribute("aria-hidden", "true");
  return sep;
}

function renderDonut(spinDir) {
  const svg = document.getElementById("donut-svg");
  const centerEl = document.getElementById("donut-center");
  const centerKicker = document.getElementById("center-kicker");
  const centerTitle = document.getElementById("center-title");
  const backBtn = document.getElementById("center-back-btn");

  if (!svg) return;

  const persp = getCurrentPerspective();
  const node = getCurrentNode();
  const slices = getCurrentSlices();
  const levelNum = state.path.length + 1;
  const atLeaves = isLeafLevel();
  const flatMode = isFlatGroupMode();

  const rOuter = flatMode ? 142 : R_OUTER;
  const rInner = flatMode ? 66 : R_INNER;
  const rLabel = flatMode ? 105 : R_LABEL;

  // Colore dinamico sul bordo della lente centrale
  let activeColor = "var(--accent)";
  if (atLeaves && state.activeLeafIdx !== null && slices[state.activeLeafIdx]) {
    const activeSlice = slices[state.activeLeafIdx];
    activeColor = flatMode && activeSlice._group ? activeSlice._group.color : activeSlice.color;
  } else if (node && node.color) {
    activeColor = node.color;
  }
  centerEl?.style.setProperty("--lens-active-color", activeColor);

  if (centerKicker) {
    centerKicker.textContent = flatMode ? "LIVELLO 2" : `LIVELLO ${levelNum}`;
  }

  if (node) {
    centerTitle.textContent = node.shortLabel;
    backBtn.hidden = false;
  } else {
    centerTitle.textContent = persp.id === "competenze" ? "Profilo 360°" : "Per Settore";
    backBtn.hidden = true;
  }

  svg.innerHTML = "";
  svg.classList.toggle("has-selection", atLeaves && state.activeLeafIdx !== null);

  const defs = document.createElementNS(SVG_NS, "defs");
  svg.appendChild(defs);

  if (spinDir === "forward" || spinDir === "back") {
    svg.classList.remove("spin-forward", "spin-back");
    // getBoundingClientRect() forza il reflow anche su elementi SVG (dove offsetWidth è undefined!)
    svg.getBoundingClientRect();
    const animClass = spinDir === "forward" ? "spin-forward" : "spin-back";
    requestAnimationFrame(() => {
      svg.classList.add(animClass);
    });
  }

  const totalWeight = slices.reduce((sum, s) => sum + (s.weight || 1), 0);
  let currentAngle = -90;
  const groupSpans = new Map();

  slices.forEach((slice, idx) => {
    const sliceWeight = slice.weight || 1;
    const stepAngle = (sliceWeight / totalWeight) * 360;
    const startAngle = currentAngle;
    const endAngle = startAngle + stepAngle;
    const midAngle = startAngle + stepAngle / 2;
    currentAngle = endAngle;
    const isSelected = atLeaves && state.activeLeafIdx === idx;

    if (flatMode && slice._group) {
      const gid = slice._group.id;
      if (!groupSpans.has(gid)) {
        groupSpans.set(gid, { group: slice._group, start: startAngle, end: endAngle });
      } else {
        groupSpans.get(gid).end = endAngle;
      }
    }

    const sliceColor = flatMode && slice._group ? slice._group.color : slice.color;
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", describeAnnularSector(CX, CY, rInner, rOuter, startAngle, endAngle));
    path.setAttribute("fill", sliceColor);
    path.setAttribute("class", `slice-path${isSelected ? " is-selected" : ""}`);
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute("aria-label", slice.title);

    const onActivate = () => {
      if (atLeaves) {
        state.activeLeafIdx = idx;
        renderDonut("none");
        renderQuickNote();
        if (flatMode) renderDossierPanel();
      } else {
        state.path.push(slice);
        const entersLeaves = Boolean(
          (slice.flatGroups && slice.children?.length) ||
          (slice.leaves && slice.leaves.length > 0 && !slice.children)
        );
        state.activeLeafIdx = entersLeaves ? 0 : null;
        renderAll("forward");
      }
    };

    path.addEventListener("click", onActivate);
    path.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onActivate();
      }
    });

    svg.appendChild(path);

    const labelPos = polarToCartesian(CX, CY, rLabel, midAngle);
    const text = document.createElementNS(SVG_NS, "text");
    text.setAttribute("x", labelPos.x.toFixed(1));
    text.setAttribute("y", labelPos.y.toFixed(1));
    text.setAttribute("class", "slice-label");
    if (slices.length >= 7) {
      text.style.fontSize = "8.8px";
    }
    text.textContent = slice.shortLabel;
    svg.appendChild(text);
  });

  // Corona esterna con archi e testo curvato lungo il cerchio (solo in flatGroups)
  if (flatMode && groupSpans.size > 0) {
    let arcIdx = 0;
    groupSpans.forEach(({ group, start, end }) => {
      const pad = 2.5;
      const aStart = start + pad;
      const aEnd = end - pad;
      if (aEnd <= aStart) return;

      const decoArc = document.createElementNS(SVG_NS, "path");
      decoArc.setAttribute("d", describeSimpleArc(CX, CY, rOuter + 7, aStart, aEnd, false));
      decoArc.setAttribute("stroke", group.color);
      decoArc.setAttribute("class", "outer-group-arc");
      svg.appendChild(decoArc);

      const mid = ((aStart + aEnd) / 2 + 360) % 360;
      const isBottomHalf = mid > 0 && mid < 180;
      const textRadius = isBottomHalf ? rOuter + 24 : rOuter + 18;
      const pathId = `outer-arc-path-${arcIdx++}`;

      const textPathDef = document.createElementNS(SVG_NS, "path");
      textPathDef.setAttribute("id", pathId);
      textPathDef.setAttribute("d", describeSimpleArc(CX, CY, textRadius, aStart, aEnd, isBottomHalf));
      defs.appendChild(textPathDef);

      const textEl = document.createElementNS(SVG_NS, "text");
      textEl.setAttribute("class", "outer-group-label");
      const tp = document.createElementNS(SVG_NS, "textPath");
      tp.setAttribute("href", `#${pathId}`);
      tp.setAttribute("startOffset", "50%");
      tp.setAttribute("text-anchor", "middle");
      tp.textContent = group.shortLabel;
      textEl.appendChild(tp);
      svg.appendChild(textEl);
    });
  }
}

function renderStatusPill(status) {
  if (!status) return "";
  if (status === "upgrading") {
    return `<span class="status-pill status-upgrading">&#8599; Upgrading</span>`;
  }
  return `<span class="status-pill status-operativo">&#9679; Operativo</span>`;
}

function renderQuickNote() {
  const box = document.getElementById("quick-note-box");
  if (!box) return;
  const persp = getCurrentPerspective();
  const node = getCurrentNode();

  const resolveAppHref = (href) => {
    if (!href) return "#";
    if (href.startsWith("../") && document.body?.dataset.lensStandalone !== "true") {
      return `apps/${href.slice(3)}`;
    }
    return href;
  };

  if (isLeafLevel()) {
    const activeLeaves = isFlatGroupMode() ? getFlatLeaves() : node.leaves;
    const leaf = activeLeaves[state.activeLeafIdx ?? 0];
    const groupPrefix = leaf._group ? `${leaf._group.shortLabel} › ` : "";
    const extLink = leaf.link
      ? `<div><a href="${leaf.link.href}" class="leaf-ext-link" target="_blank" rel="noopener noreferrer">${escapeHtml(leaf.link.label)}</a></div>`
      : "";
    const hasMedia = Boolean(leaf.image || leaf.quote);
    const avatarInner = leaf.image
      ? `<img src="${escapeHtml(leaf.image)}" alt="${escapeHtml(leaf.imageAlt || leaf.title)}" loading="lazy" referrerpolicy="no-referrer" />`
      : getFallbackIconSvg(leaf.icon);
    const mediaHtml = hasMedia
      ? `
        <div class="leaf-media-row">
          <div class="leaf-avatar" style="--leaf-color:${escapeHtml(leaf.color)};" data-fallback-icon="${escapeHtml(leaf.icon || "lens")}">
            ${avatarInner}
          </div>
          <div class="leaf-media-body">
            ${leaf.quote ? `<blockquote class="leaf-quote">${escapeHtml(leaf.quote)}</blockquote>` : ""}
            ${leaf.quoteBy ? `<div class="leaf-quote-by">— ${escapeHtml(leaf.quoteBy)}</div>` : ""}
          </div>
        </div>
      `
      : "";
    box.style.borderLeftColor = leaf.color;
    box.innerHTML = `
      <div class="quick-note-head">
        <span class="quick-note-title">${escapeHtml(groupPrefix + leaf.title)}</span>
        ${renderStatusPill(leaf.status)}
      </div>
      ${mediaHtml}
      <p class="quick-note-text">${escapeHtml(leaf.note)}</p>
      ${extLink}
    `;
    const avatarImg = box.querySelector(".leaf-avatar img");
    if (avatarImg) {
      avatarImg.addEventListener("error", () => {
        const wrap = avatarImg.parentElement;
        if (wrap) {
          wrap.innerHTML = getFallbackIconSvg(wrap.dataset.fallbackIcon);
        }
      });
    }
    return;
  }

  if (node) {
    box.style.borderLeftColor = node.color;
    const fullText = node.description || node.summary || "";
    const ctaHtml = node.cta
      ? `<div style="margin-top:0.65rem;"><a href="${resolveAppHref(node.cta.href)}" class="btn btn-primary btn-mono" style="padding:0.35rem 0.7rem; font-size:0.75rem;">${escapeHtml(node.cta.label)}</a></div>`
      : "";
    box.innerHTML = `
      <div class="quick-note-head">
        <span class="quick-note-title">${escapeHtml(node.title)}</span>
        ${renderStatusPill(node.status)}
      </div>
      <p class="quick-note-text">${escapeHtml(fullText)}</p>
      ${ctaHtml}
    `;
    return;
  }

  box.style.borderLeftColor = "var(--accent)";
  box.innerHTML = `
    <div class="quick-note-head">
      <span class="quick-note-title">Esplorazione interattiva</span>
    </div>
    <p class="quick-note-text">${escapeHtml(persp.intro)}</p>
  `;
}

/**
 * Scheda Dossier (mostra il nodo di contesto completo e resta stabile mentre si sfogliano le foglie).
 */
function renderDossierPanel() {
  const panel = document.getElementById("detail-panel");
  if (!panel) return;

  const persp = getCurrentPerspective();
  let node = getCurrentNode();

  if (isFlatGroupMode()) {
    const activeLeaf = getFlatLeaves()[state.activeLeafIdx ?? 0];
    if (activeLeaf && activeLeaf._group) {
      node = activeLeaf._group;
    }
  }

  if (!node) {
    panel.innerHTML = `
      <p class="card-kicker">DOSSIER // PANORAMICA</p>
      <h2 style="margin:0 0 0.6rem 0; font-size:1.3rem;">Tocca una fetta per esplorare</h2>
      <p style="color:var(--text-secondary);">
        Ogni area della ruota si apre progressivamente nei suoi dettagli, con ampiezza proporzionata e badge <strong>Operativo / Upgrading</strong>.
      </p>
      <div class="tag-list" style="margin-top:1rem;">
        ${persp.areas.map((a) => `<span class="tag">${escapeHtml(a.title)}</span>`).join("")}
      </div>
    `;
    return;
  }

  // Se il nodo ha sotto-categorie (children) ma non ha highlights propri, mostra l'elenco dei figli
  const hasHighlights = Array.isArray(node.highlights) && node.highlights.length > 0;
  const listHtml = hasHighlights
    ? node.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")
    : (node.children || node.leaves || [])
        .map((c) => `<li><strong>${escapeHtml(c.title)}:</strong> ${escapeHtml(c.description || c.note || "")}</li>`)
        .join("");

  const tagsHtml = (node.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
  const resolveAppHref = (href) => {
    if (!href) return "#";
    if (href.startsWith("../") && document.body?.dataset.lensStandalone !== "true") {
      return `apps/${href.slice(3)}`;
    }
    return href;
  };
  const ctaHtml = node.cta
    ? `<div style="margin-top:1.15rem;"><a href="${resolveAppHref(node.cta.href)}" class="btn btn-primary btn-mono">${escapeHtml(node.cta.label)}</a></div>`
    : "";

  const kickerPath = state.path.map((n) => n.shortLabel.toUpperCase()).join(" › ");

  panel.innerHTML = `
    <div class="quick-note-head" style="margin-bottom:0.35rem;">
      <p class="card-kicker" style="margin:0;">DOSSIER // ${escapeHtml(kickerPath)}</p>
      ${renderStatusPill(node.status)}
    </div>
    <h2 style="margin:0 0 0.5rem 0; font-size:1.3rem;">${escapeHtml(node.title)}</h2>
    <p style="color:var(--text-primary);">${escapeHtml(node.description || node.summary || "")}</p>
    ${listHtml ? `<ul class="detail-highlights">${listHtml}</ul>` : ""}
    ${tagsHtml ? `<div class="tag-list">${tagsHtml}</div>` : ""}
    ${ctaHtml}
  `;
}

/* --- Geometria SVG Anello --- */
function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeSimpleArc(cx, cy, radius, startAngle, endAngle, reverse) {
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  if (!reverse) {
    const s = polarToCartesian(cx, cy, radius, startAngle);
    const e = polarToCartesian(cx, cy, radius, endAngle);
    return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
  }
  const s = polarToCartesian(cx, cy, radius, endAngle);
  const e = polarToCartesian(cx, cy, radius, startAngle);
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 0 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

function describeAnnularSector(cx, cy, rInner, rOuter, startAngle, endAngle) {
  const outerStart = polarToCartesian(cx, cy, rOuter, startAngle);
  const outerEnd = polarToCartesian(cx, cy, rOuter, endAngle);
  const innerEnd = polarToCartesian(cx, cy, rInner, endAngle);
  const innerStart = polarToCartesian(cx, cy, rInner, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
