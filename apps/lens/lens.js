/**
 * lens.js — Motore SVG puro a 3 livelli con animazione "Ruota della Fortuna".
 * - Livello 1: Macro-aree (4 tonalità editoriali distinte)
 * - Livello 2: Categorie specifiche (ricompone l'anello a 360° + aggiorna Scheda Dossier)
 * - Livello 3: Voci sintetiche immediate nell'anello + box rapido (zero scroll su smartphone;
 *              la Scheda Dossier del Livello 2 rimane stabile sotto/a fianco!)
 */

import { initThemeToggle } from "../../js/components/theme.js";
import { LENS_PERSPECTIVES } from "./lens-data.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const CX = 180;
const CY = 180;
const R_OUTER = 162;
const R_INNER = 96;
const R_LABEL = 129;

let state = {
  perspectiveId: "competenze",
  activeAreaId: null,   // Livello 2 attivo
  activeItemId: null,   // Livello 3 attivo (entra nelle foglie)
  activeLeafIdx: null,  // Foglia selezionata nel Livello 3
};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initLensControls();
  renderAll("none");
});

function initLensControls() {
  document.getElementById("persp-competenze")?.addEventListener("click", () => setPerspective("competenze"));
  document.getElementById("persp-settori")?.addEventListener("click", () => setPerspective("settori"));
  document.getElementById("center-back-btn")?.addEventListener("click", goBackOneLevel);
}

function goBackOneLevel() {
  if (state.activeItemId) {
    state.activeItemId = null;
    state.activeLeafIdx = null;
    renderAll("back");
  } else if (state.activeAreaId) {
    state.activeAreaId = null;
    state.activeItemId = null;
    state.activeLeafIdx = null;
    renderAll("back");
  }
}

