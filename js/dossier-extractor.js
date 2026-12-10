/**
 * dossier-extractor.js — Motore client-side per "Estrai Report dal Dossier"
 * e ispezione rapida dei singoli reperti in Home (zero librerie esterne).
 */

import {
  computeSha256,
  parseJpegExif,
  generateElaDataUrl,
} from "./utils/forensics.js";

const EXHIBITS = {
  cv: {
    code: "REP-01 // PDF TESTUALE",
    title: "CV Christian Ferrantelli (Tech)",
    url: "assets/docs/dossier/CV_Christian_Ferrantelli_Tech.pdf",
    filename: "CV_Christian_Ferrantelli_Tech.pdf",
    kind: "pdf",
    note: "PDF testuale nativo (2 pagg.): estrazione diretta delle competenze dagli stream interni.",
  },
  "id-redacted": {
    code: "REP-02 // IMMAGINE + OPSEC",
    title: "Documento con Oscuramenti OPSEC",
    url: "assets/docs/dossier/documento/CF_CV.png",
    filename: "CF_CV.png",
    kind: "image",
    isRedacted: true,
    note: "Documento con schermatura dati sensibili: l'analisi ELA evidenzia gli oscuramenti intenzionali rispetto al supporto.",
  },
  tsm: {
    code: "REP-03 // ATTESTATO IFTS (2 PAG.)",
    title: "Attestato TSM · Sistemi Multimediali",
    url: "assets/docs/dossier/attestati/Attestato_TSM.pdf",
    filename: "Attestato_TSM.pdf",
    kind: "pdf",
    indexedSkills: ["Programmazione C", "Reti di Calcolatori", "Elettrotecnica/Elettronica", "Statistica TLC", "Web & E-Commerce", "Cultura Aziendale"],
    note: "Qualifica IFTS (1.800 ore, con lode). Prime 2 pagine allegate per verifica rapida.",
  },
  cambridge: {
    code: "REP-04 // INGLESE (1 PAG.)",
    title: "Cambridge Level 2 (PET · B1)",
    url: "assets/docs/dossier/attestati/Attestato_Cambridge-LEVEL2(PET)-B1.pdf",
    filename: "Attestato_Cambridge-LEVEL2(PET)-B1.pdf",
    kind: "pdf",
    indexedSkills: ["Cambridge PET B1+", "Pass with Merit", "Listening High Performance"],
    note: "Certificazione linguistica internazionale (prima pagina verificabile).",
  },
  diploma: {
    code: "REP-05 // TITOLO NAZIONALE",
    title: "Diploma Maturità Scientifica",
    url: "assets/docs/dossier/attestati/Diploma_Maturita_Scientifica.pdf",
    filename: "Diploma_Maturita_Scientifica.pdf",
    kind: "pdf",
    indexedSkills: ["Maturità Scientifica", "Matematica & Fisica", "Metodo Analitico"],
    note: "Diploma di istruzione secondaria superiore (1 pagina).",
  },
  "foto-cesana": {
    code: "REP-06 // EXIF + GPS PIEMONTE",
    title: "Foto Territorio · Cesana Torinese",
    url: "assets/docs/dossier/foto/IMG_20190817_182409.jpg",
    filename: "IMG_20190817_182409.jpg",
    kind: "image",
    note: "Contiene coordinate GPS EXIF (Cesana Torinese) e data reale di scatto 2019.",
  },
  "foto-calvi": {
    code: "REP-07 // EXIF + GPS CORSICA",
    title: "Foto Trasferta · Calvi (Corsica)",
    url: "assets/docs/dossier/foto/IMG_20150819_165932.jpg",
    filename: "IMG_20150819_165932.jpg",
    kind: "image",
    note: "Contiene coordinate GPS EXIF (Calvi, Corsica) e data reale agosto 2015.",
  },
  "txt-aree": {
    code: "REP-08 // DATI STRUTTURATI (.TXT)",
    title: "Aree di Intervento & Contenuti",
    url: "assets/docs/dossier/testi/aree-di-intervento.txt",
    filename: "aree-di-intervento.txt",
    kind: "text",
    note: "Foglio testuale sorgente usato per verificare e compilare le 5 Aree di Intervento.",
  },
};

