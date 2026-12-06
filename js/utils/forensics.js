/**
 * forensics.js — Modulo condiviso Vanilla JS per analisi file lato client (0 dipendenze esterne).
 * Funzioni:
 * - computeSha256(arrayBuffer)
 * - parseJpegExif(arrayBuffer)
 * - evaluateAuthenticity(exifResult)
 * - generateElaDataUrl(imageSrc, quality, scale)
 * - haversineMeters(lat1, lon1, lat2, lon2)
 */

const EXIF_LABELS = {
  0x010e: "Descrizione (ImageDescription)",
  0x010f: "Produttore (Make)",
  0x0110: "Modello Dispositivo (Model)",
  0x0112: "Orientamento",
  0x0131: "Software",
  0x0132: "Data/Ora Modifica",
  0x9003: "Data/Ora Scatto Originale",
  0x9004: "Data/Ora Digitalizzazione",
};

const EDITOR_SIGNATURES = [
  "picasa",
  "photoshop",
  "adobe",
  "gimp",
  "canva",
  "lightroom",
  "snapseed",
  "midjourney",
  "stable diffusion",
  "dall-e",
  "firefly",
  "gemini",
  "paint",
  "affinity",
  "pixlr",
];

export async function computeSha256(arrayBuffer) {
  if (!window.crypto || !window.crypto.subtle) {
    return "richiede-https-o-localhost";
  }
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", arrayBuffer);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Parser leggero EXIF JPEG (APP1 / TIFF IFD0 + ExifIFD + GPSInfo).
 */
export function parseJpegExif(buffer) {
  const view = new DataView(buffer);
  const empty = {
    status: "not-jpeg",
    make: null,
    model: null,
    software: null,
    dateTime: null,
    dateTimeOriginal: null,
    imageDescription: null,
    gps: null,
    entries: [],
  };

  if (view.byteLength < 12 || view.getUint16(0, false) !== 0xffd8) {
    return empty;
  }

  let offset = 2;
  while (offset + 4 < view.byteLength) {
    const marker = view.getUint16(offset, false);
    offset += 2;

    if (marker === 0xffe1) {
      const length = view.getUint16(offset, false);
      if (getAscii(view, offset + 2, 4) === "Exif") {
        const tiffStart = offset + 8;
        return parseTiffHeader(view, tiffStart);
      }
      offset += length;
    } else if ((marker & 0xff00) !== 0xff00 || marker === 0xffda || marker === 0xffd9) {
      break;
    } else {
      const segLen = view.getUint16(offset, false);
      offset += segLen;
    }
  }

  return { ...empty, status: "ok" };
}

function parseTiffHeader(view, tiffStart) {
  const result = {
    status: "ok",
    make: null,
    model: null,
    software: null,
    dateTime: null,
    dateTimeOriginal: null,
    imageDescription: null,
    gps: null,
    entries: [],
  };

  const byteOrder = view.getUint16(tiffStart, false);
  const littleEndian = byteOrder === 0x4949;
  if (!littleEndian && byteOrder !== 0x4d4d) return result;

  const firstIfdOffset = view.getUint32(tiffStart + 4, littleEndian);
  const pointers = readIfd(view, tiffStart, tiffStart + firstIfdOffset, littleEndian, result);

  if (pointers.exifOffset) {
    readIfd(view, tiffStart, tiffStart + pointers.exifOffset, littleEndian, result);
  }
  if (pointers.gpsOffset) {
    result.gps = readGpsIfd(view, tiffStart, tiffStart + pointers.gpsOffset, littleEndian);
  }

  return result;
}

function readIfd(view, tiffStart, dirStart, littleEndian, result) {
  const pointers = { exifOffset: null, gpsOffset: null };
  if (dirStart + 2 > view.byteLength) return pointers;

  const count = view.getUint16(dirStart, littleEndian);
  for (let i = 0; i < count; i++) {
    const entryOffset = dirStart + 2 + i * 12;
    if (entryOffset + 12 > view.byteLength) break;

    const tag = view.getUint16(entryOffset, littleEndian);
    const type = view.getUint16(entryOffset + 2, littleEndian);
    const numValues = view.getUint32(entryOffset + 4, littleEndian);

    if (tag === 0x8769) {
      pointers.exifOffset = view.getUint32(entryOffset + 8, littleEndian);
      continue;
    }
    if (tag === 0x8825) {
      pointers.gpsOffset = view.getUint32(entryOffset + 8, littleEndian);
      continue;
    }

    const label = EXIF_LABELS[tag];
    if (!label) continue;

    let valueStr = "";
    if (type === 2) {
      const valueOffset =
        numValues > 4 ? tiffStart + view.getUint32(entryOffset + 8, littleEndian) : entryOffset + 8;
      valueStr = getAscii(view, valueOffset, numValues).replace(/\0+$/, "").trim();
    } else if (type === 3 && numValues === 1) {
      valueStr = String(view.getUint16(entryOffset + 8, littleEndian));
    }

    if (!valueStr) continue;
    result.entries.push([label, valueStr]);

    if (tag === 0x010e) result.imageDescription = valueStr;
    if (tag === 0x010f) result.make = valueStr;
    if (tag === 0x0110) result.model = valueStr;
    if (tag === 0x0131) result.software = valueStr;
    if (tag === 0x0132) result.dateTime = valueStr;
    if (tag === 0x9003) result.dateTimeOriginal = valueStr;
  }

  return pointers;
}

function readGpsIfd(view, tiffStart, dirStart, littleEndian) {
  if (dirStart + 2 > view.byteLength) return null;
  const count = view.getUint16(dirStart, littleEndian);
  let latRef = "N";
  let lonRef = "E";
  let latVals = null;
  let lonVals = null;

  for (let i = 0; i < count; i++) {
    const entryOffset = dirStart + 2 + i * 12;
    if (entryOffset + 12 > view.byteLength) break;
    const tag = view.getUint16(entryOffset, littleEndian);
    const valueOffset = tiffStart + view.getUint32(entryOffset + 8, littleEndian);

    if (tag === 0x0001) latRef = getAscii(view, entryOffset + 8, 1);
    if (tag === 0x0003) lonRef = getAscii(view, entryOffset + 8, 1);
    if (tag === 0x0002) latVals = readThreeRationals(view, valueOffset, littleEndian);
    if (tag === 0x0004) lonVals = readThreeRationals(view, valueOffset, littleEndian);
  }

  if (!latVals || !lonVals) return null;
  let lat = latVals[0] + latVals[1] / 60 + latVals[2] / 3600;
  let lon = lonVals[0] + lonVals[1] / 60 + lonVals[2] / 3600;
  if (latRef === "S") lat = -lat;
  if (lonRef === "W") lon = -lon;
  if (Number.isNaN(lat) || Number.isNaN(lon)) return null;
  return { lat, lon };
}

function readThreeRationals(view, offset, littleEndian) {
  if (offset + 24 > view.byteLength) return null;
  const out = [];
  for (let i = 0; i < 3; i++) {
    const num = view.getUint32(offset + i * 8, littleEndian);
    const den = view.getUint32(offset + i * 8 + 4, littleEndian);
    out.push(den ? num / den : 0);
  }
  return out;
}

function getAscii(view, start, length) {
  let out = "";
  const end = Math.min(start + length, view.byteLength);
  for (let i = start; i < end; i++) {
    out += String.fromCharCode(view.getUint8(i));
  }
  return out;
}

/**
 * Valuta in modo oggettivo i metadati EXIF di un JPEG per rilevare indicatori di rielaborazione/AI.
 */
export function evaluateAuthenticity(exif) {
  if (!exif || exif.status !== "ok") {
    return {
      status: "info",
      label: "Non valutabile via EXIF JPEG",
      reasons: ["File non JPEG: analisi EXIF fotocamera non applicabile."],
    };
  }

  const reasons = [];
  let suspectScore = 0;

  if (!exif.make && !exif.model) {
    suspectScore += 2;
    reasons.push("Assenza metadati fotocamera (Make/Model)");
  }
  if (!exif.dateTimeOriginal) {
    suspectScore += 2;
    reasons.push("Assenza data/ora di scatto originale (DateTimeOriginal)");
  }
  if (exif.software) {
    const swLower = exif.software.toLowerCase();
    const matched = EDITOR_SIGNATURES.some((sig) => swLower.includes(sig));
    if (matched) {
      suspectScore += 3;
      reasons.push(`Firma software di elaborazione rilevata (${exif.software})`);
    }
  }
  if (exif.dateTimeOriginal && exif.dateTime && exif.dateTimeOriginal !== exif.dateTime) {
    suspectScore += 1;
    reasons.push("Data modifica diversa dalla data di scatto originale");
  }

  if (suspectScore >= 3) {
    return {
      status: "anomaly",
      label: "Anomalia rilevata — Non risulta originale / Rielaborata",
      reasons,
    };
  }
  if (suspectScore > 0) {
    return {
      status: "warn",
      label: "Verifica consigliata — Metadati parziali",
      reasons,
    };
  }

  const device = [exif.make, exif.model].filter(Boolean).join(" ");
  return {
    status: "ok",
    label: "Coerente — Metadati fotocamera integri",
    reasons: [
      `Dispositivo: ${device}`,
      `Scatto originale: ${exif.dateTimeOriginal}`,
      exif.gps ? `GPS presente (${exif.gps.lat.toFixed(5)}, ${exif.gps.lon.toFixed(5)})` : "GPS assente",
    ],
  };
}

/**
 * Converte la data EXIF "YYYY:MM:DD HH:MM:SS" in oggetto Date (o null).
 */
export function parseExifDate(exifDateStr) {
  if (!exifDateStr) return null;
  const m = /^(\d{4}):(\d{2}):(\d{2})\s+(\d{2}):(\d{2}):(\d{2})/.exec(exifDateStr.trim());
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6]));
}

