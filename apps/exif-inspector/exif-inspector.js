/**
 * Micro-App: Verifica Allegati del Dossier & Fascicolazione Automatica
 * Elaborazione 100% client-side sui reperti reali in assets/docs/dossier/ o su file locali.
 */

import { initThemeToggle } from "../../js/components/theme.js";
import {
  computeSha256,
  parseJpegExif,
  evaluateAuthenticity,
  parseExifDate,
  generateElaDataUrl,
} from "../../js/utils/forensics.js";

const DOSSIER_EXHIBITS = {
  cv: {
    url: "../../assets/docs/dossier/CV_Christian_Ferrantelli_Tech.pdf",
    filename: "CV_Christian_Ferrantelli_Tech.pdf",
    mime: "application/pdf",
    category: "Curriculum Vitae — Profilo Tecnico",
    folder: "00_DOSSIER_FERRANTELLI / Profilo_CV",
    note: "PDF testuale nativo: estrazione automatica delle competenze direttamente dagli stream decompressi del documento.",
  },
  "id-redacted": {
    url: "../../assets/docs/dossier/documento/CF_CV.png",
    filename: "CF_CV.png",
    mime: "image/png",
    category: "Documento Identificativo con Oscuramenti OPSEC",
    folder: "00_DOSSIER_FERRANTELLI / Identita_Oscurata",
    isRedactedDemo: true,
    note: "Le aree nere di schermatura OPSEC risultano nette nella mappa ELA come intervento grafico intenzionale rispetto allo sfondo originale del supporto.",
  },
  tsm: {
    url: "../../assets/docs/dossier/attestati/Attestato_TSM.pdf",
    filename: "Attestato_TSM.pdf",
    mime: "application/pdf",
    category: "Attestato Ufficiale IFTS/TSM",
    folder: "01_TITOLI_FORMAZIONE / Qualifiche_Nazionali",
    indexedNote: "PDF scansionato (2 pagine): indice delle competenze certificate dal corso Tecnico Sistemi Multimediali.",
    indexedSkills: [
      "Tecnico Sistemi Multimediali (IFTS)",
      "Programmazione C",
      "Reti di Calcolatori",
      "Elettrotecnica & Elettronica",
      "Matematica & Statistica TLC",
      "Web & E-Commerce",
      "Cultura Aziendale",
    ],
  },
  cambridge: {
    url: "../../assets/docs/dossier/attestati/Attestato_Cambridge-LEVEL2(PET)-B1.pdf",
    filename: "Attestato_Cambridge-LEVEL2(PET)-B1.pdf",
    mime: "application/pdf",
    category: "Certificazione Linguistica Inglese (Cambridge PET)",
    folder: "01_TITOLI_FORMAZIONE / Lingue",
    indexedNote: "PDF scansionato (1 pagina): certificazione internazionale Cambridge English Level 2 (PET - B1).",
    indexedSkills: [
      "Cambridge English PET (B1)",
      "Reading & Writing",
      "Listening & Speaking",
    ],
  },
  diploma: {
    url: "../../assets/docs/dossier/attestati/Diploma_Maturita_Scientifica.pdf",
    filename: "Diploma_Maturita_Scientifica.pdf",
    mime: "application/pdf",
    category: "Diploma di Maturità Scientifica",
    folder: "01_TITOLI_FORMAZIONE / Qualifiche_Nazionali",
    indexedNote: "PDF scansionato (1 pagina): qualifica nazionale di istruzione secondaria superiore.",
    indexedSkills: [
      "Maturità Scientifica",
      "Matematica & Fisica",
      "Metodo Scientifico",
      "Analisi Logica & Tecnica",
    ],
  },
  "foto-cesana": {
    url: "../../assets/docs/dossier/foto/IMG_20190817_182409.jpg",
    filename: "IMG_20190817_182409.jpg",
    mime: "image/jpeg",
    category: "Foto Territorio — Cesana Torinese (Piemonte)",
    folder: "02_ARCHIVIO_MEDIA / Piemonte_Montagna",
    note: "Contiene coordinate GPS su Cesana Torinese (44.9539, 6.7942) e data originale agosto 2019.",
  },
  "foto-calvi": {
    url: "../../assets/docs/dossier/foto/IMG_20150819_165932.jpg",
    filename: "IMG_20150819_165932.jpg",
    mime: "image/jpeg",
    category: "Foto Trasferta — Cascata Calvi (Corsica)",
    folder: "02_ARCHIVIO_MEDIA / Corsica_2015",
    note: "Coordinate GPS su Calvi, Corsica (42.5669, 8.7572) e data agosto 2015.",
  },
  "foto-cane-riva": {
    url: "../../assets/docs/dossier/foto/IMG_20260730_072226.jpg",
    filename: "IMG_20260730_072226.jpg",
    mime: "image/jpeg",
    category: "Foto Territorio — Riva presso Chieri (Punto A)",
    folder: "02_ARCHIVIO_MEDIA / Riva_presso_Chieri",
    note: "Coordinate GPS su Riva presso Chieri (44.9875, 7.8719) e data luglio 2026.",
  },
  "foto-camicia-riva": {
    url: "../../assets/docs/dossier/foto/IMG_20260921_193157.jpg",
    filename: "IMG_20260921_193157.jpg",
    mime: "image/jpeg",
    category: "Foto Personale — Riva presso Chieri (Punto B)",
    folder: "02_ARCHIVIO_MEDIA / Riva_presso_Chieri",
    note: "Coordinate GPS distinte su Riva presso Chieri (44.9912, 7.8654) rispetto al Reperto H.",
  },
  "foto-hero-nogps": {
    url: "../../assets/docs/dossier/foto/hero-dossier-wide.jpg",
    filename: "hero-dossier-wide.jpg",
    mime: "image/jpeg",
    category: "Banner Dossier (Senza GPS)",
    folder: "02_ARCHIVIO_MEDIA / Da_Geotaggare",
    note: "Immagine priva di coordinate GPS: usa il pannello qui sotto per scrivere coordinate EXIF direttamente dal browser.",
  },
};

