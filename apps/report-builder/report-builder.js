/**
 * Micro-App: Generatore di Report Standardizzato Multi-Formato & Pacchetto Reperti.
 * Funzionalità:
 * - Importazione automatica da cartella (foto JPEG + file sidecar .txt o EXIF ImageDescription)
 * - Simulazione con 1 clic sul caso reale (5 foto + 5 file .txt con EXIF, GPS e foto AI alterata)
 * - Più foto per singola osservazione (galleria/smartphone + scatto diretto da webcam PC)
 * - Verifica automatica EXIF/autenticità (Origine + Esito Verifica) & impronta SHA-256
 * - Mini-tracciato SVG del percorso GPS + calcolo distanze reali (Haversine) 100% offline
 * - Stampa PDF impaginata + Export Pacchetto .ZIP (report.md + report-stampabile.html + SHA256SUMS.txt + allegati/)
 */

import { initThemeToggle } from "../../js/components/theme.js";
import { buildZipBlob } from "./zip-builder.js";
import {
  computeSha256,
  parseJpegExif,
  evaluateAuthenticity,
  parseExifDate,
  generateElaDataUrl,
  haversineMeters,
  formatDistance,
} from "../../js/utils/forensics.js";

const DEMO_FOLDER_BASE = "../../assets/img/foto_Repo_Gen";
const DEMO_FILENAMES = ["Foto1", "Foto2", "Foto3", "Foto4", "Foto5"];

let entries = [];
let activeWebcamStream = null;
let webcamTargetEntryIndex = null;

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initViewTabs();
  initBuilder();
  initWebcamModal();
  initImportLogModal();
  initSidecarModal();
  initElaInspectModal();
});

function switchView(viewName) {
  const isEditor = viewName === "editor";
  const tabEditor = document.getElementById("tab-editor");
  const tabPreview = document.getElementById("tab-preview");
  const viewEditor = document.getElementById("view-editor");
  const viewPreview = document.getElementById("view-preview");

  if (!tabEditor || !tabPreview || !viewEditor || !viewPreview) return;

  tabEditor.classList.toggle("is-active", isEditor);
  tabPreview.classList.toggle("is-active", !isEditor);
  tabEditor.setAttribute("aria-selected", String(isEditor));
  tabPreview.setAttribute("aria-selected", String(!isEditor));

  viewEditor.hidden = !isEditor;
  viewPreview.hidden = isEditor;

  if (!isEditor) {
    renderPreview();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initViewTabs() {
  document.getElementById("tab-editor")?.addEventListener("click", () => switchView("editor"));
  document.getElementById("tab-preview")?.addEventListener("click", () => switchView("preview"));
  document.getElementById("go-to-preview-btn")?.addEventListener("click", () => switchView("preview"));
  document.getElementById("back-to-editor-btn")?.addEventListener("click", () => switchView("editor"));
}

function initBuilder() {
  const dateInput = document.getElementById("report-date");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().slice(0, 10);
  }

  entries = [{ time: "", place: "", note: "", attachments: [] }];
  renderEntryInputs();
  renderPreview();

  const watchedIds = [
    "report-type",
    "report-code",
    "report-date",
    "report-author",
    "report-location",
    "report-subject",
    "report-summary",
  ];
  watchedIds.forEach((id) => {
    document.getElementById(id)?.addEventListener("input", renderPreview);
  });

  document.getElementById("add-entry-btn")?.addEventListener("click", () => {
    entries.push({ time: "", place: "", note: "", attachments: [] });
    renderEntryInputs();
    renderPreview();
  });

  document.getElementById("simulate-folder-btn")?.addEventListener("click", simulateRealFolderImport);

  const folderBtn = document.getElementById("import-folder-btn");
  const folderInput = document.getElementById("folder-input");
  folderBtn?.addEventListener("click", () => folderInput?.click());
  folderInput?.addEventListener("change", async () => {
    if (!folderInput.files?.length) return;
    await importFromFileList(Array.from(folderInput.files));
    folderInput.value = "";
  });

  document.getElementById("reset-form-btn")?.addEventListener("click", () => {
    document.getElementById("report-location").value = "";
    document.getElementById("report-subject").value = "";
    document.getElementById("report-summary").value = "";
    entries = [{ time: "", place: "", note: "", attachments: [] }];
    renderEntryInputs();
    renderPreview();
  });

  document.getElementById("copy-md-btn")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(buildMarkdown());
      btn.textContent = "Copiato!";
      setTimeout(() => {
        btn.textContent = "Copia .MD";
      }, 1800);
    } catch {
      btn.textContent = "Errore copia";
    }
  });

  document.getElementById("download-md-btn")?.addEventListener("click", () => {
    const code = safeFileSlug(getFormData().code);
    triggerDownload(new Blob([buildMarkdown()], { type: "text/markdown;charset=utf-8" }), `${code}.md`);
  });

  document.getElementById("print-pdf-btn")?.addEventListener("click", () => {
    window.print();
  });

  document.getElementById("download-zip-btn")?.addEventListener("click", exportDossierZip);
}

