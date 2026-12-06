/**
 * Micro-App: Ispettore Metadati EXIF, SHA-256, Mappa ELA & Confronto 2 Foto (A vs B).
 * Elaborazione 100% client-side (zero richieste esterne, zero dipendenze).
 */

import { initThemeToggle } from "../../js/components/theme.js";
import {
  computeSha256,
  parseJpegExif,
  evaluateAuthenticity,
  parseExifDate,
  generateElaDataUrl,
} from "../../js/utils/forensics.js";

const DEMO_PAIR = {
  a: { url: "../../assets/img/foto_Repo_Gen/Foto3.jpg", name: "Foto3.jpg (Originale)" },
  b: { url: "../../assets/img/foto_Repo_Gen/Foto4.jpg", name: "Foto4.jpg (Alterata AI)" },
};

let compareState = { a: null, b: null };

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initTabs();
  initSingleInspector();
  initCompareInspector();
});

function initTabs() {
  const tabSingle = document.getElementById("tab-single");
  const tabCompare = document.getElementById("tab-compare");
  const panelSingle = document.getElementById("panel-single");
  const panelCompare = document.getElementById("panel-compare");

  const activate = (mode) => {
    const isSingle = mode === "single";
    tabSingle.classList.toggle("is-active", isSingle);
    tabCompare.classList.toggle("is-active", !isSingle);
    tabSingle.setAttribute("aria-selected", String(isSingle));
    tabCompare.setAttribute("aria-selected", String(!isSingle));
    panelSingle.hidden = !isSingle;
    panelCompare.hidden = isSingle;
  };

  tabSingle?.addEventListener("click", () => activate("single"));
  tabCompare?.addEventListener("click", () => activate("compare"));

  if (window.location.hash === "#confronto") {
    activate("compare");
  }
}

/* --- MODALITÀ 1: ANALISI SINGOLA + ELA --- */
function initSingleInspector() {
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("file-input");
  const copyBtn = document.getElementById("copy-hash-btn");

  if (!dropZone || !fileInput) return;

  dropZone.addEventListener("click", () => fileInput.click());
  dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });

  ["dragenter", "dragover"].forEach((evt) => {
    dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropZone.classList.add("is-dragover");
    });
  });

  ["dragleave", "drop"].forEach((evt) => {
    dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropZone.classList.remove("is-dragover");
    });
  });

  dropZone.addEventListener("drop", (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) analyzeSingleFile(file);
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (file) analyzeSingleFile(file);
  });

  copyBtn?.addEventListener("click", async () => {
    const hashText = document.getElementById("sha256-value")?.textContent || "";
    if (!hashText) return;
    try {
      await navigator.clipboard.writeText(hashText);
      copyBtn.textContent = "Copiato!";
      setTimeout(() => {
        copyBtn.textContent = "Copia SHA-256";
      }, 1800);
    } catch {
      copyBtn.textContent = "Copia non riuscita";
    }
  });
}

async function analyzeSingleFile(file) {
  const resultsEl = document.getElementById("results");
  const shaEl = document.getElementById("sha256-value");
  const fileBody = document.getElementById("file-meta-body");
  const exifBody = document.getElementById("exif-meta-body");
  const alertEl = document.getElementById("privacy-alert");
  const elaCard = document.getElementById("single-ela-card");
  const previewImg = document.getElementById("preview-img");
  const elaImg = document.getElementById("single-ela-img");

  resultsEl.hidden = false;
  shaEl.textContent = "Calcolo impronta SHA-256...";

  const info = await inspectFileObject(file);
  shaEl.textContent = info.sha256;

  renderTableRows(fileBody, [
    ["Nome file", info.name],
    ["Tipo MIME", info.mime],
    ["Dimensione", `${formatBytes(info.size)} (${info.size.toLocaleString("it-IT")} byte)`],
    ["Ultima modifica", info.lastModified],
    ["Esito metadati", info.auth.label],
  ]);

  const exifRows =
    info.exif.status === "not-jpeg"
      ? [["Stato EXIF", "File non JPEG: analisi EXIF fotocamera non applicabile."]]
      : [
          ...(info.exif.entries.length > 0 ? info.exif.entries : [["Tag EXIF", "Nessun tag fotocamera rilevato"]]),
          [
            "Coordinate GPS",
            info.exif.gps
              ? `${info.exif.gps.lat.toFixed(6)}, ${info.exif.gps.lon.toFixed(6)}`
              : "Non presenti",
          ],
        ];
  renderTableRows(exifBody, exifRows);

  if (info.auth.status === "anomaly") {
    setAlert(alertEl, "warn", `${info.auth.label} — Motivi: ${info.auth.reasons.join("; ")}.`);
  } else if (info.exif.gps) {
    setAlert(
      alertEl,
      "warn",
      `Metadati fotocamera integri, ma sono presenti coordinate GPS (${info.exif.gps.lat.toFixed(5)}, ${info.exif.gps.lon.toFixed(5)}). Attenzione OPSEC prima di condividere online.`
    );
  } else {
    setAlert(alertEl, "ok", `${info.auth.label} · Elaborazione completata al 100% in locale.`);
  }

  if (info.dataUrl && info.mime.startsWith("image/")) {
    previewImg.src = info.dataUrl;
    elaImg.src = info.elaUrl || info.dataUrl;
    elaCard.hidden = false;
  } else {
    elaCard.hidden = true;
  }
}