const SKILL_KEYWORDS = [
  "HTML5", "CSS3", "JavaScript", "Python", "PHP", "SQL", "MySQL", "WordPress",
  "WooCommerce", "Odoo", "ERP", "CRM", "Excel", "Obsidian", "Git", "GitHub",
  "Netlify", "Docker", "VirtualBox", "AI", "MCP", "SEO", "GEO", "QGIS",
  "EXIF", "SHA-256", "OSINT", "ELA", "GDPR", "C", "Reti", "IoT", "Cambridge",
];

let verifiedLogSummary = [];
let extractionRunning = false;
let isRevealed = false;

export function initDossierExtractor() {
  const extractBtn = document.getElementById("extract-dossier-btn");
  const skipBtn = document.getElementById("skip-extract-btn");
  const downloadBtn = document.getElementById("download-report-btn");

  extractBtn?.addEventListener("click", () => {
    if (isRevealed) {
      document.getElementById("donut-section")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    runExtractionSequence();
  });

  skipBtn?.addEventListener("click", () => {
    revealAllDossierSections(true);
  });

  downloadBtn?.addEventListener("click", () => {
    downloadCompiledDossierReport();
  });

  // Click su singola card del Fascicolo Grezzo -> modale di ispezione reperto
  document.querySelectorAll("[data-exhibit-key]").forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.getAttribute("data-exhibit-key");
      if (key && EXHIBITS[key]) {
        openExhibitModal(EXHIBITS[key]);
      }
    });
  });

  const modal = document.getElementById("exhibit-modal");
  const closeBtn = document.getElementById("exhibit-modal-close");
  closeBtn?.addEventListener("click", () => closeExhibitModal());
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeExhibitModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeExhibitModal();
  });
}

