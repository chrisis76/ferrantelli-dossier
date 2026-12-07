/**
 * lens.js — Motore SVG puro ricorsivo (supporta Livello 1, 2, 3, 4+ senza limiti!)
 * con fette pesate proporzionalmente (weight), animazione "Ruota della Fortuna",
 * badge Operativo / Upgrading e link cliccabili (es. ricerca YouTube).
 */

import { initThemeToggle } from "../../js/components/theme.js";
import { LENS_PERSPECTIVES } from "./lens-data.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const CX = 180;
const CY = 180;
const R_OUTER = 170;
const R_INNER = 72;
const R_LABEL = 122;

let state = {
  perspectiveId: "competenze",
  path: [],            // Array di nodi attraversati (es. [Area, Categoria] o [Area, Categoria, SottoCat])
  activeLeafIdx: null, // Indice della foglia selezionata quando il nodo corrente ha .leaves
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

function isLeafLevel() {
  const node = getCurrentNode();
  return Boolean(node && node.leaves && node.leaves.length > 0 && (!node.children || node.children.length === 0));
}

function getCurrentSlices() {
  const node = getCurrentNode();
  if (!node) return getCurrentPerspective().areas;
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
  const centerKicker = document.getElementById("center-kicker");
  const centerTitle = document.getElementById("center-title");
  const backBtn = document.getElementById("center-back-btn");

  if (!svg) return;

  const persp = getCurrentPerspective();
  const node = getCurrentNode();
  const slices = getCurrentSlices();
  const levelNum = state.path.length + 1;
  const atLeaves = isLeafLevel();

  centerKicker.textContent = `LIVELLO ${levelNum}`;
  if (node) {
    centerTitle.textContent = node.shortLabel;
    backBtn.hidden = false;
  } else {
    centerTitle.textContent = persp.id === "competenze" ? "Profilo 360°" : "Per Settore";
    backBtn.hidden = true;
  }

  svg.innerHTML = "";
  svg.classList.toggle("has-selection", atLeaves && state.activeLeafIdx !== null);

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

  slices.forEach((slice, idx) => {
    const sliceWeight = slice.weight || 1;
    const stepAngle = (sliceWeight / totalWeight) * 360;
    const startAngle = currentAngle;
    const endAngle = startAngle + stepAngle;
    const midAngle = startAngle + stepAngle / 2;
    currentAngle = endAngle;
    const isSelected = atLeaves && state.activeLeafIdx === idx;

    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", describeAnnularSector(CX, CY, R_INNER, R_OUTER, startAngle, endAngle));
    path.setAttribute("fill", slice.color);
    path.setAttribute("class", `slice-path${isSelected ? " is-selected" : ""}`);
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute("aria-label", slice.title);

    const onActivate = () => {
      if (atLeaves) {
        state.activeLeafIdx = idx;
        renderDonut("none");
        renderQuickNote();
      } else {
        state.path.push(slice);
        state.activeLeafIdx = slice.leaves && slice.leaves.length > 0 && !slice.children ? 0 : null;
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

    const labelPos = polarToCartesian(CX, CY, R_LABEL, midAngle);
    const text = document.createElementNS(SVG_NS, "text");
    text.setAttribute("x", labelPos.x.toFixed(1));
    text.setAttribute("y", labelPos.y.toFixed(1));
    text.setAttribute("class", "slice-label");
    // Riduce leggermente il font se ci sono 7+ spicchi (es. 8 film)
    if (slices.length >= 7) {
      text.style.fontSize = "9.5px";
    }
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
  const node = getCurrentNode();
  const jumpLink = `<a href="#detail-panel" class="jump-dossier-link">Leggi scheda Dossier completa &darr;</a>`;

  if (isLeafLevel()) {
    const leaf = node.leaves[state.activeLeafIdx ?? 0];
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

  if (node) {
    box.style.borderLeftColor = node.color;
    box.innerHTML = `
      <div class="quick-note-head">
        <span class="quick-note-title">${escapeHtml(node.title)}</span>
        ${renderStatusPill(node.status)}
      </div>
      <p class="quick-note-text">${escapeHtml(node.summary || node.description || "")}</p>
      ${jumpLink}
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
  const node = getCurrentNode();

  if (!node) {
    panel.innerHTML = `
      <p class="card-kicker">DOSSIER // PANORAMICA</p>
      <h2 style="margin:0 0 0.6rem 0; font-size:1.3rem;">Tocca una fetta per esplorare</h2>
      <p style="color:var(--text-secondary);">
        Ogni area della ruota si ricompone a 360° scendendo nei dettagli (fino al <strong>3° e 4° livello</strong>), con ampiezza proporzionata e badge <strong>Operativo / Upgrading</strong>.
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
  const ctaHtml = node.cta
    ? `<div style="margin-top:1.15rem;"><a href="${node.cta.href}" class="btn btn-primary btn-mono">${escapeHtml(node.cta.label)}</a></div>`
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