/* --- IMPORTAZIONE AUTOMATICA DA CARTELLA (SIMULATA O REALE DAL PC) --- */
async function simulateRealFolderImport(e) {
  const btn = e.currentTarget;
  const statusEl = document.getElementById("import-status");
  btn.disabled = true;
  btn.textContent = "Analisi 5 foto + .txt...";
  if (statusEl) statusEl.textContent = "Lettura cartella demo, estrazione EXIF/GPS e calcolo SHA-256 in corso...";

  try {
    const files = [];
    for (const base of DEMO_FILENAMES) {
      const imgRes = await fetch(`${DEMO_FOLDER_BASE}/${base}.jpg`);
      if (!imgRes.ok) throw new Error(`Impossibile leggere ${base}.jpg`);
      const imgBlob = await imgRes.blob();
      files.push(new File([imgBlob], `${base}.jpg`, { type: "image/jpeg" }));

      const txtRes = await fetch(`${DEMO_FOLDER_BASE}/${base}.txt`);
      if (txtRes.ok) {
        const txtText = await txtRes.text();
        files.push(new File([txtText], `${base}.txt`, { type: "text/plain" }));
      }
    }

    document.getElementById("report-type").value = "Relazione Operativa / Cronologica di Servizio";
    document.getElementById("report-code").value = "PRAT-2026-DEMO-SPESA";
    document.getElementById("report-author").value = "Christian Ferrantelli";
    document.getElementById("report-location").value = "Area Chieri / Cintura Torino (Simulazione Dimostrativa)";
    document.getElementById("report-subject").value =
      "Simulazione dimostrativa di generazione automatica report da cartella reperti (5 foto JPEG + file sidecar .txt): ricostruzione cronologica e tracciato GPS, raggruppamento multi-foto e individuazione di 1 reperto fornito da terzi alterato con IA.";

    await importFromFileList(files, true);
    if (statusEl) {
      statusEl.textContent =
        "Simulazione completata: 5 foto analizzate, 4 punti GPS tracciati, Foto2+Foto3 raggruppate (43s), Foto4 segnalata come anomalia (Software: Picasa, EXIF/GPS assenti).";
    }
  } catch (err) {
    if (statusEl) {
      statusEl.textContent = `Errore caricamento demo (${err.message}). Avvia il sito con Live Server o python -m http.server 8080.`;
    }
  } finally {
    btn.disabled = false;
    btn.textContent = "Simula Cartella Reale (5 Foto + .txt)";
  }
}

async function importFromFileList(fileList, isDemo = false) {
  const statusEl = document.getElementById("import-status");
  const textMap = new Map();
  const imageFiles = [];

  for (const f of fileList) {
    const ext = f.name.split(".").pop()?.toLowerCase() || "";
    const stem = f.name.replace(/\.[^.]+$/, "").toLowerCase();
    if (ext === "txt") {
      textMap.set(stem, parseSidecarTxt(await f.text()));
    } else if (["jpg", "jpeg", "png", "webp"].includes(ext) || f.type.startsWith("image/")) {
      imageFiles.push(f);
    }
  }

  if (imageFiles.length === 0) {
    if (statusEl) statusEl.textContent = "Nessuna immagine trovata nella cartella selezionata.";
    return;
  }

  // Analizza ogni immagine (SHA-256 + EXIF + Autenticità + Sidecar .txt)
  const parsedItems = [];
  const summaryRows = [];
  for (const imgFile of imageFiles) {
    const stem = imgFile.name.replace(/\.[^.]+$/, "").toLowerCase();
    const hasTxt = textMap.has(stem);
    const sidecar = textMap.get(stem) || {};
    const att = await buildAttachmentFromFile(imgFile, sidecar.origine, sidecar.foto);
    const dtObj = parseExifDate(att.exif.dateTimeOriginal);
    summaryRows.push({
      imgName: imgFile.name,
      txtName: hasTxt ? `${imgFile.name.replace(/\.[^.]+$/, "")}.txt` : null,
      sizeKb: (imgFile.size / 1024).toFixed(0),
      hasGps: Boolean(att.exif.gps),
      isAnomaly: att.auth.status === "anomaly",
    });
    parsedItems.push({
      att,
      dtObj,
      sidecar,
      note: sidecar.nota || att.exif.imageDescription || `Acquisizione immagine ${imgFile.name}.`,
      place:
        sidecar.luogo ||
        (att.exif.gps
          ? `GPS ${att.exif.gps.lat.toFixed(5)}, ${att.exif.gps.lon.toFixed(5)}`
          : "Località non presente nei metadati"),
    });
  }

  // Separa scatti con timestamp EXIF valido da reperti anomali/senza timestamp (es. Foto4 da terzi)
  const datedItems = parsedItems
    .filter((i) => i.dtObj !== null && i.att.auth.status !== "anomaly")
    .sort((a, b) => a.dtObj - b.dtObj);
  const undatedOrAnomaly = parsedItems.filter((i) => i.dtObj === null || i.att.auth.status === "anomaly");

  if (datedItems.length > 0) {
    const firstDate = datedItems[0].dtObj;
    document.getElementById("report-date").value = formatDateIso(firstDate);
  }

  // Raggruppa automaticamente scatti entro 5 minuti (300s) nella stessa osservazione multi-foto
  const builtEntries = [];
  for (const item of datedItems) {
    const prev = builtEntries[builtEntries.length - 1];
    const diffSec = prev && prev._lastDate ? (item.dtObj - prev._lastDate) / 1000 : Infinity;

    if (prev && diffSec <= 300) {
      prev.attachments.push(item.att);
      prev.note = `${prev.note} | ${item.note}`;
      prev._lastDate = item.dtObj;
    } else {
      builtEntries.push({
        time: formatTimeHm(item.dtObj),
        place: item.place,
        note: item.note,
        attachments: [item.att],
        _lastDate: item.dtObj,
      });
    }
  }

  // Aggiungi i reperti senza timestamp / anomali come voce dedicata di verifica
  for (const item of undatedOrAnomaly) {
    builtEntries.push({
      time: "N/D",
      place: item.place,
      note: item.note,
      attachments: [item.att],
    });
  }

  entries = builtEntries.map(({ _lastDate, ...rest }) => rest);

  // Compila riepilogo automatico coerente
  const anomalyCount = parsedItems.filter((i) => i.att.auth.status === "anomaly").length;
  const gpsCount = parsedItems.filter((i) => i.att.exif.gps).length;
  if (!isDemo || !document.getElementById("report-summary").value.trim()) {
    document.getElementById("report-summary").value =
      `Report generato automaticamente da ${parsedItems.length} file immagine (${gpsCount} con coordinate GPS integre). ` +
      (anomalyCount > 0
        ? `Rilevata anomalia di integrità/autenticità su ${anomalyCount} reperto/i (vedi tabella verifica EXIF/SHA-256). `
        : "Tutti i reperti risultano coerenti a livello EXIF. ") +
      "Strumento a scopo dimostrativo.";
  } else {
    document.getElementById("report-summary").value =
      `Ricostruzione cronologica completata con ${parsedItems.length} reperti (${gpsCount} scatti originali con tracciato GPS coerente e 1 reperto da terzi segnalato come NON ORIGINALE per assenza EXIF fotocamera/GPS e firma software Picasa). Verifica comparativa completa disponibile nel Tool 01 (EXIF & ELA).`;
  }

  renderEntryInputs();
  renderPreview();
  showImportLogModal(summaryRows, textMap.size, isDemo);
}