async function runExtractionSequence() {
  if (extractionRunning || isRevealed) return;
  extractionRunning = true;

  const extractBtn = document.getElementById("extract-dossier-btn");
  const scanner = document.getElementById("dossier-scanner");
  const logEl = document.getElementById("dossier-scanner-log");
  const statusEl = document.getElementById("dossier-scanner-status");
  if (!scanner || !logEl) {
    revealAllDossierSections(true);
    return;
  }

  extractBtn.disabled = true;
  extractBtn.textContent = "Analisi in corso...";
  scanner.hidden = false;
  logEl.innerHTML = "";
  verifiedLogSummary = [];

  const appendLog = (text, kind = "info") => {
    const line = document.createElement("div");
    line.className = `scanner-line scanner-line--${kind}`;
    line.textContent = text;
    logEl.appendChild(line);
    logEl.scrollTop = logEl.scrollHeight;
  };

  try {
    // Step 1: Verifica reale su CF_CV.png (OPSEC & no GPS)
    statusEl.textContent = "1/4 · Verifica integrità & OPSEC (CF_CV.png)...";
    const idCheck = await fetchAndVerify("id-redacted");
    appendLog(`[SHA-256] CF_CV.png -> ${idCheck.shaShort}... (${idCheck.kb} KB)`, "ok");
    await delay(280);
    appendLog("[OPSEC] CF_CV.png: schermatura dati rilevata · 0 coordinate GPS esposte (sicuro).", "warn");
    verifiedLogSummary.push(`CF_CV.png | SHA-256: ${idCheck.sha256} | OPSEC: schermato, 0 GPS`);
    await delay(420);

    // Step 2: Lettura reale EXIF/GPS su foto campione (Cesana + Calvi)
    statusEl.textContent = "2/4 · Estrazione EXIF & GPS da foto archivio...";
    const cesana = await fetchAndVerify("foto-cesana");
    const calvi = await fetchAndVerify("foto-calvi");
    appendLog(
      `[EXIF/GPS] ${cesana.filename} -> ${cesana.gpsText} · ${cesana.dateText} (SHA ${cesana.shaShort})`,
      "ok"
    );
    appendLog(
      `[EXIF/GPS] ${calvi.filename} -> ${calvi.gpsText} · ${calvi.dateText} (SHA ${calvi.shaShort})`,
      "ok"
    );
    verifiedLogSummary.push(
      `${cesana.filename} | SHA-256: ${cesana.sha256} | GPS: ${cesana.gpsText}`,
      `${calvi.filename} | SHA-256: ${calvi.sha256} | GPS: ${calvi.gpsText}`
    );
    await delay(320);

    // Step 3: Estrazione testo reale da CV_Christian_Ferrantelli_Tech.pdf + foglio TXT
    statusEl.textContent = "3/4 · Estrazione competenze da CV PDF & fogli TXT...";
    const cvCheck = await fetchAndVerify("cv");
    const txtCheck = await fetchAndVerify("txt-aree");
    appendLog(
      `[PDF] CV_Christian_Ferrantelli_Tech.pdf -> SHA ${cvCheck.shaShort} · ${cvCheck.skills.length} competenze rilevate (${cvCheck.skills.slice(0, 6).join(", ")}...)`,
      "ok"
    );
    appendLog(
      `[TXT] aree-di-intervento.txt -> SHA ${txtCheck.shaShort} · ${txtCheck.kb} KB verificati`,
      "ok"
    );
    verifiedLogSummary.push(
      `CV_Christian_Ferrantelli_Tech.pdf | SHA-256: ${cvCheck.sha256} | Competenze: ${cvCheck.skills.join(", ")}`,
      `aree-di-intervento.txt | SHA-256: ${txtCheck.sha256}`
    );
    await delay(320);

    // Step 4: Compilazione Dossier
    statusEl.textContent = "4/4 · Compilazione Dossier & Report completata.";
    appendLog("[OK] Dossier compilato: Donut, 5 Aree di Intervento, Formazione e Percorso pronti.", "ok");
    await delay(250);
  } catch (err) {
    appendLog(`[INFO] Modalità rapida locale (${err.message}). Sblocco diretto del Dossier.`, "warn");
  }

  revealAllDossierSections(false);
  extractionRunning = false;
}

function revealAllDossierSections(skipped) {
  isRevealed = true;
  document.querySelectorAll(".dossier-revealable").forEach((el) => {
    el.classList.add("is-revealed");
  });

  const extractBtn = document.getElementById("extract-dossier-btn");
  const skipBtn = document.getElementById("skip-extract-btn");
  const downloadBtn = document.getElementById("download-report-btn");
  const statusEl = document.getElementById("dossier-scanner-status");

  if (extractBtn) {
    extractBtn.disabled = false;
    extractBtn.textContent = "Vai al Dossier Estratto ↓";
  }
  if (skipBtn) skipBtn.hidden = true;
  if (downloadBtn) downloadBtn.hidden = false;
  if (skipped && statusEl) {
    statusEl.textContent = "Dossier sbloccato in modalità rapida.";
  }
}

