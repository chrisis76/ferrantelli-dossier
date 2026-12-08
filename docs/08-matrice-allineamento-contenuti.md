# 08 — Matrice Granulare di Allineamento Contenuti (Home ↔ Lens 01 ↔ Lens 02)

Documento di controllo (*Docs-as-Code*) che mappa **ogni singolo punto** (18 voci totali) delle 6 card della Home (`index.html` → `#interventi`) rispetto alle due viste di **Dossier Lens** (`apps/lens/lens-data.js`):
- **Lens 01 (`competenze`):** `01 // Aree Profilo` (mappa analitica stile CV interattivo);
- **Lens 02 (`settori`):** `02 // Per Settore` (raggruppamento per campo d'uso).

> **Nota impalcatura tag:** i tag visivi `.ps-tags` dentro ogni `<li>` di `index.html` sono una guida temporanea di revisione; quando verranno rimossi dalla UI pubblica, gli attributi `data-lens-ref` su ogni `<li>` resteranno leggibili dalla skill [`.agents/skills/dossier-sync-audit/SKILL.md`](../.agents/skills/dossier-sync-audit/SKILL.md).

---

## 1. Mappa Granulare (18 Punti della Home → Lens 02 & Lens 01)

| Card | Punto Home (`<li>`) | Lens 02 — Per Settore (`data-lens-ref`) | Lens 01 — Aree Profilo | Stato / Note |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Creazione Siti & CMS** | `settore-web-tech/tech-siti-seo` | `sviluppo-software/web-cms-db` | Allineato |
| **01** | **SEO & Ricerca AI (GEO)** | `settore-web-tech/tech-siti-seo`, `settore-marketing/mkt-ads-analytics` | `sviluppo-software/web-cms-db`, `social-marketing/sm-ads-analytics` | Allineato |
| **01** | **Grafica, Social & Dati** | `settore-marketing/mkt-social`, `mkt-ads-analytics`, `mkt-grafica` | `social-marketing/sm-social-network`, `sm-ads-analytics`, `sm-grafica` | Allineato *(Figma/Illustrator dettagliati in Lens)* |
| **02** | **Automazione & Script Python** | `settore-web-tech/tech-app-ai` | `sviluppo-software/app-webapp`, `ai-agenti/agenti-dev-mcp` | Allineato |
| **02** | **Micro-App & Prototipi** | `settore-web-tech/tech-app-ai` | `sviluppo-software/app-webapp` | Allineato *(Nautikos in Lens e Laboratorio)* |
| **02** | **Workflow AI & Connettori (MCP)** | `settore-web-tech/tech-app-ai`, `settore-ufficio/uff-suite-erp` | `ai-agenti/agenti-dev-mcp`, `piattaforme-media-ai` | Allineato *(inclusi esempi email, calendario, Outlook)* |
| **03** | **Analisi prima dello strumento** | `settore-ufficio/uff-suite-erp`, `uff-gestione` | `sviluppo-software/ufficio-erp-grafica`, `operativita-mobilita/gestione-operativa` | Allineato |
| **03** | **Approccio modulare & scalabile (Odoo / WooCommerce)** | `settore-ufficio/uff-suite-erp`, `settore-web-tech/tech-siti-seo` | `sviluppo-software/ufficio-erp-grafica`, `web-cms-db` | Allineato |
| **03** | **Operatività & Supporto d'Ufficio** | `settore-ufficio/uff-suite-erp`, `uff-gestione` | `sviluppo-software/ufficio-erp-grafica`, `operativita-mobilita/gestione-operativa` | Allineato |
| **04** | **Archivi d'Ufficio & Second Brain (Obsidian + IA/Dashboard)** | `settore-ufficio/uff-suite-erp`, `settore-web-tech/tech-app-ai` | `sviluppo-software/ufficio-erp-grafica`, `ai-agenti/agenti-dev-mcp` | Allineato |
| **04** | **Metadati, Duplicati & Verifiche (EXIF/PDF/SHA-256/OSINT)** | `settore-investigazione/inv-forensics`, `inv-report` | `sviluppo-software/forensics-gis-osint`, `operativita-mobilita/reportistica-metodo` | Allineato |
| **04** | **Report & Cartografia (QGIS/OSM)** | `settore-investigazione/inv-report`, `inv-forensics` | `operativita-mobilita/reportistica-metodo`, `sviluppo-software/forensics-gis-osint` | Allineato |
| **05** | **Hosting & Cloud** | `settore-web-tech/tech-vm-docker` | `sistemi-hardware-iot/vm-docker-hosting` | Allineato |
| **05** | **Ambienti Isolati & Sicurezza** | `settore-web-tech/tech-vm-docker`, `settore-investigazione/inv-normativa` | `sistemi-hardware-iot/vm-docker-hosting`, `sicurezza-cifratura` | Allineato |
| **05** | **Reti & Dispositivi Smart (IoT)** | `settore-web-tech/tech-iot` | `sistemi-hardware-iot/iot-domotica-cam`, `reti-hw-supporto` | Allineato |
| **06** | **Gestione & Logistica** | `settore-ufficio/uff-gestione` | `operativita-mobilita/gestione-operativa` | Allineato |
| **06** | **Docenza & Guide Operative** | `settore-ufficio/uff-docenza` | `formazione-lingue/docenza-formazione` | Allineato |
| **06** | **Mobilità & Flessibilità** | `settore-investigazione/inv-osservazione` | `operativita-mobilita/mobilita-disponibilita`, `osservazione-servizio` | Allineato |

---

## 2. Sintesi Gap Rilevati (per future revisioni)

- **Presente in Lens 01 ma intenzionalmente non ancora in Lens 02 (test live per `dossier-sync-audit`):**
  1. **LLM Locali (`Ollama` / `Google Colab`)** — presente in `competenze` (`llm-locali-colab`), lasciato volutamente fuori da `settori` per dimostrazioni live della skill.
- **Presenti in Lens ma omessi intenzionalmente dalla sezione 02 della Home:**
  - *Cultura, Autori, Film, Serie TV, YouTube, Hobby* (profilo personale in Lens);
  - *Certificazioni LinkedIn/Alison, Cambridge PET, Normativa T.U.L.P.S./D.M. 269/2010* (già presenti nelle sezioni 04 e 05 della Home e in Lens);
  - *Dettagli tecnici secondari* (`Ollama`, `Colab`, `n8n`, `Autopsy`, `Sherlock/Maigret`, distro forensi, `SQL`, `Figma/Illustrator` separati).