function initImportLogModal() {
  const modal = document.getElementById("import-log-modal");
  const closeBtn = document.getElementById("import-log-close");
  const okBtn = document.getElementById("import-log-ok");
  const close = () => {
    if (modal) modal.hidden = true;
  };
  closeBtn?.addEventListener("click", close);
  okBtn?.addEventListener("click", () => {
    close();
    switchView("preview");
  });
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) close();
  });
}

function showImportLogModal(rows, txtCount, isDemo) {
  const modal = document.getElementById("import-log-modal");
  const summaryEl = document.getElementById("import-log-summary");
  const listEl = document.getElementById("import-file-list");
  if (!modal || !summaryEl || !listEl) return;

  const sourceLabel = isDemo
    ? "Cartella demo: assets/img/foto_Repo_Gen/"
    : "Cartella locale selezionata dal dispositivo";
  summaryEl.textContent = `${sourceLabel} — Letti ${rows.length} file immagine + ${txtCount} file sidecar .txt.`;

  listEl.innerHTML = "";
  rows.forEach((r) => {
    const li = document.createElement("li");
    const left = document.createElement("span");
    const pairText = r.txtName ? `${r.imgName} + ${r.txtName}` : `${r.imgName} (solo EXIF)`;
    left.textContent = `${pairText} (${r.sizeKb} KB)`;

    const right = document.createElement("span");
    if (r.isAnomaly) {
      right.style.color = "#FBBF24";
      right.textContent = "[!] ANOMALIA EXIF + ELA GENERATO";
    } else if (r.hasGps) {
      right.style.color = "#2DD4BF";
      right.textContent = "[OK] EXIF + GPS + SHA-256";
    } else {
      right.style.color = "#94A3B8";
      right.textContent = "[OK] EXIF + SHA-256";
    }

    li.append(left, right);
    listEl.appendChild(li);
  });

  modal.hidden = false;
  document.getElementById("import-log-ok")?.focus();
}

function parseSidecarTxt(rawText) {
  const out = { origine: "", luogo: "", nota: "", foto: "" };
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const freeLines = [];

  for (const line of lines) {
    if (/^ORIGINE:/i.test(line)) out.origine = line.replace(/^ORIGINE:/i, "").trim();
    else if (/^LUOGO:/i.test(line)) out.luogo = line.replace(/^LUOGO:/i, "").trim();
    else if (/^NOTA:/i.test(line)) out.nota = line.replace(/^NOTA:/i, "").trim();
    else if (/^FOTO:/i.test(line)) out.foto = line.replace(/^FOTO:/i, "").trim();
    else freeLines.push(line);
  }
  if (!out.nota && freeLines.length > 0) {
    out.nota = freeLines.join(" ");
  }
  return out;
}

async function buildAttachmentFromFile(file, forcedOrigin = "", forcedCaption = "") {
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const sha256 = await computeSha256(buf);
  const exif = parseJpegExif(buf);
  const auth = evaluateAuthenticity(exif);
  const mime = file.type || "image/jpeg";
  const dataUrl = bytesToDataUrl(bytes, mime);

  const origin =
    forcedOrigin || (auth.status === "anomaly" ? "Reperito da fonte esterna / terzi" : "Acquisito sul campo");
  const caption = forcedCaption || exif.imageDescription || "";

  // Genera SEMPRE la mappa ELA in memoria per consentire la verifica visiva su ogni foto
  // (nel report finale/PDF verrà mostrata solo per le foto con auth.status === "anomaly")
  let elaDataUrl = null;
  if (mime.startsWith("image/")) {
    try {
      elaDataUrl = await generateElaDataUrl(dataUrl, 0.9, 15);
    } catch {
      elaDataUrl = null;
    }
  }

  return {
    name: file.name,
    mime,
    bytes,
    dataUrl,
    elaDataUrl,
    sha256,
    exif,
    auth,
    origin,
    caption,
  };
}

function getAttachmentCode(entryIdx, attIdx) {
  const num = String(entryIdx + 1).padStart(2, "0");
  const letter = String.fromCharCode(97 + (attIdx % 26));
  return `ALL-${num}${letter}`;
}