const SKILL_KEYWORDS = [
  "HTML5", "CSS3", "JavaScript", "Python", "PHP", "SQL", "MySQL", "PostgreSQL", "SQLite",
  "WordPress", "WooCommerce", "Odoo", "ERP", "CRM", "Excel", "Google Workspace", "Obsidian",
  "Git", "GitHub", "Netlify", "Docker", "VirtualBox", "VMware", "Linux",
  "AI", "MCP", "Claude", "Gemini", "Antigravity", "SEO", "GEO", "Analytics",
  "QGIS", "OpenStreetMap", "EXIF", "SHA-256", "OSINT", "ELA", "GDPR", "T.U.L.P.S.",
  "C", "Reti", "IoT", "Shelly", "Photoshop", "Canva", "Cambridge", "PET",
];

let currentAnalysis = null;

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initExhibits();
  initDropZone();
  initActionButtons();
});

function initExhibits() {
  const buttons = document.querySelectorAll("[data-exhibit]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const key = btn.getAttribute("data-exhibit");
      const spec = DOSSIER_EXHIBITS[key];
      if (!spec) return;

      buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
      await loadAndAnalyzeExhibit(spec);
    });
  });
}

async function loadAndAnalyzeExhibit(spec) {
  const resultsEl = document.getElementById("results");
  const alertEl = document.getElementById("privacy-alert");
  resultsEl.hidden = false;
  setAlert(alertEl, "ok", `Caricamento reperto "${spec.filename}" in corso...`);

  try {
    const res = await fetch(spec.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const file = new File([blob], spec.filename, {
      type: spec.mime || blob.type,
      lastModified: Date.now(),
    });
    await analyzeFile(file, spec);
  } catch (err) {
    setAlert(
      alertEl,
      "warn",
      `Impossibile caricare "${spec.filename}" (${err.message}). Se stai aprendo il file via file://, avvia un server locale (es. Live Server o python -m http.server).`
    );
  }
}

function initDropZone() {
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("file-input");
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
    if (file) {
      document.querySelectorAll("[data-exhibit]").forEach((b) => b.classList.remove("is-active"));
      analyzeFile(file, null);
    }
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (file) {
      document.querySelectorAll("[data-exhibit]").forEach((b) => b.classList.remove("is-active"));
      analyzeFile(file, null);
    }
  });
}