/**
 * Genera una mappa ELA (Error Level Analysis) 100% locale via <canvas>.
 * Ridimensiona a max 640px di larghezza per mantenere l'elaborazione istantanea.
 */
export async function generateElaDataUrl(imageSrc, quality = 0.9, scale = 15) {
  const img = await loadImage(imageSrc);
  const maxWidth = 640;
  const ratio = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
  const w = Math.max(1, Math.round(img.naturalWidth * ratio));
  const h = Math.max(1, Math.round(img.naturalHeight * ratio));

  const origCanvas = document.createElement("canvas");
  origCanvas.width = w;
  origCanvas.height = h;
  const origCtx = origCanvas.getContext("2d", { willReadFrequently: true });
  origCtx.drawImage(img, 0, 0, w, h);
  const origData = origCtx.getImageData(0, 0, w, h).data;

  // Ricompressione JPEG a qualità nota
  const recompressedUrl = origCanvas.toDataURL("image/jpeg", quality);
  const recompImg = await loadImage(recompressedUrl);

  const compCanvas = document.createElement("canvas");
  compCanvas.width = w;
  compCanvas.height = h;
  const compCtx = compCanvas.getContext("2d", { willReadFrequently: true });
  compCtx.drawImage(recompImg, 0, 0, w, h);
  const compData = compCtx.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement("canvas");
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext("2d");
  const outImgData = outCtx.createImageData(w, h);
  const dst = outImgData.data;

  for (let i = 0; i < origData.length; i += 4) {
    dst[i] = Math.min(255, Math.abs(origData[i] - compData[i]) * scale);
    dst[i + 1] = Math.min(255, Math.abs(origData[i + 1] - compData[i + 1]) * scale);
    dst[i + 2] = Math.min(255, Math.abs(origData[i + 2] - compData[i + 2]) * scale);
    dst[i + 3] = 255;
  }

  outCtx.putImageData(outImgData, 0, 0);
  return outCanvas.toDataURL("image/png");
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Distanza geodetica in metri tra due coordinate GPS (Formula di Haversine).
 */
export function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(2)} km`;
}
