# 02 — Architettura Tecnica

> **Ruolo del documento:** Definisce come è organizzato il codice, perché le parti sono separate e come avviene il deploy.  
> **Torna a:** [`docs/INDEX.md`](INDEX.md)

---

## 1. Principi Architetturali

1. **Zero Dipendenze Pesanti (Vanilla First):** il sito principale e le prime micro-app sono scritti in `HTML5`, `CSS3` e `JavaScript ES6+` puro, senza bundler o framework esterni (vedi [`ADR-001`](adr/ADR-001-vanilla-stack.md)).
2. **Separazione Netta delle Responsabilità:**
   * **Core del sito (`index.html`, `css/`, `js/`):** presentazione, navigazione, tema, modale di ispezione e form contatti.
   * **Micro-App (`apps/`):** strumenti autonomi eseguibili nel browser al 100% lato client. Ogni app vive nella propria sottocartella con il proprio `index.html` e script dedicato.
   * **Script Python (`scripts/python/`):** automazioni e utility da terminale completamente disaccoppiate dal frontend web.
   * **Asset Statici (`assets/`):** font self-hosted, PDF scaricabili e immagini ottimizzate.
   * **Documentazione (`docs/`) e Routine AI (`.agents/skills/`):** governano il progetto senza sporcare il codice di produzione.
3. **Elaborazione Client-Side:** nessuna immagine o bozza di report inserita nelle micro-app viene inviata a server esterni.

---

## 2. Struttura del Codice Frontend

```text
├── index.html                  # Struttura semantica One-Page + JSON-LD Schema.org
├── robots.txt                  # Regole crawler motori di ricerca
├── sitemap.xml                 # Mappa URL
├── llms.txt                    # Sintesi strutturata per crawler e agenti AI
├── css/
│   ├── tokens.css              # Variabili CSS (colori, font, spaziature, raggi, ombre)
│   └── style.css               # Layout, griglie, componenti, stati focus, @media print
└── js/
    ├── main.js                 # Inizializzazione moduli e navigazione
    └── components/
        ├── theme.js            # Gestione Light/Dark mode (default: Light, persistenza localStorage)
        └── inspect-modal.js    # Pannello terminale "[ Ispeziona Sorgente & Privacy ]"
```

---

## 3. Micro-App Client-Side (`apps/`)

### `apps/exif-inspector/` — Ispettore Metadati EXIF & Integrità SHA-256
* **Scopo:** trascinare o selezionare un file/immagine e ispezionarlo interamente nel browser.
* **Funzionalità MVP (parser leggero in JS puro):**
  * Metadati base di qualsiasi file (nome, tipo MIME, dimensione, ultima modifica).
  * Calcolo impronta crittografica **SHA-256** tramite `window.crypto.subtle.digest('SHA-256', buffer)` (API nativa del browser, zero librerie).
  * Lettura selettiva dei tag **EXIF JPEG** principali (fotocamera/modello, data/ora scatto, orientamento, coordinate GPS se presenti).
  * Avviso privacy chiaro se l'immagine contiene dati GPS o identificativi del dispositivo.
* **Evoluzione futura:** valutazione di una micro-libreria locale self-hosted (es. `exifr`) solo se servirà supporto nativo a formati complessi come HEIC/WebP.

### `apps/report-builder/` — Generatore di Report Standardizzato Multi-Formato
* **Scopo:** creare rapidamente bozze di relazioni ordinate e coerenti.
* **Modalità supportate:**
  1. *Relazione Operativa / Cronologica di Servizio* (data, fasce orarie, luogo, osservazioni oggettive, allegati).
  2. *Scheda Verifica Documentale / OSINT* (fonti verificate, data acquisizione, riscontri, note di attendibilità).
  3. *Verbale Tecnico / IT* (sistema, anomalia/attività, passaggi eseguiti, esito).
* **Output:** anteprima pulita, copia immediata in formato **Markdown** e stampa/salvataggio in **PDF** tramite foglio di stile `@media print`.

---

## 4. Piattaforma di Pubblicazione & Deploy

* **Target primario consigliato:** **Netlify** (piano gratuito).
  * Deploy automatico ad ogni `git push` su branch `main`.
  * HTTPS gratuito automatico e CDN globale.
  * **Netlify Forms** integrato per il form "Contattami" senza esporre l'email nel codice HTML e senza backend custom (vedi [`ADR-004`](adr/ADR-004-contatti-opsec-netlify-forms.md)).
* **Alternativa compatibile:** **Vercel** (richiede una micro-funzione `/api/contact` per il form se non si usa Netlify).
