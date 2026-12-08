# 08 — Matrice Granulare di Allineamento Contenuti (Home ↔ Lens 01 ↔ Lens 02)

Documento di controllo (*Docs-as-Code*) che mappa **ogni singolo punto** (15 voci totali) delle **5 card** della Home (`index.html` → `#interventi`) rispetto alle due viste di **Dossier Lens** (`apps/lens/lens-data.js`):
- **Lens 01 (`competenze`):** `01 // Aree Profilo` (mappa analitica stile CV interattivo);
- **Lens 02 (`settori`):** `02 // Per Settore` (raggruppamento per campo d'uso).

> **Verifica automatica:** gli attributi invisibili `data-lens-ref="..."` su ogni `<li>` in `index.html` vengono verificati dalla skill [`.agents/skills/dossier-sync-audit/SKILL.md`](../.agents/skills/dossier-sync-audit/SKILL.md).

---

## 1. Mappa Granulare (15 Punti della Home → Lens 02 & Lens 01)

| Card | Punto Home (`<li>`) | Lens 02 — Per Settore (`data-lens-ref`) | Lens 01 — Aree Profilo | Stato |
| :--- | :--- | :--- | :--- | :--- |
| **01.1** | **Siti Web, CMS & Hosting** | `settore-web-tech/tech-siti-seo`, `tech-vm-docker` | `sviluppo-software/web-cms-db`, `sistemi-hardware-iot/vm-docker-hosting` | Allineato |
| **01.1** | **Micro-App & App Aziendali** | `settore-web-tech/tech-app-ai` | `sviluppo-software/app-webapp` | Allineato |
| **01.1** | **Visibilità & Supporto Digitale (SEO/GEO, Analytics, Grafica/Blog)** | `settore-web-tech/tech-siti-seo`, `settore-marketing/mkt-ads-analytics`, `mkt-grafica` | `sviluppo-software/web-cms-db`, `social-marketing/sm-ads-analytics`, `sm-grafica` | Allineato |
| **01.2** | **Automazione & Script Python** | `settore-web-tech/tech-app-ai` | `sviluppo-software/app-webapp`, `ai-agenti/agenti-dev-mcp` | Allineato |
| **01.2** | **Workflow AI & Connettori (MCP)** | `settore-web-tech/tech-app-ai`, `settore-ufficio/uff-suite-erp` | `ai-agenti/agenti-dev-mcp`, `piattaforme-media-ai` | Allineato |
| **01.2** | **Tool AI & Second Brain** | `settore-web-tech/tech-app-ai`, `settore-ufficio/uff-suite-erp` | `ai-agenti/agenti-dev-mcp`, `sviluppo-software/ufficio-erp-grafica` | Allineato |
| **01.3** | **Analisi prima dello strumento (ERP)** | `settore-ufficio/uff-suite-erp`, `uff-gestione` | `sviluppo-software/ufficio-erp-grafica`, `operativita-mobilita/gestione-operativa` | Allineato |
| **01.3** | **Approccio modulare (WooCommerce / Odoo)** | `settore-ufficio/uff-suite-erp`, `settore-web-tech/tech-siti-seo` | `sviluppo-software/ufficio-erp-grafica`, `web-cms-db` | Allineato |
| **01.3** | **Operatività & Supporto d'Ufficio (ERP)** | `settore-ufficio/uff-suite-erp`, `uff-gestione` | `sviluppo-software/ufficio-erp-grafica`, `operativita-mobilita/gestione-operativa` | Allineato |
| **01.4** | **Archivi d'Ufficio & Knowledge Base (Obsidian)** | `settore-ufficio/uff-suite-erp` | `sviluppo-software/ufficio-erp-grafica` | Allineato |
| **01.4** | **Metadati, Verifiche & Sicurezza (EXIF/PDF/SHA-256 + VM/Docker)** | `settore-investigazione/inv-forensics`, `settore-web-tech/tech-vm-docker`, `settore-investigazione/inv-normativa` | `sviluppo-software/forensics-gis-osint`, `sistemi-hardware-iot/vm-docker-hosting`, `sicurezza-cifratura` | Allineato |
| **01.4** | **Report & Cartografia (QGIS/OSM)** | `settore-investigazione/inv-report`, `inv-forensics` | `operativita-mobilita/reportistica-metodo`, `sviluppo-software/forensics-gis-osint` | Allineato |
| **01.5** | **Gestione & Logistica** | `settore-ufficio/uff-gestione` | `operativita-mobilita/gestione-operativa` | Allineato |
| **01.5** | **Docenza & Guide Operative (SOP)** | `settore-ufficio/uff-docenza` | `formazione-lingue/docenza-formazione` | Allineato |
| **01.5** | **Territorio, Flessibilità & Supporto Reti/IoT** | `settore-investigazione/inv-osservazione`, `settore-web-tech/tech-iot` | `operativita-mobilita/mobilita-disponibilita`, `sistemi-hardware-iot/iot-domotica-cam` | Allineato |

---

## 2. Sintesi Gap Rilevati (per future revisioni)

- **Presente in Lens 01 ma intenzionalmente non ancora in Lens 02 (gap sentinella per demo live di `dossier-sync-audit`):**
  1. **LLM Locali (`Ollama` / `Google Colab`)** — presente in `competenze` (`llm-locali-colab`), lasciato volutamente fuori da `settori`.
- **Presenti in Lens ma omessi intenzionalmente dalla sezione 01 della Home:**
  - *Cultura, Autori, Film, Serie TV, YouTube, Hobby* (profilo personale in Lens);
  - *Social Media operativo spinto* (ridimensionato in Home per non posizionarsi come social media manager);
  - *Certificazioni, Cambridge PET, Normativa T.U.L.P.S./D.M. 269/2010* (in sezione 03 Home / Lens).