function setPerspective(id) {
  if (state.perspectiveId === id && !state.activeAreaId) return;
  state.perspectiveId = id;
  state.activeAreaId = null;
  state.activeItemId = null;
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

function getActiveArea() {
  if (!state.activeAreaId) return null;
  return getCurrentPerspective().areas.find((a) => a.id === state.activeAreaId) || null;
}

function getActiveItem() {
  const area = getActiveArea();
  if (!area || !state.activeItemId) return null;
  return area.children.find((c) => c.id === state.activeItemId) || null;
}

function renderAll(spinDir = "none") {
  renderBreadcrumb();
  renderDonutAndPills(spinDir);
  renderQuickNote();
  renderDossierPanel();
}

function renderBreadcrumb() {
  const nav = document.getElementById("lens-breadcrumb");
  if (!nav) return;
  const persp = getCurrentPerspective();
  const area = getActiveArea();
  const item = getActiveItem();

  nav.innerHTML = "";

  const rootBtn = document.createElement("button");
  rootBtn.type = "button";
  rootBtn.className = "crumb-btn";
  rootBtn.textContent = persp.id === "competenze" ? "Profilo 360°" : "Settori";
  rootBtn.addEventListener("click", () => {
    if (!state.activeAreaId) return;
    state.activeAreaId = null;
    state.activeItemId = null;
    state.activeLeafIdx = null;
    renderAll("back");
  });
  nav.appendChild(rootBtn);

  if (area) {
    nav.appendChild(createSep());
    const areaBtn = document.createElement("button");
    areaBtn.type = "button";
    areaBtn.className = "crumb-btn";
    areaBtn.textContent = area.shortLabel;
    areaBtn.addEventListener("click", () => {
      if (!state.activeItemId) return;
      state.activeItemId = null;
      state.activeLeafIdx = null;
      renderAll("back");
    });
    nav.appendChild(areaBtn);
  }

  if (item) {
    nav.appendChild(createSep());
    const span = document.createElement("span");
    span.textContent = item.shortLabel;
    nav.appendChild(span);
  }
}

function createSep() {
  const sep = document.createElement("span");
  sep.textContent = "›";
  sep.setAttribute("aria-hidden", "true");
  return sep;
}

function renderDonutAndPills(spinDir) {
  const svg = document.getElementById("donut-svg");
  const centerKicker = document.getElementById("center-kicker");
  const centerTitle = document.getElementById("center-title");
  const backBtn = document.getElementById("center-back-btn");

  if (!svg) return;

  const persp = getCurrentPerspective();
  const area = getActiveArea();
  const item = getActiveItem();

  let level = 1;
  let slices = persp.areas;
  if (item && item.leaves?.length) {
    level = 3;
    slices = item.leaves;
    centerKicker.textContent = "LIVELLO 3";
    centerTitle.textContent = item.shortLabel;
    backBtn.hidden = false;
  } else if (area) {
    level = 2;
    slices = area.children;
    centerKicker.textContent = "LIVELLO 2";
    centerTitle.textContent = area.shortLabel;
    backBtn.hidden = false;
  } else {
    centerKicker.textContent = "LIVELLO 1";
    centerTitle.textContent = persp.id === "competenze" ? "Profilo 360°" : "Per Settore";
    backBtn.hidden = true;
  }

  svg.innerHTML = "";

  if (spinDir === "forward" || spinDir === "back") {
    svg.classList.remove("spin-forward", "spin-back");
    void svg.offsetWidth;
    svg.classList.add(spinDir === "forward" ? "spin-forward" : "spin-back");
  }

  const totalWeight = slices.reduce((sum, s) => sum + (s.weight || 1), 0);
  let currentAngle = -90;

  slices.forEach((slice, idx) => {
    const sliceWeight = slice.weight || 1;
    const stepAngle = (sliceWeight / totalWeight) * 360;
    const startAngle = currentAngle;
    const endAngle = startAngle + stepAngle;
    const midAngle = startAngle + stepAngle / 2;
    currentAngle = endAngle;
    const isSelected = level === 3 && state.activeLeafIdx === idx;

    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", describeAnnularSector(CX, CY, R_INNER, R_OUTER, startAngle, endAngle));
    path.setAttribute("fill", slice.color);
    path.setAttribute("class", `slice-path${isSelected ? " is-selected" : ""}`);
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute("aria-label", slice.title);

    const onActivate = () => {
      if (level === 1) {
        state.activeAreaId = slice.id;
        state.activeItemId = null;
        state.activeLeafIdx = null;
        renderAll("forward");
      } else if (level === 2) {
        state.activeItemId = slice.id;
        state.activeLeafIdx = 0;
        renderAll("forward");
      } else {
        state.activeLeafIdx = idx;
        renderDonutAndPills("none");
        renderQuickNote();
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

    const labelPos = polarToCartesian(CX, CY, R_LABEL, midAngle);
    const text = document.createElementNS(SVG_NS, "text");
    text.setAttribute("x", labelPos.x.toFixed(1));
    text.setAttribute("y", labelPos.y.toFixed(1));
    text.setAttribute("class", "slice-label");
    text.textContent = slice.shortLabel;
    svg.appendChild(text);
  });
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
  const area = getActiveArea();
  const item = getActiveItem();
  const jumpLink = `<a href="#detail-panel" class="jump-dossier-link">Leggi scheda Dossier completa &darr;</a>`;

  if (item && item.leaves?.length) {
    const leaf = item.leaves[state.activeLeafIdx ?? 0];
    const extLink = leaf.link
      ? `<div><a href="${leaf.link.href}" class="leaf-ext-link" target="_blank" rel="noopener noreferrer">${escapeHtml(leaf.link.label)}</a></div>`
      : "";
    box.style.borderLeftColor = leaf.color;
    box.innerHTML = `
      <div class="quick-note-head">
        <span class="quick-note-title">${escapeHtml(leaf.title)}</span>
        ${renderStatusPill(leaf.status)}
      </div>
      <p class="quick-note-text">${escapeHtml(leaf.note)}</p>
      ${extLink}
      ${jumpLink}
    `;
    return;
  }

  if (area) {
    box.style.borderLeftColor = area.color;
    box.innerHTML = `
      <div class="quick-note-head">
        <span class="quick-note-title">${escapeHtml(area.title)}</span>
        ${renderStatusPill(area.status)}
      </div>
      <p class="quick-note-text">${escapeHtml(area.summary)}</p>
      ${jumpLink}
    `;
    return;
  }

  box.style.borderLeftColor = "var(--accent)";
  box.innerHTML = `
    <div class="quick-note-head">
      <span class="quick-note-title">Esplorazione a 3 livelli</span>
    </div>
    <p class="quick-note-text">${escapeHtml(persp.intro)}</p>
  `;
}

/**
 * Scheda Dossier (stabile sul Livello 2: non salta quando si cliccano le foglie del Livello 3).
 */
function renderDossierPanel() {
  const panel = document.getElementById("detail-panel");
  if (!panel) return;

  const persp = getCurrentPerspective();
  const area = getActiveArea();
  const item = getActiveItem();

  if (!area) {
    panel.innerHTML = `
      <p class="card-kicker">DOSSIER // PANORAMICA</p>
      <h2 style="margin:0 0 0.6rem 0; font-size:1.3rem;">Tocca una fetta per esplorare</h2>
      <p style="color:var(--text-secondary);">
        Ogni area della ruota si apre in <strong>categorie specifiche (Livello 2)</strong> e poi nei <strong>dettagli sintetici immediati (Livello 3)</strong>, così puoi navigare tutto anche da smartphone senza scorrere.
      </p>
      <div class="tag-list" style="margin-top:1rem;">
        ${persp.areas.map((a) => `<span class="tag">${escapeHtml(a.title)}</span>`).join("")}
      </div>
    `;
    return;
  }

  if (!item) {
    const listHtml = area.children
      .map((c) => `<li><strong>${escapeHtml(c.title)}:</strong> ${escapeHtml(c.description)}</li>`)
      .join("");
    panel.innerHTML = `
      <p class="card-kicker">DOSSIER // ${escapeHtml(area.title.toUpperCase())}</p>
      <h2 style="margin:0 0 0.5rem 0; font-size:1.3rem;">${escapeHtml(area.title)}</h2>
      <p style="color:var(--text-secondary);">${escapeHtml(area.summary)}</p>
      <ul class="detail-highlights">${listHtml}</ul>
    `;
    return;
  }

  const tagsHtml = (item.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
  const listHtml = (item.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("");
  const ctaHtml = item.cta
    ? `<div style="margin-top:1.15rem;"><a href="${item.cta.href}" class="btn btn-primary btn-mono">${escapeHtml(item.cta.label)}</a></div>`
    : "";

  panel.innerHTML = `
    <div class="quick-note-head" style="margin-bottom:0.35rem;">
      <p class="card-kicker" style="margin:0;">DOSSIER // ${escapeHtml(area.shortLabel.toUpperCase())} &rsaquo; ${escapeHtml(item.shortLabel.toUpperCase())}</p>
      ${renderStatusPill(item.status)}
    </div>
    <h2 style="margin:0 0 0.5rem 0; font-size:1.3rem;">${escapeHtml(item.title)}</h2>
    <p style="color:var(--text-primary);">${escapeHtml(item.description)}</p>
    <ul class="detail-highlights">${listHtml}</ul>
    <div class="tag-list">${tagsHtml}</div>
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