/* --- MODALITÀ 2: CONFRONTO 2 FOTO (A vs B) --- */
function initCompareInspector() {
  const inputA = document.getElementById("compare-file-a");
  const inputB = document.getElementById("compare-file-b");
  const demoBtn = document.getElementById("load-demo-pair-btn");

  inputA?.addEventListener("change", async () => {
    const file = inputA.files?.[0];
    if (!file) return;
    compareState.a = await inspectFileObject(file);
    renderComparison();
  });

  inputB?.addEventListener("change", async () => {
    const file = inputB.files?.[0];
    if (!file) return;
    compareState.b = await inspectFileObject(file);
    renderComparison();
  });

  demoBtn?.addEventListener("click", async () => {
    demoBtn.disabled = true;
    demoBtn.textContent = "Analisi coppia demo in corso...";
    try {
      const [fileA, fileB] = await Promise.all([
        fetchAsFile(DEMO_PAIR.a.url, DEMO_PAIR.a.name),
        fetchAsFile(DEMO_PAIR.b.url, DEMO_PAIR.b.name),
      ]);
      compareState.a = await inspectFileObject(fileA);
      compareState.b = await inspectFileObject(fileB);
      renderComparison();
    } catch {
      const verdictEl = document.getElementById("compare-verdict");
      document.getElementById("compare-results").hidden = false;
      setAlert(
        verdictEl,
        "warn",
        "Impossibile caricare i file demo in modalità file:// — avvia il sito con Live Server o python -m http.server 8080."
      );
    } finally {
      demoBtn.disabled = false;
      demoBtn.textContent = "Carica Demo: Foto 3 (Originale) vs Foto 4 (Alterata AI)";
    }
  });
}