function initActionButtons() {
  const copyHashBtn = document.getElementById("copy-hash-btn");
  const copyNameBtn = document.getElementById("copy-name-btn");
  const sidecarBtn = document.getElementById("download-sidecar-btn");
  const cleanBtn = document.getElementById("download-clean-btn");

  copyHashBtn?.addEventListener("click", () =>
    copyWithFeedback(document.getElementById("sha256-value")?.textContent, copyHashBtn, "Copia SHA-256")
  );
  copyNameBtn?.addEventListener("click", () =>
    copyWithFeedback(document.getElementById("filing-filename")?.textContent, copyNameBtn, "Copia Nome Standard")
  );

  sidecarBtn?.addEventListener("click", () => {
    if (!currentAnalysis) return;
    const text = buildSidecarText(currentAnalysis);
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    triggerDownload(blob, `${currentAnalysis.filing.standardName}.meta.txt`);
  });

  cleanBtn?.addEventListener("click", async () => {
    if (!currentAnalysis || !currentAnalysis.imageDataUrl) return;
    const cleanBlob = await stripImageMetadata(currentAnalysis.imageDataUrl);
    if (!cleanBlob) return;
    const base = currentAnalysis.filing.standardName.replace(/\.[^.]+$/, "");
    triggerDownload(cleanBlob, `${base}_bonificata.jpg`);
  });

  document.querySelectorAll("[data-preset-lat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("geo-lat").value = btn.getAttribute("data-preset-lat") || "";
      document.getElementById("geo-lon").value = btn.getAttribute("data-preset-lon") || "";
      document.getElementById("geo-place").value = btn.getAttribute("data-preset-label") || "";
    });
  });

  document.getElementById("apply-geotag-btn")?.addEventListener("click", async () => {
    if (!currentAnalysis || !currentAnalysis.rawBuffer || !currentAnalysis.isJpeg) return;
    const lat = parseFloat(document.getElementById("geo-lat").value);
    const lon = parseFloat(document.getElementById("geo-lon").value);
    const place = (document.getElementById("geo-place").value || "Localita Dossier").trim();
    if (Number.isNaN(lat) || Number.isNaN(lon)) return;

    const existingDate =
      currentAnalysis.exif?.entries?.find(([k]) => k.includes("DateTimeOriginal"))?.[1] ||
      "2022:07:24 11:56:48";

    const updatedBytes = injectExifGpsIntoJpeg(new Uint8Array(currentAnalysis.rawBuffer), {
      make: "Archivio",
      model: place,
      software: "Ferrantelli Dossier EXIF",
      dateTime: existingDate,
      lat,
      lon,
    });
    const updatedFile = new File([updatedBytes], currentAnalysis.name, {
      type: "image/jpeg",
      lastModified: Date.now(),
    });
    await analyzeFile(updatedFile, currentAnalysis.exhibitSpec, true);
  });

  document.getElementById("download-geotagged-btn")?.addEventListener("click", () => {
    if (!currentAnalysis || !currentAnalysis.rawBuffer || !currentAnalysis.isJpeg) return;
    const blob = new Blob([currentAnalysis.rawBuffer], { type: "image/jpeg" });
    const base = currentAnalysis.name.replace(/\.[^.]+$/, "");
    triggerDownload(blob, `${base}_geotagged.jpg`);
  });
}

async function copyWithFeedback(text, btn, defaultLabel) {
  if (!text || text === "—") return;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Copiato!";
    setTimeout(() => {
      btn.textContent = defaultLabel;
    }, 1800);
  } catch {
    btn.textContent = "Copia non riuscita";
  }
}

