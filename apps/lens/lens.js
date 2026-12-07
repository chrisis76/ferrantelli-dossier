/**
 * lens.js — Motore SVG puro + Vanilla JS per "Dossier Lens".
 * Zero librerie esterne, ricomposizione completa a 360° al drill-down,
 * navigazione da mouse, touch e tastiera.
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
  activeAreaId: null,
  activeItemId: null,
};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initLensControls();
  renderAll(false);
});

function initLensControls() {
  document.getElementById("persp-competenze")?.addEventListener("click", () => {
    setPerspective("competenze");
  });
  document.getElementById("persp-settori")?.addEventListener("click", () => {
    setPerspective("settori");
  });
  document.getElementById("center-back-btn")?.addEventListener("click", () => {
    state.activeAreaId = null;
    state.activeItemId = null;
    renderAll(true);
  });
}

function setPerspective(id) {
  if (state.perspectiveId === id && !state.activeAreaId) return;
  state.perspectiveId = id;
  state.activeAreaId = null;
  state.activeItemId = null;

  const btnComp = document.getElementById("persp-competenze");
  const btnSett = document.getElementById("persp-settori");
  const isComp = id === "competenze";
  btnComp?.classList.toggle("is-active", isComp);
  btnSett?.classList.toggle("is-active", !isComp);
  btnComp?.setAttribute("aria-selected", String(isComp));
  btnSett?.setAttribute("aria-selected", String(!isComp));

  renderAll(true);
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

function renderAll(animate = false) {
  const persp = getCurrentPerspective();
  const introEl = document.getElementById("lens-intro");
  if (introEl) introEl.textContent = persp.intro;

  renderBreadcrumb();
  renderDonutAndLegend(animate);
  renderDetailPanel();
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
  rootBtn.textContent = persp.id === "competenze" ? "Profilo 360°" : "Settori di Interesse";
  rootBtn.addEventListener("click", () => {
    state.activeAreaId = null;
    state.activeItemId = null;
    renderAll(true);
  });
  nav.appendChild(rootBtn);

  if (area) {
    nav.appendChild(createSep());
    const areaBtn = document.createElement("button");
    areaBtn.type = "button";
    areaBtn.className = "crumb-btn";
    areaBtn.textContent = area.title;
    areaBtn.addEventListener("click", () => {
      state.activeItemId = null;
      renderAll(false);
    });
    nav.appendChild(areaBtn);
  }

  if (item) {
    nav.appendChild(createSep());
    const span = document.createElement("span");
    span.textContent = item.title;
    nav.appendChild(span);
  }
}

function createSep() {
  const sep = document.createElement("span");
  sep.textContent = "/";
  sep.setAttribute("aria-hidden", "true");
  return sep;
}

function renderDonutAndLegend(animate) {
  const svg = document.getElementById("donut-svg");
  const legend = document.getElementById("legend-list");
  const centerKicker = document.getElementById("center-kicker");
  const centerTitle = document.getElementById("center-title");
  const backBtn = document.getElementById("center-back-btn");

  if (!svg || !legend) return;

  const persp = getCurrentPerspective();
  const area = getActiveArea();
  const slices = area ? area.children : persp.areas;

  // Centro del cerchio
  if (area) {
    centerKicker.textContent = "LIVELLO 2";
    centerTitle.textContent = area.shortLabel;
    backBtn.hidden = false;
  } else {
    centerKicker.textContent = "LIVELLO 1";
    centerTitle.textContent = persp.id === "competenze" ? "Profilo 360°" : "Per Settore";
    backBtn.hidden = true;
  }

  // Ridisegna SVG a 360°
  svg.innerHTML = "";
  legend.innerHTML = "";

  if (animate) {
    svg.classList.remove("is-transitioning");
    void svg.offsetWidth; // trigger reflow per riavviare animazione CSS
    svg.classList.add("is-transitioning");
  }

  const count = slices.length;
  const stepAngle = 360 / count;

  slices.forEach((slice, idx) => {
    const startAngle = -90 + idx * stepAngle;
    const endAngle = startAngle + stepAngle;
    const midAngle = startAngle + stepAngle / 2;
    const isSelected = Boolean(area && state.activeItemId === slice.id);

    // Path SVG dello spicchio
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", describeAnnularSector(CX, CY, R_INNER, R_OUTER, startAngle, endAngle));
    path.setAttribute("fill", slice.color);
    path.setAttribute("class", `slice-path${isSelected ? " is-selected" : ""}`);
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute("aria-label", slice.title);

    const onActivate = () => {
      if (!area) {
        state.activeAreaId = slice.id;
        state.activeItemId = slice.children[0]?.id || null;
        renderAll(true);
      } else {
        state.activeItemId = slice.id;
        renderAll(false);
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

    // Etichetta breve sullo spicchio
    const labelPos = polarToCartesian(CX, CY, R_LABEL, midAngle);
    const text = document.createElementNS(SVG_NS, "text");
    text.setAttribute("x", labelPos.x.toFixed(1));
    text.setAttribute("y", labelPos.y.toFixed(1));
    text.setAttribute("class", "slice-label");
    text.textContent = slice.shortLabel;
    svg.appendChild(text);

    // Voce cliccabile nella legenda
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `legend-btn${isSelected ? " is-active" : ""}`;
    btn.innerHTML = `
      <span class="legend-left">
        <span class="legend-dot" style="background:${slice.color};"></span>
        <span>${escapeHtml(slice.title)}</span>
      </span>
      <span class="mono" style="font-size:0.75rem; color:var(--text-muted);">${area ? "Dettaglio" : `${slice.children.length} voci →`}</span>
    `;
    btn.addEventListener("click", onActivate);
    legend.appendChild(btn);
  });
}

function renderDetailPanel() {
  const panel = document.getElementById("detail-panel");
  if (!panel) return;

  const persp = getCurrentPerspective();
  const area = getActiveArea();
  const item = getActiveItem();

  if (!area) {
    panel.innerHTML = `
      <p class="card-kicker">INDAGINE GUIDATA // LIVELLO 1</p>
      <h2 style="margin:0 0 0.75rem 0; font-size:1.35rem;">Seleziona un'area per iniziare</h2>
      <p style="color:var(--text-secondary);">
        Clicca su una delle <strong>${persp.areas.length} macro-aree</strong> del grafico (o della legenda) per ricomporre l'intero anello a 360° e approfondire competenze, esperienze reali, lingue, libri, film e canali seguiti.
      </p>
      <div class="tag-list" style="margin-top:1.25rem;">
        ${persp.areas.map((a) => `<span class="tag">${escapeHtml(a.shortLabel)} (${a.children.length})</span>`).join("")}
      </div>
    `;
    return;
  }

  if (!item) {
    panel.innerHTML = `
      <p class="card-kicker">AREA ATTIVA // ${escapeHtml(area.shortLabel.toUpperCase())}</p>
      <h2 style="margin:0 0 0.75rem 0; font-size:1.35rem;">${escapeHtml(area.title)}</h2>
      <p style="color:var(--text-secondary);">${escapeHtml(area.summary)}</p>
      <p class="form-note">Clicca su uno spicchio dell'anello per leggere la scheda di dettaglio.</p>
    `;
    return;
  }

  const tagsHtml = (item.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
  const listHtml = (item.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("");
  const ctaHtml = item.cta
    ? `<div style="margin-top:1.25rem;"><a href="${item.cta.href}" class="btn btn-primary btn-mono">${escapeHtml(item.cta.label)}</a></div>`
    : "";

  panel.innerHTML = `
    <p class="card-kicker">${escapeHtml(area.title.toUpperCase())} // DETTAGLIO</p>
    <h2 style="margin:0 0 0.6rem 0; font-size:1.35rem;">${escapeHtml(item.title)}</h2>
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