function renderEntryInputs() {
  const container = document.getElementById("entries-container");
  if (!container) return;
  container.innerHTML = "";

  entries.forEach((entry, idx) => {
    const numStr = String(idx + 1).padStart(2, "0");
    const card = document.createElement("article");
    card.className = "obs-card";

    // Header Card: OSSERVAZIONE #01 + Rimuovi
    const header = document.createElement("div");
    header.className = "obs-card-header";

    const badge = document.createElement("span");
    badge.className = "obs-badge";
    badge.textContent = `OSSERVAZIONE #${numStr}`;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn-mono";
    removeBtn.textContent = "Rimuovi";
    removeBtn.disabled = entries.length === 1;
    removeBtn.addEventListener("click", () => {
      entries.splice(idx, 1);
      renderEntryInputs();
      renderPreview();
    });

    header.append(badge, removeBtn);

    // Riga 1: Ora + Luogo/Fonte con etichette chiare
    const timePlaceGrid = document.createElement("div");
    timePlaceGrid.className = "obs-time-place";

    const timeGroup = document.createElement("div");
    const timeLabel = document.createElement("label");
    timeLabel.className = "form-label";
    timeLabel.textContent = "Ora";
    const timeInput = document.createElement("input");
    timeInput.className = "form-control mono";
    timeInput.placeholder = "09:00";
    timeInput.value = entry.time;
    timeInput.addEventListener("input", (e) => {
      entries[idx].time = e.target.value;
      renderPreview();
    });
    timeGroup.append(timeLabel, timeInput);

    const placeGroup = document.createElement("div");
    const placeLabel = document.createElement("label");
    placeLabel.className = "form-label";
    placeLabel.textContent = "Luogo / Fonte / Sistema";
    const placeInput = document.createElement("input");
    placeInput.className = "form-control";
    placeInput.placeholder = "Es. Parcheggio ingresso / Registro pubblico";
    placeInput.value = entry.place;
    placeInput.addEventListener("input", (e) => {
      entries[idx].place = e.target.value;
      renderPreview();
    });
    placeGroup.append(placeLabel, placeInput);

    timePlaceGrid.append(timeGroup, placeGroup);

    // Riga 2: Descrizione oggettiva
    const noteGroup = document.createElement("div");
    const noteLabel = document.createElement("label");
    noteLabel.className = "form-label";
    noteLabel.textContent = "Descrizione Oggettiva del Fatto / Riscontro";
    const noteInput = document.createElement("textarea");
    noteInput.className = "form-control";
    noteInput.style.minHeight = "68px";
    noteInput.placeholder = "Annota in modo neutro e cronologico ciò che è stato osservato...";
    noteInput.value = entry.note;
    noteInput.addEventListener("input", (e) => {
      entries[idx].note = e.target.value;
      renderPreview();
    });
    noteGroup.append(noteLabel, noteInput);

    // Area Allegati Fotografici separata
    const attArea = document.createElement("div");
    attArea.className = "obs-attachments-area";

    const actionsBar = document.createElement("div");
    actionsBar.className = "toolbar";

    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*,.txt";
    fileInput.multiple = true;
    fileInput.className = "sr-only";
    fileInput.addEventListener("change", async () => {
      if (!fileInput.files?.length) return;
      const selected = Array.from(fileInput.files);
      const localTxtMap = new Map();
      const localImgs = [];

      for (const f of selected) {
        const ext = f.name.split(".").pop()?.toLowerCase() || "";
        const stem = f.name.replace(/\.[^.]+$/, "").toLowerCase();
        if (ext === "txt") {
          localTxtMap.set(stem, parseSidecarTxt(await f.text()));
        } else if (["jpg", "jpeg", "png", "webp"].includes(ext) || f.type.startsWith("image/")) {
          localImgs.push(f);
        }
      }

      for (const imgFile of localImgs) {
        const stem = imgFile.name.replace(/\.[^.]+$/, "").toLowerCase();
        const sidecar = localTxtMap.get(stem) || {};
        const att = await buildAttachmentFromFile(imgFile, sidecar.origine, sidecar.foto);
        entries[idx].attachments.push(att);

        const dtObj = parseExifDate(att.exif.dateTimeOriginal);
        if (dtObj && !entries[idx].time) {
          entries[idx].time = formatTimeHm(dtObj);
        }
        if (sidecar.luogo && !entries[idx].place) {
          entries[idx].place = sidecar.luogo;
        } else if (att.exif.gps && !entries[idx].place) {
          entries[idx].place = `GPS ${att.exif.gps.lat.toFixed(5)}, ${att.exif.gps.lon.toFixed(5)}`;
        }
        if (sidecar.nota) {
          entries[idx].note = entries[idx].note ? `${entries[idx].note} | ${sidecar.nota}` : sidecar.nota;
        }
      }

      fileInput.value = "";
      renderEntryInputs();
      renderPreview();
    });

    const uploadBtn = document.createElement("button");
    uploadBtn.type = "button";
    uploadBtn.className = "btn btn-mono";
    uploadBtn.textContent = "+ Foto (+ .txt)";
    uploadBtn.title = "Seleziona una o più foto (e opzionalmente il relativo file .txt con lo stesso nome)";
    uploadBtn.addEventListener("click", () => fileInput.click());

    const webcamBtn = document.createElement("button");
    webcamBtn.type = "button";
    webcamBtn.className = "btn btn-mono";
    webcamBtn.textContent = "Scatta da Webcam";
    webcamBtn.addEventListener("click", () => openWebcamForEntry(idx));

    actionsBar.append(fileInput, uploadBtn, webcamBtn);
    attArea.appendChild(actionsBar);

    if (entry.attachments.length > 0) {
      const thumbsStrip = document.createElement("div");
      thumbsStrip.className = "thumbs-strip";
      entry.attachments.forEach((att, attIdx) => {
        const code = getAttachmentCode(idx, attIdx);
        const item = document.createElement("div");
        item.className = "att-editor-item";

        const topRow = document.createElement("div");
        topRow.className = "att-editor-top";

        const meta = document.createElement("div");
        meta.className = "att-editor-meta";

        const img = document.createElement("img");
        img.src = att.dataUrl;
        img.alt = att.name;

        const label = document.createElement("span");
        const flag = att.auth.status === "anomaly" ? " [ANOMALIA]" : "";
        label.textContent = `${code} · ${att.name}${flag}`;

        meta.append(img, label);

        const btns = document.createElement("span");
        btns.className = "att-editor-btns";

        const elaBtn = document.createElement("button");
        elaBtn.type = "button";
        elaBtn.className = "btn btn-mono";
        elaBtn.style.padding = "0.2rem 0.5rem";
        elaBtn.style.fontSize = "0.72rem";
        elaBtn.textContent = "ELA";
        elaBtn.title = "Ispeziona mappa ELA di questa foto (anche se originale)";
        elaBtn.addEventListener("click", () => openElaInspectModal(att, code));

        const saveTxtBtn = document.createElement("button");
        saveTxtBtn.type = "button";
        saveTxtBtn.className = "btn btn-mono";
        saveTxtBtn.style.padding = "0.2rem 0.5rem";
        saveTxtBtn.style.fontSize = "0.72rem";
        saveTxtBtn.textContent = "Salva .txt";
        saveTxtBtn.title = "Salva file sidecar .txt associato a questa foto sul PC";
        saveTxtBtn.addEventListener("click", () => downloadSidecarForEntry(att, entries[idx]));

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "thumb-remove";
        delBtn.title = "Rimuovi foto";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", () => {
          entries[idx].attachments.splice(attIdx, 1);
          renderEntryInputs();
          renderPreview();
        });

        btns.append(elaBtn, saveTxtBtn, delBtn);
        topRow.append(meta, btns);

        const captionGroup = document.createElement("div");
        const captionLabel = document.createElement("label");
        captionLabel.className = "form-label";
        captionLabel.textContent = `Descrizione della Foto (${code})`;

        const captionInput = document.createElement("textarea");
        captionInput.className = "form-control";
        captionInput.style.minHeight = "68px";
        captionInput.placeholder = `Descrivi ciò che mostra lo scatto ${code} (soggetto, inquadratura, dettagli visivi)...`;
        captionInput.value = att.caption || "";
        captionInput.addEventListener("input", (e) => {
          entries[idx].attachments[attIdx].caption = e.target.value;
          renderPreview();
        });

        captionGroup.append(captionLabel, captionInput);
        item.append(topRow, captionGroup);
        thumbsStrip.appendChild(item);
      });
      attArea.appendChild(thumbsStrip);
    }

    card.append(header, timePlaceGrid, noteGroup, attArea);
    container.appendChild(card);
  });

  updateLiveCounters();
}