async function analyzeFile(file, exhibitSpec, wasGeotagged = false) {
  const resultsEl = document.getElementById("results");
  const shaEl = document.getElementById("sha256-value");
  const alertEl = document.getElementById("privacy-alert");
  const fileBody = document.getElementById("file-meta-body");
  const exifBody = document.getElementById("exif-meta-body");
  const metaTitle = document.getElementById("internal-meta-title");
  const visualSection = document.getElementById("visual-section");
  const previewImg = document.getElementById("preview-img");
  const elaCard = document.getElementById("single-ela-card");
  const elaImg = document.getElementById("single-ela-img");
  const cleanBtn = document.getElementById("download-clean-btn");
  const openOriginalLink = document.getElementById("open-original-link");
  const skillsCard = document.getElementById("extracted-skills-card");
  const skillsNote = document.getElementById("extracted-skills-note");
  const skillsChips = document.getElementById("skills-chips");

  resultsEl.hidden = false;
  shaEl.textContent = "Calcolo impronta SHA-256...";
  skillsCard.hidden = true;
  skillsChips.innerHTML = "";

  const buffer = await file.arrayBuffer();
  const sha256 = await computeSha256(buffer);
  const ext = getFileExt(file.name);
  const isImage = file.type.startsWith("image/") || ["jpg", "jpeg", "png", "webp"].includes(ext);
  const isJpeg = file.type === "image/jpeg" || ext === "jpg" || ext === "jpeg";
  const isPdf = file.type === "application/pdf" || ext === "pdf";

  const info = {
    name: file.name,
    ext,
    mime: file.type || (isPdf ? "application/pdf" : "application/octet-stream"),
    size: file.size,
    lastModifiedDate: new Date(file.lastModified),
    lastModified: new Date(file.lastModified).toLocaleString("it-IT"),
    sha256,
    rawBuffer: buffer,
    isImage,
    isJpeg,
    isPdf,
    wasGeotagged,
    exif: null,
    auth: null,
    pdf: null,
    textMeta: null,
    imageDataUrl: null,
    extractedSkills: [],
    exhibitSpec,
  };

  if (isImage) {
    info.exif = parseJpegExif(buffer);
    info.auth = evaluateAuthenticity(info.exif);
    info.imageDataUrl = await readAsDataUrl(file);
  } else if (isPdf) {
    info.pdf = await parsePdfMetadataAndText(buffer);
    if (info.pdf.extractedText) {
      info.extractedSkills = extractSkillsFromText(info.pdf.extractedText);
    }
  } else {
    info.textMeta = parseTextMetadata(buffer);
    if (info.textMeta.text) {
      info.extractedSkills = extractSkillsFromText(info.textMeta.text);
    }
  }

  info.filing = buildFilingRule(info);
  currentAnalysis = info;

  shaEl.textContent = info.sha256;
  document.getElementById("filing-category").textContent = info.filing.category;
  document.getElementById("filing-folder").textContent = info.filing.folder;
  document.getElementById("filing-filename").textContent = info.filing.standardName;

  if (exhibitSpec?.url) {
    openOriginalLink.href = exhibitSpec.url;
    openOriginalLink.hidden = false;
  } else {
    openOriginalLink.hidden = true;
  }

  // Competenze estratte (dal PDF nativo o dall'indice degli attestati scansionati)
  const displaySkills =
    info.extractedSkills.length > 0
      ? info.extractedSkills
      : exhibitSpec?.indexedSkills || [];

  if (displaySkills.length > 0) {
    skillsCard.hidden = false;
    skillsNote.textContent =
      info.extractedSkills.length > 0
        ? `Rilevate automaticamente ${info.extractedSkills.length} competenze tecniche leggendo gli stream testuali interni del documento:`
        : exhibitSpec.indexedNote || "Voci strutturate associate al reperto:";
    skillsChips.innerHTML = displaySkills
      .map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`)
      .join("");
  }

  if (info.filing.warnings.length > 0) {
    setAlert(alertEl, "warn", info.filing.warnings.join(" "));
  } else {
    setAlert(alertEl, "ok", info.filing.okMessage);
  }

  renderTableRows(fileBody, [
    ["Nome file", info.name],
    ["Tipo / MIME", info.mime],
    ["Dimensione", `${formatBytes(info.size)} (${info.size.toLocaleString("it-IT")} byte)`],
    ["Classificazione", info.filing.category],
    ["Origine", exhibitSpec ? "Reperto Ufficiale Dossier" : "File locale caricato dall'utente"],
  ]);

  if (isImage) {
    metaTitle.textContent = "Metadati EXIF & GPS";
    const rows =
      info.exif.status === "not-jpeg"
        ? [["Stato EXIF", "Immagine PNG/WebP: nessun tag EXIF fotocamera (ideale per schermature grafiche)."]]
        : [
            ...(info.exif.entries.length > 0
              ? info.exif.entries
              : [["Tag EXIF", "Nessun tag fotocamera rilevato (possibile esportazione/compressione)."]]),
            [
              "Coordinate GPS",
              info.exif.gps
                ? `${info.exif.gps.lat.toFixed(5)}, ${info.exif.gps.lon.toFixed(5)}`
                : "Non presenti (OPSEC sicuro)",
            ],
          ];
    renderTableRows(exifBody, rows);

    visualSection.hidden = false;
    previewImg.src = info.imageDataUrl;
    cleanBtn.hidden = false;
    elaCard.hidden = false;
    elaImg.src = await generateElaDataUrl(info.imageDataUrl, 0.9, 15);

    const geotagCard = document.getElementById("geotag-card");
    const dlGeotaggedBtn = document.getElementById("download-geotagged-btn");
    if (geotagCard) {
      geotagCard.hidden = !isJpeg;
      if (isJpeg && info.exif.gps) {
        document.getElementById("geo-lat").value = info.exif.gps.lat.toFixed(4);
        document.getElementById("geo-lon").value = info.exif.gps.lon.toFixed(4);
      }
      if (dlGeotaggedBtn) {
        dlGeotaggedBtn.hidden = !wasGeotagged;
      }
    }
  } else if (isPdf) {
    metaTitle.textContent = "Struttura & Metadati PDF";
    renderTableRows(exifBody, [
      ["Versione PDF", info.pdf.version || "Non rilevata"],
      ["Pagine stimate", info.pdf.pages ? String(info.pdf.pages) : "Non rilevato"],
      ["Natura contenuto", info.pdf.hasFont ? "PDF Testuale (stream estraibile)" : "PDF Scansionato (immagini)"],
      ["Titolo interno", info.pdf.title || "Non impostato"],
      ["Autore", info.pdf.author || "Non impostato"],
      ["Software creatore", info.pdf.creator || info.pdf.producer || "Non rilevato"],
      ["Data creazione PDF", info.pdf.creationDate || "Non presente"],
    ]);
    visualSection.hidden = true;
    cleanBtn.hidden = true;
    const geotagCard = document.getElementById("geotag-card");
    if (geotagCard) geotagCard.hidden = true;
  } else {
    metaTitle.textContent = "Analisi Testo / Dati";
    renderTableRows(exifBody, [
      ["Righe totali", String(info.textMeta.lines)],
      ["Caratteri", String(info.textMeta.chars)],
      ["Codifica", info.textMeta.isAsciiOrUtf8 ? "Testo leggibile UTF-8 / ASCII" : "Binario / non testuale"],
    ]);
    visualSection.hidden = true;
    cleanBtn.hidden = true;
    const geotagCard = document.getElementById("geotag-card");
    if (geotagCard) geotagCard.hidden = true;
  }

  resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildFilingRule(info) {
  const shortHash = info.sha256.slice(0, 6);
  const warnings = [];
  let dateSlug = formatDateSlug(info.lastModifiedDate);
  let category = info.exhibitSpec?.category || "Documento Generico";
  let folder = info.exhibitSpec?.folder || "00_INBOX / Da_Smistare";
  let tag = sanitizeSlug(info.name.replace(/\.[^.]+$/, "")).slice(0, 26) || "REPERTO";
  let okMessage = info.exhibitSpec?.note || "Coerenza documentale regolare: file pronto per l'archiviazione standardizzata.";

  if (info.exhibitSpec?.isRedactedDemo) {
    warnings.push(
      "Verifica ELA OPSEC: l'immagine presenta bande nere di oscuramento intenzionale su dati sensibili; la mappa ELA evidenzia la differenza di compressione rispetto al supporto originale."
    );
  } else if (info.isImage) {
    const exifDateEntry = info.exif?.entries?.find(([k]) => k.includes("DateTimeOriginal"));
    if (exifDateEntry) {
      const parsed = parseExifDate(exifDateEntry[1]);
      if (parsed) dateSlug = formatDateSlug(parsed);
    }

    if (info.exif?.gps) {
      if (!info.exhibitSpec) {
        category = "Immagine Georeferenziata (Sopralluogo)";
        folder = "01_SOPRALLUOGHI / Territorio_GPS";
      }
      warnings.push(
        `Privacy / OPSEC: rilevate coordinate GPS (${info.exif.gps.lat.toFixed(4)}, ${info.exif.gps.lon.toFixed(4)}). Usa "Scarica Immagine Bonificata" prima di inviarla a terzi.`
      );
    } else if (info.auth?.status === "anomaly" && !info.exhibitSpec) {
      category = "Immagine Elaborata / Da Verificare";
      folder = "03_MEDIA / Da_Verificare";
      warnings.push(`Coerenza immagine: ${info.auth.reasons.join("; ")}.`);
    }
  } else if (info.isPdf) {
    if (!info.exhibitSpec) {
      category = "Documento PDF";
      folder = "02_AMMINISTRAZIONE / Documenti_PDF";
    }
    if (info.pdf?.creationDateRaw) {
      const d = parsePdfDateSlug(info.pdf.creationDateRaw);
      if (d) dateSlug = d;
    }
  }

  const ext = info.ext || (info.isPdf ? "pdf" : "bin");
  return {
    category,
    folder,
    standardName: `${dateSlug}_${tag}_${shortHash}.${ext}`,
    warnings,
    okMessage,
  };
}

async function parsePdfMetadataAndText(buffer) {
  const bytes = new Uint8Array(buffer);
  let latin = "";
  const scanLimit = Math.min(bytes.length, 512 * 1024);
  for (let i = 0; i < scanLimit; i++) {
    latin += String.fromCharCode(bytes[i]);
  }

  const versionMatch = latin.match(/%PDF-(\d\.\d)/);
  const countMatches = [...latin.matchAll(/\/Count\s+(\d+)/g)].map((m) => Number(m[1]));
  const pages = countMatches.length > 0 ? Math.max(...countMatches) : null;
  const hasFont = latin.includes("/Font");

  const extractField = (key) => {
    const re = new RegExp(`/${key}\\s*\\(([^)]*)\\)`);
    const m = latin.match(re);
    return m ? m[1].replace(/\\([()\\])/g, "$1").trim() : null;
  };

  const creationRaw = extractField("CreationDate");
  const modRaw = extractField("ModDate");

  // Decompressione nativa FlateDecode (se presente) per estrarre testo reale da PDF testuali
  let extractedText = "";
  if (hasFont && typeof DecompressionStream !== "undefined") {
    extractedText = await extractFlatePdfText(bytes, latin);
  }

  return {
    version: versionMatch ? `PDF ${versionMatch[1]}` : null,
    pages,
    hasFont,
    title: extractField("Title"),
    author: extractField("Author"),
    creator: extractField("Creator"),
    producer: extractField("Producer"),
    creationDateRaw: creationRaw,
    creationDate: creationRaw ? formatPdfDate(creationRaw) : null,
    modDate: modRaw ? formatPdfDate(modRaw) : null,
    extractedText,
  };
}

async function extractFlatePdfText(bytes, latin) {
  const chunks = [];
  let searchPos = 0;

  while (chunks.length < 30) {
    const streamIdx = latin.indexOf("stream", searchPos);
    if (streamIdx === -1) break;

    let dataStart = streamIdx + 6;
    if (bytes[dataStart] === 0x0d && bytes[dataStart + 1] === 0x0a) dataStart += 2;
    else if (bytes[dataStart] === 0x0a || bytes[dataStart] === 0x0d) dataStart += 1;

    const endIdx = latin.indexOf("endstream", dataStart);
    if (endIdx === -1) break;
    searchPos = endIdx + 9;

    const slice = bytes.slice(dataStart, endIdx);
    if (slice.length < 8) continue;

    try {
      const ds = new DecompressionStream("deflate");
      const writer = ds.writable.getWriter();
      writer.write(slice);
      writer.close();
      const outBuf = await new Response(ds.readable).arrayBuffer();
      const decoded = new TextDecoder("latin1").decode(outBuf);
      // Estrae stringhe PDF tra parentesi (...) dentro blocchi di testo
      const literals = [...decoded.matchAll(/\(([^()]{2,120})\)\s*Tj/g)].map((m) => m[1]);
      if (literals.length > 0) chunks.push(literals.join(" "));
      const tjArrays = [...decoded.matchAll(/\[([^\]]+)\]\s*TJ/g)].map((m) =>
        [...m[1].matchAll(/\(([^()]+)\)/g)].map((x) => x[1]).join("")
      );
      if (tjArrays.length > 0) chunks.push(tjArrays.join(" "));
    } catch {
      // Stream non zlib o immagine: ignora silenziosamente
    }
  }

  return chunks.join(" ");
}

function extractSkillsFromText(text) {
  const found = [];
  const lower = text.toLowerCase();
  for (const kw of SKILL_KEYWORDS) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = kw.length <= 2 ? new RegExp(`\\b${escaped}\\b`, "i") : new RegExp(escaped, "i");
    if (re.test(lower)) found.push(kw);
  }
  return found;
}

function parseTextMetadata(buffer) {
  const decoder = new TextDecoder("utf-8", { fatal: false });
  const text = decoder.decode(buffer);
  const lines = text ? text.split(/\r?\n/).length : 0;
  return {
    lines,
    chars: text.length,
    isAsciiOrUtf8: !text.includes("\uFFFD"),
    text,
  };
}

function buildSidecarText(info) {
  const skillsLine =
    info.extractedSkills.length > 0
      ? info.extractedSkills.join(", ")
      : info.exhibitSpec?.indexedSkills?.join(", ") || "N/A";
  return [
    "============================================================",
    "SCHEDA SIDECAR — VERIFICA ALLEGATO DOSSIER",
    "============================================================",
    `Data verifica       : ${new Date().toLocaleString("it-IT")}`,
    `Nome originale      : ${info.name}`,
    `Nome standardizzato : ${info.filing.standardName}`,
    `Cartella suggerita  : ${info.filing.folder}`,
    `Categoria           : ${info.filing.category}`,
    `MIME / Estensione   : ${info.mime}`,
    `Dimensione          : ${info.size} byte`,
    `SHA-256             : ${info.sha256}`,
    `Competenze rilevate : ${skillsLine}`,
    "------------------------------------------------------------",
    "ESITO VERIFICHE:",
    info.filing.warnings.length > 0
      ? info.filing.warnings.map((w) => `- [ATTENZIONE] ${w}`).join("\n")
      : `- [OK] ${info.filing.okMessage}`,
    "============================================================",
  ].join("\n");
}

async function stripImageMetadata(dataUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.92);
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

/* --- UTILITIES --- */
function renderTableRows(tbody, rows) {
  tbody.innerHTML = rows
    .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(String(v))}</td></tr>`)
    .join("");
}

