# 08 — Matrice di Allineamento Contenuti (`Cosa vuoi realizzare?` ↔ `Mappa Competenze` ↔ Home)

Documento di controllo (*Docs-as-Code*) per verificare la coerenza tra le due prospettive di **Dossier Donut** (`apps/lens/lens-data.js`), ora integrato in modalità zero-scroll nella Sezione `01 // DOSSIER DONUT` (`#donut-section`) di `index.html`, e le altre sezioni del sito (`02 // AREE DI INTERVENTO` `#interventi`, `03 // LABORATORIO`, `04 // TITOLI & FORMAZIONE`, `05 // PERCORSO PROFESSIONALE`, `06 // CONTATTI & OPSEC`):
- **Vista 01.1 (`settori` — Default):** `01.1 Cosa ti serve?` (6 obiettivi trasversali a 2 livelli: *Sito Web*, *E-commerce*, *App & Tool*, *Ufficio & AI*, *Gestionale*, *Archivi & Dati*);
- **Vista 01.2 (`competenze`):** `01.2 Competenze` (mappa analitica completa a 3–4 livelli: strumenti, titoli, certificazioni, mobilità, cultura).

> **Archivio storico:** i testi di `#detail-panel` ("Dossier Panoramica", rimosso dalla Home per mantenere il Donut zero-scroll) e gli storici della Home sono conservati in `_private/archivio-testi-home.md`.

---

## 1. Mappa Trasversale (`01.1 Cosa ti serve?` → `01.2 Competenze`)

| Obiettivo (`settori`, Livello 1) | Pilastri trasversali (Livello 2) | Aree coperte in `Mappa Competenze` (`competenze`) |
| :--- | :--- | :--- |
| **Sito Web** | Struttura su misura/WordPress, SEO & GEO + Analytics + Mailing List, Grafica & Media AI, Hosting/Cloud | `sviluppo-software/web-cms`, `social-marketing/sm-ads-analytics`, `sm-grafica`, `ai-agenti/piattaforme-media-ai`, `sistemi-hardware-iot/vm-docker-hosting` |
| **E-commerce** | Store WooCommerce/CMS, SEO/GEO Prodotto + Analytics + Ads, Foto Catalogo & Media AI, Hosting & Flusso Ordini | `sviluppo-software/web-cms`, `ufficio-erp-grafica`, `social-marketing/sm-ads-analytics`, `sm-grafica`, `ai-agenti/piattaforme-media-ai` |
| **App & Tool** | Micro-App su sito (zero plugin pesanti), Web App AI-Assisted (Antigravity/Claude/AI Studio/Nautikos), Python/OCR/JSON/SQL/Cloud | `sviluppo-software/app-webapp`, `web-cms`, `ai-agenti/agenti-dev-mcp`, `automazione-ocr`, `sistemi-hardware-iot/vm-docker-hosting` |
| **Ufficio & AI** | Script Python senza spreco token AI, Connettori MCP (Email/Outlook/Calendar/File), Second Brain/Dashboard/Report/Slide, Formazione & Manuali SOP | `ai-agenti/agenti-dev-mcp`, `automazione-ocr`, `sviluppo-software/ufficio-erp-grafica`, `formazione-lingue/docenza-qa` |
| **Gestionale (ERP & CRM)** | Analisi flussi prima dello strumento, ERP modulari (Odoo), CRM Clienti & Preventivi, Pulizia Dati & Affiancamento | `sviluppo-software/ufficio-erp-grafica`, `operativita-mobilita/gestione-operativa` |
| **Archivi & Dati** | Riordino PDF/Studi & Obsidian, Second Brain/Dashboard/Slide AI, Metadati EXIF/PDF + SHA-256 + ELA + OSINT, VM/Docker/VeraCrypt + Report Builder + QGIS | `sviluppo-software/forensics-gis-osint`, `ufficio-erp-grafica`, `ai-agenti/agenti-dev-mcp`, `sistemi-hardware-iot/vm-docker-hosting`, `sicurezza-cifratura`, `operativita-mobilita/reportistica-metodo` |

---

## 2. Gap Sentinella & Omissioni Intenzionali

- **Gap sentinella intenzionale (per demo live di `dossier-sync-audit`):**
  - **LLM Locali (`Ollama` / `Google Colab`)** — presente in `competenze` (`llm-locali-colab`), lasciato volutamente fuori da `settori`.
- **Omissioni intenzionali in `01.1 Cosa ti serve?`:**
  - *Cultura, Autori, Film, Serie TV, YouTube, Hobby* (restano solo in `01.2 Competenze`);
  - *Direzione operativa 20+ anni, Mobilità Torino/Trasferte/Patenti A-B e Reti/IoT* (restano in `01.2 Competenze`, nella Scheda Identità Avatar, in `02.5` e in `percorso.html`).