function updateLiveCounters() {
  const totalPhotos = entries.reduce((sum, e) => sum + e.attachments.length, 0);
  const countText = `${entries.length} osservazion${entries.length === 1 ? "e" : "i"} · ${totalPhotos} allegat${totalPhotos === 1 ? "o" : "i"}`;
  const liveEl = document.getElementById("editor-live-count");
  if (liveEl) liveEl.textContent = `Pronto: ${countText}`;
  const tabPreview = document.getElementById("tab-preview");
  if (tabPreview) tabPreview.textContent = `02 // Anteprima Report (${entries.length} · ${totalPhotos} foto)`;
}

/* --- GESTIONE WEBCAM --- */
function initWebcamModal() {
  const modal = document.getElementById("webcam-modal");
  const closeBtn = document.getElementById("webcam-close-btn");
  const captureBtn = document.getElementById("webcam-capture-btn");

  closeBtn?.addEventListener("click", closeWebcamModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeWebcamModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeWebcamModal();
  });

  captureBtn?.addEventListener("click", async () => {
    const video = document.getElementById("webcam-video");
    if (!video || !video.videoWidth || webcamTargetEntryIndex === null) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
    if (blob) {
      const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
      const file = new File([blob], `webcam_${ts}.jpg`, { type: "image/jpeg" });
      const att = await buildAttachmentFromFile(file, "Acquisito da webcam locale");
      entries[webcamTargetEntryIndex].attachments.push(att);
      renderEntryInputs();
      renderPreview();
    }
    closeWebcamModal();
  });
}

async function openWebcamForEntry(entryIdx) {
  const modal = document.getElementById("webcam-modal");
  const video = document.getElementById("webcam-video");
  const statusEl = document.getElementById("webcam-status");
  const captureBtn = document.getElementById("webcam-capture-btn");

  webcamTargetEntryIndex = entryIdx;
  modal.hidden = false;
  captureBtn.disabled = true;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    statusEl.textContent = "Webcam non supportata o contesto non sicuro (usa HTTPS o localhost).";
    return;
  }

  try {
    statusEl.textContent = "Avvio fotocamera locale...";
    activeWebcamStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false,
    });
    video.srcObject = activeWebcamStream;
    captureBtn.disabled = false;
    statusEl.textContent = "Fotocamera attiva · Si spegnerà automaticamente dopo lo scatto.";
  } catch (err) {
    statusEl.textContent = `Accesso fotocamera negato o non disponibile (${err.name}).`;
  }
}

function closeWebcamModal() {
  const modal = document.getElementById("webcam-modal");
  const video = document.getElementById("webcam-video");
  if (activeWebcamStream) {
    activeWebcamStream.getTracks().forEach((track) => track.stop());
    activeWebcamStream = null;
  }
  if (video) video.srcObject = null;
  if (modal) modal.hidden = true;
  webcamTargetEntryIndex = null;
}

/* --- ANTEPRIMA, TRACCIATO GPS SVG & VERIFICA AUTENTICITÀ --- */
function getFormData() {
  return {
    type: document.getElementById("report-type")?.value || "",
    code: document.getElementById("report-code")?.value || "SENZA-CODICE",
    date: document.getElementById("report-date")?.value || "",
    author: document.getElementById("report-author")?.value || "",
    location: document.getElementById("report-location")?.value || "Non specificata",
    subject: document.getElementById("report-subject")?.value || "—",
    summary: document.getElementById("report-summary")?.value || "—",
  };
}

function collectAllAttachments() {
  const list = [];
  entries.forEach((entry, entryIdx) => {
    entry.attachments.forEach((att, attIdx) => {
      const code = getAttachmentCode(entryIdx, attIdx);
      list.push({
        code,
        entryTime: entry.time || "—",
        entryPlace: entry.place || "—",
        zipPath: `allegati/${code}_${safeFileSlug(att.name, true)}`,
        ...att,
      });
    });
  });
  return list;
}