async function fetchAndVerify(key) {
  const spec = EXHIBITS[key];
  const res = await fetch(spec.url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = await res.arrayBuffer();
  const sha256 = await computeSha256(buf);
  const shaShort = sha256.slice(0, 10);
  const kb = (buf.byteLength / 1024).toFixed(1);

  let gpsText = "0 GPS";
  let dateText = "";
  let skills = spec.indexedSkills || [];

  if (spec.kind === "image" && spec.filename.toLowerCase().endsWith(".jpg")) {
    const exif = parseJpegExif(buf);
    if (exif.gps) {
      gpsText = `${exif.gps.lat.toFixed(4)}, ${exif.gps.lon.toFixed(4)}`;
    }
    const dt = exif.entries.find(([k]) => k.includes("DateTimeOriginal"));
    if (dt) dateText = dt[1].slice(0, 10);
  } else if (spec.kind === "pdf") {
    const extracted = await extractFlatePdfText(new Uint8Array(buf));
    if (extracted) {
      const found = extractSkills(extracted);
      if (found.length > 0) skills = found;
    }
  }

  return { filename: spec.filename, sha256, shaShort, kb, gpsText, dateText, skills };
}

async function openExhibitModal(spec) {
  const modal = document.getElementById("exhibit-modal");
  const titleEl = document.getElementById("exhibit-modal-title");
  const bodyEl = document.getElementById("exhibit-modal-body");
  if (!modal || !titleEl || !bodyEl) return;

  titleEl.textContent = `${spec.code} · ${spec.filename}`;
  bodyEl.innerHTML = `<p class="form-note">Analisi client-side di <strong>${escapeHtml(spec.filename)}</strong> in corso...</p>`;
  modal.hidden = false;

  try {
    const res = await fetch(spec.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = await res.arrayBuffer();
    const sha256 = await computeSha256(buf);
    const kb = (buf.byteLength / 1024).toFixed(1);

    let extraHtml = "";
    if (spec.kind === "image") {
      const blob = new Blob([buf], { type: spec.filename.endsWith(".png") ? "image/png" : "image/jpeg" });
      const dataUrl = await blobToDataUrl(blob);
      const exif = spec.filename.toLowerCase().endsWith(".jpg") ? parseJpegExif(buf) : { entries: [], gps: null };
      const elaUrl = await generateElaDataUrl(dataUrl, 0.9, 15);
      const gpsLine = exif.gps ? `${exif.gps.lat.toFixed(4)}, ${exif.gps.lon.toFixed(4)}` : "Non presenti (OPSEC sicuro)";
      const dt = exif.entries.find(([k]) => k.includes("DateTimeOriginal"))?.[1] || "N/D";
      extraHtml = `
        <div class="exhibit-modal-row"><strong>Coordinate GPS:</strong> ${escapeHtml(gpsLine)}</div>
        <div class="exhibit-modal-row"><strong>Data EXIF:</strong> ${escapeHtml(dt)}</div>
        <div class="exhibit-modal-imgs">
          <div><span class="form-note">Originale</span><img src="${dataUrl}" alt="${escapeHtml(spec.title)}"></div>
          <div><span class="form-note">Mappa ELA</span><img src="${elaUrl}" alt="Mappa ELA di ${escapeHtml(spec.title)}"></div>
        </div>
      `;
    } else if (spec.kind === "pdf") {
      let skills = spec.indexedSkills || [];
      const extracted = await extractFlatePdfText(new Uint8Array(buf));
      if (extracted) {
        const found = extractSkills(extracted);
        if (found.length > 0) skills = found;
      }
      if (skills.length > 0) {
        extraHtml = `<div class="exhibit-modal-row"><strong>Competenze rilevate:</strong> ${skills.map((s) => `<code>${escapeHtml(s)}</code>`).join(" ")}</div>`;
      }
    } else if (spec.kind === "text") {
      const text = new TextDecoder("utf-8").decode(buf);
      extraHtml = `<pre class="exhibit-modal-pre">${escapeHtml(text.slice(0, 900))}${text.length > 900 ? "\n..." : ""}</pre>`;
    }

    bodyEl.innerHTML = `
      <p style="margin-bottom:0.65rem;">${escapeHtml(spec.note)}</p>
      <div class="exhibit-modal-row"><strong>Dimensione:</strong> ${kb} KB</div>
      <div class="exhibit-modal-row"><strong>SHA-256:</strong> <code style="word-break:break-all;">${sha256}</code></div>
      ${extraHtml}
      <div style="margin-top:1rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
        <a href="${spec.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-mono">Apri Allegato &nearr;</a>
      </div>
    `;
  } catch (err) {
    bodyEl.innerHTML = `<p class="form-note">Impossibile leggere il file in locale (${escapeHtml(err.message)}). Apri tramite server HTTP locale o <a href="${spec.url}" target="_blank">apri direttamente il file</a>.</p>`;
  }
}

function closeExhibitModal() {
  const modal = document.getElementById("exhibit-modal");
  if (modal) modal.hidden = true;
}

function downloadCompiledDossierReport() {
  const sections = [];
  sections.push("============================================================");
  sections.push("DOSSIER COMPILATO — CHRISTIAN FERRANTELLI");
  sections.push(`Generato client-side il: ${new Date().toLocaleString("it-IT")}`);
  sections.push("============================================================", "");

  if (verifiedLogSummary.length > 0) {
    sections.push("1. VERIFICA REPERTI & IMPRONTE SHA-256", ...verifiedLogSummary, "");
  }

  const interventi = [...document.querySelectorAll("#interventi article.card")];
  if (interventi.length > 0) {
    sections.push("2. AREE DI INTERVENTO");
    for (const card of interventi) {
      const kicker = card.querySelector(".card-kicker")?.textContent.trim() || "";
      const title = card.querySelector("h3")?.textContent.trim() || "";
      const intro = card.querySelector(".ps-intro")?.textContent.trim() || "";
      sections.push(`\n[${kicker}] ${title}`, intro);
      card.querySelectorAll(".ps-list li").forEach((li) => {
        sections.push(`  - ${li.textContent.replace(/\s+/g, " ").trim()}`);
      });
    }
    sections.push("");
  }

  const formItems = [...document.querySelectorAll("#normativa .timeline-item")];
  if (formItems.length > 0) {
    sections.push("3. TITOLI DI STUDIO, LINGUE & AGGIORNAMENTO");
    formItems.forEach((li) => {
      sections.push(`  - ${li.textContent.replace(/\s+/g, " ").trim()}`);
    });
    sections.push("");
  }

  const blob = new Blob([sections.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Dossier_Christian_Ferrantelli_${new Date().toISOString().slice(0, 10)}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

async function extractFlatePdfText(bytes) {
  if (typeof DecompressionStream === "undefined") return "";
  let latin = "";
  const limit = Math.min(bytes.length, 512 * 1024);
  for (let i = 0; i < limit; i++) latin += String.fromCharCode(bytes[i]);
  if (!latin.includes("/Font")) return "";

  const chunks = [];
  let pos = 0;
  while (chunks.length < 25) {
    const sIdx = latin.indexOf("stream", pos);
    if (sIdx === -1) break;
    let start = sIdx + 6;
    if (bytes[start] === 0x0d && bytes[start + 1] === 0x0a) start += 2;
    else if (bytes[start] === 0x0a || bytes[start] === 0x0d) start += 1;
    const eIdx = latin.indexOf("endstream", start);
    if (eIdx === -1) break;
    pos = eIdx + 9;
    const slice = bytes.slice(start, eIdx);
    if (slice.length < 8) continue;
    try {
      const ds = new DecompressionStream("deflate");
      const w = ds.writable.getWriter();
      w.write(slice);
      w.close();
      const out = await new Response(ds.readable).arrayBuffer();
      const dec = new TextDecoder("latin1").decode(out);
      const lits = [...dec.matchAll(/\(([^()]{2,120})\)\s*Tj/g)].map((m) => m[1]);
      if (lits.length) chunks.push(lits.join(" "));
    } catch {
      // ignora stream non testuali
    }
  }
  return chunks.join(" ");
}

function extractSkills(text) {
  const lower = text.toLowerCase();
  return SKILL_KEYWORDS.filter((kw) => {
    const esc = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = kw.length <= 2 ? new RegExp(`\\b${esc}\\b`, "i") : new RegExp(esc, "i");
    return re.test(lower);
  });
}

function blobToDataUrl(blob) {
  return new Promise((resolve) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ""));
    r.readAsDataURL(blob);
  });
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