function renderComparison() {
  if (!compareState.a || !compareState.b) return;
  const a = compareState.a;
  const b = compareState.b;

  document.getElementById("compare-results").hidden = false;
  document.getElementById("th-name-a").textContent = a.name;
  document.getElementById("th-name-b").textContent = b.name;

  // Valutazione cronologica & autenticità
  const dateA = parseExifDate(a.exif.dateTimeOriginal);
  const dateB = parseExifDate(b.exif.dateTimeOriginal);
  let chronoNote = "Non confrontabile (timestamp EXIF mancante su almeno una foto).";
  if (dateA && dateB) {
    if (dateA < dateB) chronoNote = `${a.name} risulta scattata PRIMA di ${b.name}.`;
    else if (dateB < dateA) chronoNote = `${b.name} risulta scattata PRIMA di ${a.name}.`;
    else chronoNote = "Stesso timestamp di scatto originale.";
  } else if (dateA && !dateB) {
    chronoNote = `Solo ${a.name} conserva la data di scatto originale (${a.exif.dateTimeOriginal}); ${b.name} ne è priva.`;
  } else if (!dateA && dateB) {
    chronoNote = `Solo ${b.name} conserva la data di scatto originale (${b.exif.dateTimeOriginal}); ${a.name} ne è priva.`;
  }

  const sameHash = a.sha256 === b.sha256;
  const verdictEl = document.getElementById("compare-verdict");
  if (sameHash) {
    setAlert(verdictEl, "ok", "ESITO CONFRONTO: I due file sono identici bit-per-bit (stessa impronta SHA-256).");
  } else {
    const summaryParts = [
      `File differenti (SHA-256 diverso).`,
      `Foto A: ${a.auth.label}.`,
      `Foto B: ${b.auth.label}${b.auth.reasons.length ? ` (${b.auth.reasons.join("; ")})` : ""}.`,
      chronoNote,
    ];
    setAlert(verdictEl, "warn", `ESITO CONFRONTO: ${summaryParts.join(" ")}`);
  }

  const tbody = document.getElementById("compare-table-body");
  tbody.innerHTML = "";
  const rows = [
    ["Dimensione", formatBytes(a.size), formatBytes(b.size)],
    ["Impronta SHA-256", a.sha256.slice(0, 24) + "...", b.sha256.slice(0, 24) + "..."],
    [
      "Dispositivo (Make/Model)",
      [a.exif.make, a.exif.model].filter(Boolean).join(" ") || "Assente",
      [b.exif.make, b.exif.model].filter(Boolean).join(" ") || "Assente",
    ],
    ["Data/Ora Scatto EXIF", a.exif.dateTimeOriginal || "Assente", b.exif.dateTimeOriginal || "Assente"],
    ["Software Rilevato", a.exif.software || "Nessuno", b.exif.software || "Nessuno"],
    [
      "Coordinate GPS",
      a.exif.gps ? `${a.exif.gps.lat.toFixed(5)}, ${a.exif.gps.lon.toFixed(5)}` : "Assenti",
      b.exif.gps ? `${b.exif.gps.lat.toFixed(5)}, ${b.exif.gps.lon.toFixed(5)}` : "Assenti",
    ],
    ["Valutazione Tecnica", a.auth.label, b.auth.label],
  ];

  rows.forEach(([param, valA, valB]) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    const tdA = document.createElement("td");
    const tdB = document.createElement("td");
    th.textContent = param;
    tdA.textContent = valA;
    tdB.textContent = valB;
    if (param.includes("SHA-256") || param.includes("GPS")) {
      tdA.className = "mono";
      tdB.className = "mono";
    }
    tr.append(th, tdA, tdB);
    tbody.appendChild(tr);
  });

  document.getElementById("cmp-img-a").src = a.dataUrl;
  document.getElementById("cmp-ela-a").src = a.elaUrl || a.dataUrl;
  document.getElementById("cmp-img-b").src = b.dataUrl;
  document.getElementById("cmp-ela-b").src = b.elaUrl || b.dataUrl;
}

/* --- Utility --- */
async function inspectFileObject(file) {
  const buffer = await file.arrayBuffer();
  const sha256 = await computeSha256(buffer);
  const exif = parseJpegExif(buffer);
  const auth = evaluateAuthenticity(exif);
  const mime = file.type || "image/jpeg";
  let dataUrl = null;
  let elaUrl = null;

  if (mime.startsWith("image/")) {
    dataUrl = await blobToDataUrl(new Blob([buffer], { type: mime }));
    try {
      elaUrl = await generateElaDataUrl(dataUrl, 0.9, 15);
    } catch {
      elaUrl = null;
    }
  }

  return {
    name: file.name,
    mime,
    size: file.size,
    lastModified: new Date(file.lastModified).toLocaleString("it-IT"),
    sha256,
    exif,
    auth,
    dataUrl,
    elaUrl,
  };
}

async function fetchAsFile(url, name) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const blob = await res.blob();
  return new File([blob], name, { type: blob.type || "image/jpeg" });
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function renderTableRows(tbody, rows) {
  tbody.innerHTML = "";
  rows.forEach(([key, val]) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    const td = document.createElement("td");
    th.textContent = key;
    td.textContent = val;
    tr.append(th, td);
    tbody.appendChild(tr);
  });
}

function setAlert(el, level, text) {
  el.className = `alert-box ${level === "warn" ? "alert-warn" : "alert-ok"}`;
  el.textContent = text;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