function setAlert(el, type, message) {
  el.className = `alert-box ${type === "warn" ? "alert-warn" : "alert-ok"}`;
  el.textContent = message;
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function readAsDataUrl(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(file);
  });
}

function getFileExt(name) {
  const idx = name.lastIndexOf(".");
  return idx >= 0 ? name.slice(idx + 1).toLowerCase() : "";
}

function formatDateSlug(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function sanitizeSlug(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase();
}

function formatPdfDate(raw) {
  const m = raw.match(/D:(\d{4})(\d{2})(\d{2})(\d{2})?(\d{2})?/);
  if (!m) return raw;
  return `${m[3]}/${m[2]}/${m[1]}${m[4] ? ` ${m[4]}:${m[5] || "00"}` : ""}`;
}

function parsePdfDateSlug(raw) {
  const m = raw.match(/D:(\d{4})(\d{2})(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}


/* --- SCRITTURA EXIF GPS CLIENT-SIDE (SENZA ALTERARE I PIXEL) --- */
function toDms(degAbs) {
  const d = Math.floor(degAbs);
  const mFloat = (degAbs - d) * 60;
  const m = Math.floor(mFloat);
  const sHundredths = Math.round((mFloat - m) * 60 * 100);
  return [[d, 1], [m, 1], [sHundredths, 100]];
}

function stripExistingApp1Client(jpeg) {
  if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8) return jpeg;
  const parts = [jpeg.slice(0, 2)];
  let pos = 2;
  while (pos < jpeg.length - 1) {
    if (jpeg[pos] !== 0xff) {
      parts.push(jpeg.slice(pos));
      break;
    }
    const marker = jpeg[pos + 1];
    if (marker === 0xda) {
      parts.push(jpeg.slice(pos));
      break;
    }
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      parts.push(jpeg.slice(pos, pos + 2));
      pos += 2;
      continue;
    }
    const segLen = (jpeg[pos + 2] << 8) | jpeg[pos + 3];
    if (marker !== 0xe1) {
      parts.push(jpeg.slice(pos, pos + 2 + segLen));
    }
    pos += 2 + segLen;
  }
  const total = parts.reduce((acc, p) => acc + p.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

function buildExifApp1Client({ make, model, software, dateTime, lat, lon }) {
  const strBytes = (s) => new TextEncoder().encode(s + "\0");
  const ifd0 = [];
  const pushAscii = (tag, val) => {
    if (!val) return;
    const b = strBytes(val);
    ifd0.push({ tag, type: 2, count: b.length, bytes: b });
  };
  pushAscii(0x010f, make);
  pushAscii(0x0110, model);
  pushAscii(0x0131, software);
  pushAscii(0x0132, dateTime);

  const latRef = lat >= 0 ? 0x4e : 0x53;
  const lonRef = lon >= 0 ? 0x45 : 0x57;
  const gpsIfd = [
    { tag: 0x0001, type: 2, count: 2, inline: [latRef, 0x00, 0x00, 0x00] },
    { tag: 0x0002, type: 5, count: 3, rationals: toDms(Math.abs(lat)) },
    { tag: 0x0003, type: 2, count: 2, inline: [lonRef, 0x00, 0x00, 0x00] },
    { tag: 0x0004, type: 5, count: 3, rationals: toDms(Math.abs(lon)) },
  ];

  const totalIfd0Count = ifd0.length + 2;
  const ifd0Size = 2 + totalIfd0Count * 12 + 4;
  const exifIfdOffset = 8 + ifd0Size;
  const exifIfdSize = 2 + 1 * 12 + 4;
  const gpsIfdOffset = exifIfdOffset + exifIfdSize;
  const gpsIfdSize = 2 + gpsIfd.length * 12 + 4;

  let dataCursor = gpsIfdOffset + gpsIfdSize;
  const extraBlocks = [];
  const allocData = (u8) => {
    const off = dataCursor;
    extraBlocks.push(u8);
    dataCursor += u8.length;
    return off;
  };

  const out = [];
  const pushU16 = (arr, v) => arr.push(v & 0xff, (v >> 8) & 0xff);
  const pushU32 = (arr, v) => arr.push(v & 0xff, (v >> 8) & 0xff, (v >> 16) & 0xff, (v >> 24) & 0xff);

  out.push(0x49, 0x49, 0x2a, 0x00);
  pushU32(out, 8);

  pushU16(out, totalIfd0Count);
  for (const item of ifd0) {
    pushU16(out, item.tag);
    pushU16(out, item.type);
    pushU32(out, item.count);
    if (item.bytes.length <= 4) {
      for (let i = 0; i < 4; i++) out.push(item.bytes[i] || 0);
    } else {
      pushU32(out, allocData(item.bytes));
    }
  }
  pushU16(out, 0x8769); pushU16(out, 4); pushU32(out, 1); pushU32(out, exifIfdOffset);
  pushU16(out, 0x8825); pushU16(out, 4); pushU32(out, 1); pushU32(out, gpsIfdOffset);
  pushU32(out, 0);

  pushU16(out, 1);
  const dtoBytes = strBytes(dateTime);
  pushU16(out, 0x9003); pushU16(out, 2); pushU32(out, dtoBytes.length); pushU32(out, allocData(dtoBytes));
  pushU32(out, 0);

  pushU16(out, gpsIfd.length);
  for (const g of gpsIfd) {
    pushU16(out, g.tag);
    pushU16(out, g.type);
    pushU32(out, g.count);
    if (g.inline) {
      out.push(...g.inline);
    } else {
      const ratBuf = [];
      for (const [num, den] of g.rationals) {
        pushU32(ratBuf, num);
        pushU32(ratBuf, den);
      }
      pushU32(out, allocData(new Uint8Array(ratBuf)));
    }
  }
  pushU32(out, 0);

  for (const blk of extraBlocks) {
    for (const b of blk) out.push(b);
  }

  const header = [0x45, 0x78, 0x69, 0x66, 0x00, 0x00];
  const payloadLen = 2 + header.length + out.length;
  const app1 = new Uint8Array(2 + payloadLen);
  app1[0] = 0xff;
  app1[1] = 0xe1;
  app1[2] = (payloadLen >> 8) & 0xff;
  app1[3] = payloadLen & 0xff;
  app1.set(header, 4);
  app1.set(out, 4 + header.length);
  return app1;
}

function injectExifGpsIntoJpeg(jpegBytes, opts) {
  const clean = stripExistingApp1Client(jpegBytes);
  const app1 = buildExifApp1Client(opts);
  const merged = new Uint8Array(clean.length + app1.length);
  merged.set(clean.slice(0, 2), 0);
  merged.set(app1, 2);
  merged.set(clean.slice(2), 2 + app1.length);
  return merged;
}