function buildGpsTrackSectionHtml(allAtts) {
  const gpsPoints = allAtts.filter((a) => a.exif?.gps);
  if (gpsPoints.length === 0) return "";

  // Calcolo distanze progressive
  let totalMeters = 0;
  const legNotes = [];
  for (let i = 1; i < gpsPoints.length; i++) {
    const p1 = gpsPoints[i - 1].exif.gps;
    const p2 = gpsPoints[i].exif.gps;
    const dist = haversineMeters(p1.lat, p1.lon, p2.lat, p2.lon);
    totalMeters += dist;
    legNotes.push(`${gpsPoints[i - 1].code} → ${gpsPoints[i].code}: ${formatDistance(dist)}`);
  }

  // Mini-tracciato SVG normalizzato (100% offline, 0 API esterne)
  const lats = gpsPoints.map((p) => p.exif.gps.lat);
  const lons = gpsPoints.map((p) => p.exif.gps.lon);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLon = Math.min(...lons);
  const maxLon = Math.max(...lons);
  const spanLat = maxLat - minLat || 0.002;
  const spanLon = maxLon - minLon || 0.002;

  const W = 540;
  const H = 170;
  const PAD = 34;

  const coords = gpsPoints.map((p) => {
    const x = PAD + ((p.exif.gps.lon - minLon) / spanLon) * (W - PAD * 2);
    const y = H - PAD - ((p.exif.gps.lat - minLat) / spanLat) * (H - PAD * 2);
    return { x, y, code: p.code, time: p.entryTime, gps: p.exif.gps };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const circlesSvg = coords
    .map(
      (c, i) => `
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="6" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2"/>
      <text x="${(c.x + 9).toFixed(1)}" y="${(c.y - 6).toFixed(1)}" fill="#0F172A" font-family="monospace" font-size="11" font-weight="700">${escapeHtml(c.code)} (${escapeHtml(c.time)})</text>
      <text x="${(c.x + 9).toFixed(1)}" y="${(c.y + 8).toFixed(1)}" fill="#475569" font-family="monospace" font-size="9">${i + 1}. ${c.gps.lat.toFixed(4)}, ${c.gps.lon.toFixed(4)}</text>`
    )
    .join("");

  const osmLinks = gpsPoints
    .map(
      (p) =>
        `<a href="https://www.openstreetmap.org/?mlat=${p.exif.gps.lat}&mlon=${p.exif.gps.lon}#map=16/${p.exif.gps.lat}/${p.exif.gps.lon}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.code)}</a>`
    )
    .join(" · ");

  return `
    <h3>Tracciato Geografico GPS (Estratto da EXIF · 100% Offline)</h3>
    <div class="gps-box">
      <svg class="gps-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tracciato schematico punti GPS">
        <polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-dasharray="5,4" points="${polylinePoints}"/>
        ${circlesSvg}
      </svg>
      <div class="mono" style="font-size:0.74rem; color:var(--text-secondary);">
        <strong>Punti GPS rilevati:</strong> ${gpsPoints.length} · <strong>Spostamento cumulato stimato:</strong> ${formatDistance(totalMeters)}<br>
        ${legNotes.length ? `<strong>Tratte:</strong> ${escapeHtml(legNotes.join(" | "))}<br>` : ""}
        <span class="no-print"><strong>Apri su OpenStreetMap:</strong> ${osmLinks}</span>
      </div>
    </div>`;
}

function renderPreview() {
  const sheet = document.getElementById("preview-sheet");
  if (!sheet) return;
  const d = getFormData();
  const allAtts = collectAllAttachments();

  const rowsHtml = entries
    .map((e, idx) => {
      const codes = e.attachments.map((_, aIdx) => getAttachmentCode(idx, aIdx)).join(", ") || "—";
      return `
      <tr>
        <td class="mono">${escapeHtml(e.time || "—")}</td>
        <td>${escapeHtml(e.place || "—")}</td>
        <td>${escapeHtml(e.note || "—")}</td>
        <td class="mono">${escapeHtml(codes)}</td>
      </tr>`;
    })
    .join("");

  const gpsHtml = buildGpsTrackSectionHtml(allAtts);

  const shaTableHtml =
    allAtts.length > 0
      ? `
      <h3>Elenco Allegati, Origine, Verifica EXIF &amp; SHA-256</h3>
      <table class="preview-table">
        <thead>
          <tr>
            <th style="width:68px;">Codice</th>
            <th style="width:24%;">File &amp; Origine</th>
            <th style="width:32%;">Verifica Autenticità / EXIF</th>
            <th>Impronta SHA-256</th>
          </tr>
        </thead>
        <tbody>
          ${allAtts
            .map((a) => {
              const badgeClass = a.auth.status === "anomaly" ? "badge-anomaly" : "badge-ok";
              const badgeText = a.auth.status === "anomaly" ? "NON ORIGINALE / ANOMALIA" : "COERENTE";
              const detail = a.auth.reasons.join(" · ");
              return `
              <tr>
                <td class="mono">${escapeHtml(a.code)}</td>
                <td><strong>${escapeHtml(a.name)}</strong><br><span style="font-size:0.76rem; color:var(--text-secondary);">${escapeHtml(a.origin)}</span></td>
                <td><span class="${badgeClass}">${badgeText}</span><br><span style="font-size:0.74rem; color:var(--text-secondary);">${escapeHtml(detail)}</span></td>
                <td class="mono" style="font-size:0.68rem; word-break:break-all;">${escapeHtml(a.sha256)}</td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>`
      : "";

  const galleryHtml =
    allAtts.length > 0
      ? `
      <h3>Documentazione Fotografica</h3>
      <div class="evidence-grid">
        ${allAtts
          .map((a) => {
            const isAnomaly = a.auth.status === "anomaly";
            const badgeClass = isAnomaly ? "badge-anomaly" : "badge-ok";
            const badgeText = isAnomaly ? "ANOMALIA EXIF · FILTRO ELA" : "EXIF OK";

            if (isAnomaly && a.elaDataUrl) {
              return `
              <figure class="evidence-card evidence-card-anomaly" style="margin:0;">
                <div class="anomaly-pair">
                  <img src="${a.dataUrl}" alt="${escapeHtml(a.code)} — Foto reperita">
                  <img src="${a.elaDataUrl}" alt="${escapeHtml(a.code)} — Filtro anomalia ELA">
                </div>
                <figcaption class="evidence-caption">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                    <strong>${escapeHtml(a.code)} · ${escapeHtml(a.name)} (Sx: Foto reperita · Dx: Filtro ELA &times;15)</strong>
                    <span class="${badgeClass}">${badgeText}</span>
                  </div>
                  ${a.caption ? `<div style="margin-top:0.3rem;"><strong>Descrizione foto:</strong> ${escapeHtml(a.caption)}</div>` : ""}
                  <div style="margin-top:0.2rem; color:var(--text-secondary);">${escapeHtml(a.origin)} — ${escapeHtml(a.auth.reasons.join("; "))}</div>
                  <div class="evidence-hash">SHA-256: ${escapeHtml(a.sha256)}</div>
                </figcaption>
              </figure>`;
            }

            return `
            <figure class="evidence-card" style="margin:0;">
              <img src="${a.dataUrl}" alt="${escapeHtml(a.code)} — ${escapeHtml(a.name)}">
              <figcaption class="evidence-caption">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                  <strong>${escapeHtml(a.code)} · ${escapeHtml(a.entryTime)}</strong>
                  <span class="${badgeClass}">${badgeText}</span>
                </div>
                ${a.caption ? `<div style="margin-top:0.3rem;"><strong>Descrizione foto:</strong> ${escapeHtml(a.caption)}</div>` : ""}
                <div style="margin-top:0.2rem; color:var(--text-secondary);">${escapeHtml(a.origin)} — ${escapeHtml(a.entryPlace)}</div>
                <div class="evidence-hash">SHA-256: ${escapeHtml(a.sha256.slice(0, 32))}...</div>
              </figcaption>
            </figure>`;
          })
          .join("")}
      </div>`
      : "";

  sheet.innerHTML = `
    <div class="sheet-banner">
      <div>
        <p class="card-kicker" style="margin:0;">${escapeHtml(d.code)}</p>
        <h2>${escapeHtml(d.type)}</h2>
      </div>
      <span class="sheet-stamp">CF // DOSSIER</span>
    </div>

    <div class="preview-meta">
      <div><strong>Data:</strong> ${escapeHtml(d.date || "—")}</div>
      <div><strong>Redattore:</strong> ${escapeHtml(d.author || "—")}</div>
      <div style="grid-column:1 / -1;"><strong>Ambito / Località:</strong> ${escapeHtml(d.location)}</div>
    </div>

    <h3>1. Oggetto e Mandato</h3>
    <p>${escapeHtml(d.subject)}</p>

    <h3>2. Cronologia Oggettiva / Riscontri</h3>
    <table class="preview-table">
      <thead>
        <tr>
          <th style="width:62px;">Ora</th>
          <th style="width:24%;">Luogo / Fonte</th>
          <th>Descrizione Oggettiva</th>
          <th style="width:94px;">Reperti</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>

    ${gpsHtml}
    ${shaTableHtml}
    ${galleryHtml}

    <h3>Riepilogo Conclusivo</h3>
    <p>${escapeHtml(d.summary)}</p>

    <div class="sheet-footer">
      <span>Redatto da: ${escapeHtml(d.author || "—")} · Strumento dimostrativo (non sostituisce software professionali)</span>
      <span>Data: ${escapeHtml(d.date || "—")} · Allegati: ${allAtts.length}</span>
    </div>
  `;
}

/* --- EXPORT MARKDOWN & PACCHETTO ZIP --- */
function buildMarkdown() {
  const d = getFormData();
  const allAtts = collectAllAttachments();

  const tableRows = entries
    .map((e, idx) => {
      const codes = e.attachments.map((_, aIdx) => getAttachmentCode(idx, aIdx)).join(", ") || "—";
      return `| ${e.time || "—"} | ${e.place || "—"} | ${e.note || "—"} | ${codes} |`;
    })
    .join("\n");

  const attSection =
    allAtts.length > 0
      ? `\n## Allegati, Descrizione Foto, Origine, Esito Verifica & SHA-256\n\n| Codice | Descrizione Foto | Origine | Esito Verifica | Percorso | SHA-256 |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n` +
        allAtts
          .map(
            (a) =>
              `| \`${a.code}\` | ${a.caption || "—"} | ${a.origin} | ${a.auth.label} | \`${a.zipPath}\` | \`${a.sha256}\` |`
          )
          .join("\n") +
        "\n"
      : "";

  return `# ${d.type}

* **Codice Pratica:** \`${d.code}\`
* **Data:** \`${d.date}\`
* **Redattore:** ${d.author}
* **Ambito / Località:** ${d.location}
* **Nota:** Strumento a scopo dimostrativo (non sostituisce software professionali dedicati).

---

## 1. Oggetto e Mandato
${d.subject}

## 2. Cronologia Oggettiva / Riscontri

| Ora | Luogo / Fonte | Descrizione Oggettiva | Reperti |
| :--- | :--- | :--- | :--- |
${tableRows}
${attSection}
## Riepilogo Conclusivo
${d.summary}
`;
}

function buildStandalonePrintableHtml() {
  const d = getFormData();
  const allAtts = collectAllAttachments();
  const sheetHtml = document.getElementById("preview-sheet")?.innerHTML || "";

  let cleanHtml = sheetHtml;
  allAtts.forEach((a) => {
    cleanHtml = cleanHtml.replaceAll(a.dataUrl, a.zipPath);
    if (a.auth.status === "anomaly" && a.elaDataUrl) {
      cleanHtml = cleanHtml.replaceAll(a.elaDataUrl, `allegati/${a.code}_ELA.png`);
    }
  });

  return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(d.code)} — ${escapeHtml(d.type)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0F172A; margin: 24px auto; max-width: 840px; line-height: 1.55; }
    .sheet-banner { display: flex; justify-content: space-between; border-top: 4px solid #1D4ED8; border-bottom: 1px solid #CBD5E1; padding: 12px 0; margin-bottom: 16px; }
    .sheet-stamp { font-family: monospace; font-size: 12px; color: #1D4ED8; border: 1px solid #CBD5E1; padding: 4px 8px; height: fit-content; }
    .preview-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: #F1F5F9; padding: 10px; font-family: monospace; font-size: 12px; margin-bottom: 16px; }
    h3 { font-family: monospace; font-size: 13px; color: #1D4ED8; text-transform: uppercase; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; margin-top: 22px; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    th, td { border: 1px solid #CBD5E1; padding: 6px 8px; text-align: left; vertical-align: top; }
    th { background: #F1F5F9; }
    .mono { font-family: monospace; }
    .badge-ok { font-family: monospace; font-size: 10px; padding: 2px 5px; background: #F0FDFA; color: #0F766E; border: 1px solid #0F766E; }
    .badge-anomaly { font-family: monospace; font-size: 10px; padding: 2px 5px; background: #FFFBEB; color: #B45309; border: 1px solid #B45309; }
    .gps-box { border: 1px solid #CBD5E1; background: #F8FAFC; padding: 10px; break-inside: avoid; }
    .gps-svg { width: 100%; height: auto; background: #FFFFFF; border: 1px solid #E2E8F0; }
    .evidence-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .evidence-card { border: 1px solid #CBD5E1; break-inside: avoid; }
    .evidence-card-anomaly { grid-column: 1 / -1; border-color: #B45309; }
    .anomaly-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; background: #0B1220; }
    .anomaly-pair img { width: 100%; height: 220px; object-fit: contain; background: #0B1220; display: block; }
    .evidence-card img { width: 100%; height: 180px; object-fit: cover; display: block; }
    .evidence-caption { padding: 8px; font-size: 12px; }
    .evidence-hash { font-family: monospace; font-size: 10px; color: #475569; word-break: break-all; }
    .sheet-footer { margin-top: 24px; padding-top: 10px; border-top: 1px solid #CBD5E1; display: flex; justify-content: space-between; font-family: monospace; font-size: 11px; }
  </style>
</head>
<body>
${cleanHtml}
</body>
</html>`;
}

function exportDossierZip() {
  const d = getFormData();
  const allAtts = collectAllAttachments();
  const encoder = new TextEncoder();

  const shaLines = allAtts.map((a) => `${a.sha256}  ${a.zipPath}`);
  if (shaLines.length === 0) shaLines.push("# Nessun allegato fotografico incluso.");

  const extraElaFiles = allAtts
    .filter((a) => a.auth.status === "anomaly" && a.elaDataUrl)
    .map((a) => ({
      name: `allegati/${a.code}_ELA.png`,
      data: dataUrlToBytes(a.elaDataUrl),
    }));

  const zipFiles = [
    { name: "report.md", data: encoder.encode(buildMarkdown()) },
    { name: "report-stampabile.html", data: encoder.encode(buildStandalonePrintableHtml()) },
    { name: "SHA256SUMS.txt", data: encoder.encode(shaLines.join("\n") + "\n") },
    ...allAtts.map((a) => ({ name: a.zipPath, data: a.bytes })),
    ...extraElaFiles,
  ];

  const blob = buildZipBlob(zipFiles);
  triggerDownload(blob, `${safeFileSlug(d.code)}_pacchetto_reperti.zip`);
}

/* --- MODALE DEMO/CREA .TXT SIDECAR & MODALE ISPEZIONE ELA --- */
function initSidecarModal() {
  const openBtn = document.getElementById("sidecar-guide-btn");
  const modal = document.getElementById("sidecar-modal");
  const closeBtn = document.getElementById("sidecar-close");
  const dlBtn = document.getElementById("sc-download-btn");

  const close = () => {
    if (modal) modal.hidden = true;
  };
  openBtn?.addEventListener("click", () => {
    if (modal) modal.hidden = false;
  });
  closeBtn?.addEventListener("click", close);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) close();
  });

  dlBtn?.addEventListener("click", () => {
    const rawName = (document.getElementById("sc-filename")?.value || "reperto").replace(/\.[^.]+$/, "");
    const origin = document.getElementById("sc-origin")?.value || "Acquisito sul campo";
    const place = document.getElementById("sc-place")?.value || "Località da specificare";
    const note = document.getElementById("sc-note")?.value || "Nota osservativa oggettiva.";
    const photoDesc = document.getElementById("sc-photo-desc")?.value || "Descrizione visiva dello scatto.";
    const txt = `ORIGINE: ${origin}\nLUOGO: ${place}\nNOTA: ${note}\nFOTO: ${photoDesc}\n`;
    triggerDownload(new Blob([txt], { type: "text/plain;charset=utf-8" }), `${safeFileSlug(rawName)}.txt`);
  });
}

function downloadSidecarForEntry(att, entry) {
  const stem = att.name.replace(/\.[^.]+$/, "");
  const txt =
    `ORIGINE: ${att.origin}\n` +
    `LUOGO: ${entry.place || "Non specificata"}\n` +
    `NOTA: ${entry.note || "Nessuna nota inserita."}\n` +
    `FOTO: ${att.caption || "Nessuna descrizione foto inserita."}\n`;
  triggerDownload(new Blob([txt], { type: "text/plain;charset=utf-8" }), `${stem}.txt`);
}

function initElaInspectModal() {
  const modal = document.getElementById("ela-inspect-modal");
  const closeBtn = document.getElementById("ela-inspect-close");
  const close = () => {
    if (modal) modal.hidden = true;
  };
  closeBtn?.addEventListener("click", close);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) close();
  });
}

function openElaInspectModal(att, code) {
  const modal = document.getElementById("ela-inspect-modal");
  const metaEl = document.getElementById("ela-inspect-meta");
  const origImg = document.getElementById("ela-inspect-orig");
  const mapImg = document.getElementById("ela-inspect-map");
  if (!modal || !metaEl || !origImg || !mapImg) return;

  metaEl.textContent = `${code} — ${att.name} | Esito EXIF: ${att.auth.label} (${att.auth.reasons.join("; ")})`;
  origImg.src = att.dataUrl;
  mapImg.src = att.elaDataUrl || att.dataUrl;
  modal.hidden = false;
}

/* --- UTILITY --- */
function formatDateIso(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatTimeHm(dateObj) {
  const h = String(dateObj.getHours()).padStart(2, "0");
  const m = String(dateObj.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

function dataUrlToBytes(dataUrl) {
  const base64 = dataUrl.split(",")[1] || "";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function bytesToDataUrl(bytes, mime) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return `data:${mime};base64,${btoa(binary)}`;
}

function safeFileSlug(text, keepDot = false) {
  const regex = keepDot ? /[^a-zA-Z0-9._-]/g : /[^a-zA-Z0-9_-]/g;
  return String(text || "file").replace(regex, "_");
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
