# Master Blueprint: Sito Web Personale — Tech, Automazione & Investigazione Digitale (`ferrantelli-dossier`)

> **Istruzioni per l'uso in VS Code / Antigravity:**
> Questo file `.md` è il **documento maestro** del progetto: definisce posizionamento, architettura della repository, struttura documentale, requisiti visivi/funzionali e metodologia di sviluppo assistito dall'IA.
> **Stato attuale:** `APPROVATO — PRONTO PER FASE 2 (IMPALCATURA & DOCUMENTAZIONE)` — Tutte le decisioni iniziali sono state confermate e registrate nella Sezione 8.

---

## 1. Obiettivo, Posizionamento e Doppia Finalità del Progetto

Realizzare un sito web personale minimale, veloce, verificabile e privacy-first, pensato con una **doppia finalità strategica**:

1. **Vetrina Professionale Ibrida (Competenze Informatiche Generali + Impronta Investigativa):**
   * Presentare una visione ampia e concreta delle proprie **competenze informatiche** (sviluppo web, programmazione Python, automazione, gestione progetti/app come Flutter, analisi dati e organizzazione digitale).
   * Mantenere come **tratto distintivo e filo conduttore** l'impronta **investigativa / OSINT / forense leggera** (analisi metadati, ricerca su fonti aperte, reportistica oggettiva, privacy-by-design e operatività sul territorio per incarichi elementari **C.I.I.E.**).
   * **Target duplice:** credibile ed efficace sia verso **aziende IT / studi / realtà che cercano profili tecnici versatili**, sia verso **agenzie investigative strutturate** (area di **Torino e cintura**).
2. **Repository Dimostrativa da Colloquio & Laboratorio di Apprendimento AI:**
   * L'intera cartella di progetto (`ferrantelli-dossier`) deve essere ordinata, leggibile e professionale al punto da poter essere **aperta e mostrata dal vivo durante un colloquio di lavoro** (in VS Code o su GitHub).
   * Deve dimostrare **come si progetta, documenta e governa un progetto reale usando l'Intelligenza Artificiale in modo metodico** (documentazione modulare, indice navigabile, template riutilizzabili, log delle decisioni, separazione netta del codice e routine/skill AI versionate nel repository).
   * Durante ogni fase di realizzazione, il processo servirà anche come **percorso guidato di apprendimento** su metodologie di sviluppo, architettura file e collaborazione strutturata con agenti AI.

* **Base Operativa:** Area Metropolitana di Torino (indicare chiaramente la vicinanza geografica e la disponibilità agli spostamenti, oltre alla collaborazione da remoto per attività IT/back-office).

---

## 2. Identità Visiva, UI/UX e Stack Tecnico

* **Concept Estetico ("Dossier Operativo / Tactical Minimal"):**
  * Niente effetti visivi superflui o animazioni pesanti. L'interfaccia deve ricordare una scheda tecnica o una dashboard analitica: pulita, ordinata, ad alta leggibilità e coerente con un approccio metodico.
* **Palette Colori (CSS Variables):**
  * `--bg-primary`: `#F8FAFC` (Bianco ghiaccio molto pulito) — con toggle Dark Mode `#0F172A` (Ardesia scuro).
  * `--bg-card`: `#FFFFFF` (o `#1E293B` in dark mode) con bordi sottili `#E2E8F0`.
  * `--text-primary`: `#0F172A` (Antracite scuro ad alto contrasto).
  * `--text-secondary`: `#475569` (Grigio ardesia per metadati e sottotitoli).
  * `--accent`: `#1D4ED8` (Blu cobalto istituzionale) — **Tema di default:** Chiaro (`#F8FAFC`) con toggle Dark Mode (`#0F172A`).
* **Tipografia (Privacy-First Self-Hosted):**
  * **Testi e paragrafi:** `Inter` (pesi 400, 500, 600).
  * **Codici, date, tag tecnici, numeri sezione:** `JetBrains Mono` (pesi 400, 600).
  * *Nota tecnica:* I font verranno scaricati e ospitati **localmente** in `assets/fonts/` (formato `.woff2`) invece di chiamare CDN esterne (Google Fonts), garantendo **0 richieste a terze parti** e coerenza totale con la promessa privacy-first.
* **Tecnologie Richieste (Zero Dipendenze Pesanti):**
  * **Core Sito:** `HTML5` semantico, `CSS3` moderno (Grid/Flexbox, responsive mobile-first), `JavaScript` (ES6+ Vanilla).
  * **Micro-App Client-Side:** JavaScript locale nel browser (elaborazione 100% lato client, zero invio dati a server esterni).
  * **Script & Progetti Collegati:** Cartelle dedicate e ben separate per script di automazione/utility in `Python` e riferimenti/demo per eventuali app in `Flutter / AppStudio`.

---

## 3. Architettura delle Sezioni e Contenuti Dettagliati

Il sito sarà sviluppato come **One-Page fluida** con barra di navigazione superiore fissa (sticky) e accesso rapido alle sezioni:

### `01` — Hero Section: Profilo Tecnico & Operativo
* **Intestazione:** **Christian Ferrantelli** + Badge stato: `DISPONIBILE — TORINO / REMOTO`.
* **Ruolo / Payoff:** *Sviluppo Web, Automazione & Analisi Dati | Tecnologie OSINT, Privacy-First & Supporto Investigativo.*
* **Bio sintetica (max 4 righe):** Unisco competenze informatiche trasversali (sviluppo web, Python, automazione, flussi AI-assisted) a un approccio analitico ispirato all'investigazione digitale: verifica delle fonti, analisi metadati, documentazione rigorosa e attenzione alla privacy. Disponibile per collaborazioni IT/back-office e, sul territorio di Torino, per supporto operativo e incarichi elementari (C.I.I.E.).
* **3 Pilastri Visivi (Card sintetiche o Badge):**
  1. `01 // SVILUPPO & AUTOMAZIONE` — Web (HTML/CSS/JS), script Python, workflow digitali e AI.
  2. `02 // OSINT, DATI & REPORT` — Analisi fonti aperte, metadati, documentazione tecnica e fascicoli.
  3. `03 // OPERATIVITÀ & METODO` — Problem solving sul campo (C.I.I.E.), rilievi digitali e gestione operativa.

### `02` — Competenze Tecniche, Digitali & Operative (Griglia a 4 Schede)
Strutturare in 4 card bilanciate (griglia 2x2 su desktop, 1 colonna su mobile) che coprano sia il lato IT generale sia la specializzazione investigativa:

* **Card A — Sviluppo Web, Tool Interni & Performance:**
  * Progettazione, aggiornamento e manutenzione di siti web in **HTML5, CSS3 e JavaScript (Vanilla ES6+)** con attenzione a performance, sicurezza, accessibilità e **SEO/GEO tecnico**.
  * Sviluppo di **tool interni** per automatizzare processi operativi e comprensione tecnica di metriche ed eventi web (es. tracciamenti, struttura dati, analytics).
  * Utilizzo strutturato di **VS Code**, controllo versione **Git/GitHub**, workflow assistiti da IA e prototipazione applicativa (es. **Flutter / AppStudio**).
* **Card B — Python, Automazione & Gestione Ufficio Digitale:**
  * Sviluppo di script **Python** per automazione operativa, organizzazione dati e utility da terminale.
  * Supporto all'organizzazione delle attività di ufficio e di indagine, archiviazione digitale ordinata, fogli di calcolo avanzati e standardizzazione documentale.
* **Card C — Reportistica Investigativa, Verifica Documentale & OSINT:**
  * Redazione di **report investigativi e tecnici** chiari, imparziali, cronologicamente strutturati e idonei all'uso aziendale o legale (valenza probatoria).
  * Ricerca strutturata su fonti aperte (**OSINT / SOCMINT**), verifiche documentali incrociate e analisi tecnica dei metadati (dati EXIF, hash di integrità SHA-256, timestamp).
* **Card D — Operatività sul Territorio (Field) & Affidabilità:**
  * Disponibilità per **incarichi investigativi elementari (C.I.I.E.)** e supporto operativo sul campo nell'area di Torino e provincia.
  * Documentazione foto/video attenta all'integrità dei dati (orari, coordinate, metadati) e gestione riservata delle informazioni.
  * Ottime capacità di guida, conoscenza del territorio torinese; automunito.

### `03` — Laboratorio, Progetti & Micro-App (Live Demo & Portfolio)
Sezione interattiva divisa tra **Micro-App dimostrative** (eseguibili subito nel browser) e **Fascicoli Progetto** (per valorizzare anche competenze informatiche più ampie):

1. **Tool 01 — Estrattore Metadati EXIF & Integrità File (JS Client-Side):**
   * *Descrizione:* Mini-app web per ispezionare immagini/file direttamente nel browser (data, ora, dispositivo, coordinate GPS se presenti, dimensioni, hash SHA-256) con **elaborazione 100% locale** e zero upload.
2. **Tool 02 — Generatore di Report Standardizzato Multi-Formato (JS Client-Side):**
   * *Descrizione:* Interfaccia rapida per compilare luogo, data/ora, cronologia oggettiva e note osservative scegliendo tra più formati (**Relazione Operativa/Cronologica di Servizio**, **Scheda Verifica Documentale/OSINT**, **Verbale Tecnico/IT**), generando una bozza formattata copiabile in Markdown o stampabile in PDF.
3. **Documento — Fac-simile di Rapporto Investigativo & Tecnico (Modale/PDF):**
   * *Descrizione:* Caso studio fittizio impaginato in modo professionale per mostrare ordine cronologico, rigore espositivo, sintesi e cura documentale (non limitato al solo OSINT).
4. **Fascicoli Progetti IT (Card Portfolio espandibili):**
   * Spazio dedicato a progetti informatici generali (script Python, prototipi Flutter/web, questo stesso repository come caso studio di architettura AI-assisted).

### `04` — Privacy-by-Design, Normativa & Aggiornamento Continuo
Sezione trasversale che unisce cultura della sicurezza/privacy in ambito IT e consapevolezza normativa del settore investigativo:

* **Privacy, Etica dei Dati & Normativa:**
  * **GDPR (Reg. UE 2016/679)** e approccio *Privacy-by-Design*: minimizzazione dei dati, elaborazione locale, trasparenza del codice.
  * **Quadro Investigativo Italiano:** studio di riferimento su **Art. 134 e seguenti del T.U.L.P.S.**, **Art. 139 T.U.L.P.S.** (segreto professionale e collaborazione con l'autorità di P.S.), **D.M. 269/2010 (art. 5, comma 1)**, codice deontologico per il trattamento dei dati e criteri di integrità/valenza probatoria della documentazione.
* **Log di Formazione (Timeline):**
  * *In corso:* Sviluppo software e automazione (JS, Python, workflow AI), approfondimento operativo OSINT e normativa privacy applicata.
  * *Obiettivi a breve termine:* Consolidamento portfolio tecnico, automazioni riutilizzabili e certificazioni di settore.

### `05` — Esperienze & Attitudini Trasferibili (Background Operativo)
Valorizzazione dell'esperienza lavorativa maturata a stretto contatto con il pubblico (ristorazione e gestione operativa), tradotta sia per contesti IT/aziendali che investigativi:

* **Box di Raccordo:** *"Anni di lavoro operativo a diretto contatto con il pubblico hanno affinato la mia capacità di osservazione silenziosa, l'ascolto attivo, la gestione della pressione e la lettura dei contesti umani: competenze preziose tanto nel problem solving quotidiano quanto nell'operatività sul campo."*
* **Punti Chiave dell'Esperienza:**
  * **Osservazione & Attenzione ai Dettagli:** Capacità di cogliere anomalie, incongruenze, abitudini e dinamiche in ambienti complessi.
  * **Mimetizzazione & Relazione:** Naturalezza nei contesti sociali, discrezione, comunicazione chiara con interlocutori diversi e adattabilità.
  * **Gestione Operativa & Problem Solving:** Coordinamento delle priorità, gestione fornitori/risorse, affidabilità fiduciaria e lucidità sotto stress.

### `06` — Contatti & Scheda Riepilogativa (Attenzione OPSEC)
* Pulsante **"Scarica Profilo Sintetico / CV (PDF)"** (dove saranno presenti i recapiti diretti completi).
* **Form "Contattami" senza email esposta in chiaro** (protezione antispam e OPSEC; integrabile nativamente con **Netlify Forms** oppure via serverless function su Vercel, con campo honeypot antispam).
* Nessun indirizzo email o numero di telefono stampato in chiaro nel codice HTML pubblico.
* **Footer Tecnico:** *"Sito progettato e sviluppato in HTML5, CSS3 e JavaScript tramite VS Code — Zero cookie di profilazione, font locali, elaborazione client-side privacy-first."*

---

## 4. Funzionalità Speciale (Firma Tecnica in JavaScript)

Includere nell'header o nel footer un pulsante interattivo chiamato **`[ Ispeziona Sorgente & Privacy ]`**:
* Al click, apre un pannello/modale in stile terminale (`JetBrains Mono`) che mostra in tempo reale:
  * **Stack:** `HTML5 + CSS3 + Vanilla JS (Zero Framework esterni)`
  * **Tracking / Cookie / Terze Parti:** `0 Tracker — 0 Cookie — 0 Chiamate CDN esterne (Font self-hosted)`
  * **SEO & AI Search (GEO):** `HTML semantico + JSON-LD Schema.org + robots.txt + sitemap.xml + llms.txt`
  * **Architettura & AI Workflow:** Breve nota sulla struttura documentale del repository.
  * **Codice Sorgente:** Link diretto al repository GitHub per ispezionare codice, documentazione e skill di progetto.

### Ottimizzazione SEO & AI Search (GEO)
Il sito sarà progettato fin dall'inizio per essere facilmente indicizzabile sia dai **motori di ricerca tradizionali (SEO)** sia dai **motori e assistenti basati su Intelligenza Artificiale (GEO / AI Search Optimization)**. Tutte le scelte, i controlli e le specifiche saranno raccolti e valorizzati in un file dedicato (`docs/05-seo-geo-ottimizzazione.md`), includendo:
* Gerarchia HTML5 semantica pulita (`header`, `main`, `section`, `article`, heading ordinati `h1`–`h3`).
* Meta tag completi (`title`, `description`, `canonical`, Open Graph e Twitter/X Card).
* **Dati Strutturati JSON-LD (`Schema.org`)** (`Person`, `ProfilePage`, competenze, area geografica e collegamenti profili) per rendere le entità leggibili in modo inequivocabile da Google e dagli LLM.
* File tecnici in root: `robots.txt`, `sitemap.xml` e **`llms.txt`** (sintesi strutturata in Markdown pensata appositamente per crawler e agenti AI).
* Performance elevate (Core Web Vitals, font locali ottimizzati, zero script pesanti).

---

## 5. Architettura della Cartella di Progetto ("Ufficio Digitale" da Colloquio)

La repository deve essere organizzata come un **ufficio tecnico ben archiviato**: chiunque la apra in VS Code o su GitHub deve capire in 30 secondi dove si trova la documentazione, quali decisioni sono state prese, quali routine AI supportano il lavoro e dove risiedono sito, micro-app e script.

### Alberatura Proposta del Progetto
```text
ferrantelli-dossier/
├── README.md                          # Biglietto da visita del repo: panoramica, stack, avvio rapido e link all'indice docs
├── Master Blueprint - ... .md         # Documento maestro iniziale (o archiviato/linkato in docs/00-blueprint.md)
│
├── docs/                              # ARCHIVIO DOCUMENTAZIONE ("Ufficio Operativo")
│   ├── INDEX.md                       # Indice maestro di tutti i file .md con descrizione e stato
│   ├── 01-posizionamento-contenuti.md # Copy, target, bio, competenze e strategia comunicativa
│   ├── 02-architettura-tecnica.md     # Struttura codice, scelte tecniche, performance e deploy
│   ├── 03-design-system.md            # Palette, tipografia, componenti UI, dark/light mode, accessibilità
│   ├── 04-privacy-opsec-normativa.md  # Regole privacy-first, OPSEC contatti, GDPR, T.U.L.P.S.
│   ├── 05-seo-geo-ottimizzazione.md   # Strategia SEO tecnica e AI Search (GEO): Schema.org, llms.txt, performance
│   ├── 06-ai-workflow-guida.md        # Guida metodologica: come usiamo l'IA, i prompt e le skill nel progetto
│   ├── adr/                           # Architecture Decision Records (diario delle scelte tecniche)
│   │   ├── ADR-001-vanilla-stack.md   # Perché HTML/CSS/JS senza framework pesanti
│   │   ├── ADR-002-font-self-hosted.md# Perché ospitare i font in locale (0 terze parti)
│   │   └── ADR-003-seo-geo-llms-txt.md# Perché affiancare JSON-LD e llms.txt al sito statico
│   └── templates/                     # Modelli riutilizzabili stile ufficio
│       ├── template-pagina-web.md     # Scheda specifica per progettare una nuova pagina/sezione
│       ├── template-micro-app.md      # Scheda specifica per progettare una nuova micro-app
│       ├── template-progetto-case.md  # Scheda "Fascicolo Progetto" per il portfolio
│       └── template-report-investigativo.md # Struttura standard del report operativo/documentale/OSINT
│
├── .agents/                           # ROUTINE & SKILL AI DI PROGETTO (visibili e versionate)
│   └── skills/                        # Skill locali specifiche di questo repository
│       ├── dossier-new-section/       # Routine per aggiungere una sezione rispettando design system e docs
│       │   └── SKILL.md
│       ├── dossier-privacy-seo-audit/ # Routine di verifica: 0 tracker, OPSEC, SEO tecnico, JSON-LD e llms.txt
│       │   └── SKILL.md
│       └── dossier-update-docs/       # Routine per tenere sincronizzati INDEX.md, ADR e documentazione
│           └── SKILL.md
│
├── index.html                         # Entry point One-Page (in root per deploy statico immediato su Vercel/Netlify)
├── robots.txt                         # Direttive crawler motori di ricerca
├── sitemap.xml                        # Mappa URL indicizzabili
├── llms.txt                           # Scheda sintetica strutturata per motori e agenti AI (GEO)
├── css/
│   ├── tokens.css                     # Variabili colore, tipografia, spaziature (Design System)
│   └── style.css                      # Layout responsive, componenti, dark/light mode, stampa
├── js/
│   ├── main.js                        # Navigazione, modale "Ispeziona Sorgente", toggle tema
│   └── components/                    # Moduli JS puliti e separati (es. modal.js, theme.js)
│
├── apps/                              # MICRO-APP CLIENT-SIDE (HTML/JS autonome, ben separate dal core)
│   ├── exif-inspector/                # Tool 01: Estrattore metadati & hash SHA-256 locale
│   │   ├── index.html
│   │   └── exif-inspector.js
│   └── report-builder/                # Tool 02: Generatore di report standardizzato
│       ├── index.html
│       └── report-builder.js
│
├── scripts/                           # AUTOMAZIONI & UTILITY ESTERNE AL SITO
│   └── python/                        # Script Python separati (es. utility verifica metadati, check link, export)
│       ├── README.md                  # Come eseguire gli script Python e requisiti
│       └── requirements.txt
│
└── assets/                            # RISORSE STATICHE
    ├── fonts/                         # Inter e JetBrains Mono self-hosted (.woff2)
    ├── docs/                          # PDF scaricabili (cv-profilo.pdf, facsimile-report.pdf)
    └── img/                           # Eventuali icone SVG / favicon / immagini ottimizzate
```

### Perché questa struttura funziona bene in un colloquio
* **Separazione delle responsabilità:** documentazione (`docs/`), intelligenza/routine AI (`.agents/skills/`), interfaccia web (`index.html`, `css/`, `js/`), micro-app (`apps/`), script Python (`scripts/python/`) e asset statici (`assets/`) non si mescolano mai.
* **Trasparenza decisionale (`docs/adr/`):** un selezionatore può leggere *perché* hai fatto certe scelte tecniche, non solo vedere il risultato finale.
* **Uso maturo dell'IA (`.agents/skills/` + `docs/05-ai-workflow-guida.md`):** dimostra che non usi l'IA "a tentoni", ma con istruzioni ripetibili, controlli di qualità e documentazione aggiornata.

---

## 6. Metodologia di Sviluppo & Percorso Didattico AI-Assisted

Durante la costruzione del progetto procederemo per **fasi ordinate**, spiegando prima di ogni passaggio il *perché* metodologico e gli strumenti usati:

1. **Fase 1 — Consolidamento Requisiti & Decisioni (dove siamo ora):**
   * Definire target, contenuti reali, palette, livello di esposizione contatti e scope della prima versione (MVP).
2. **Fase 2 — Impalcatura Repository, Indice Docs & Template:**
   * Creare la struttura cartelle, il `README.md`, `docs/INDEX.md`, i primi documenti modulari, gli ADR e i template di ufficio.
   * *Cosa impariamo:* architettura documentale, *Docs-as-Code*, uso degli ADR.
3. **Fase 3 — Creazione delle Skill AI di Progetto (`.agents/skills/`):**
   * Scrivere 2–3 skill locali semplici ma reali (es. audit privacy/OPSEC, aggiornamento documentazione, creazione componenti).
   * *Cosa impariamo:* come progettare routine riutilizzabili per agenti AI dentro un repository Git.
4. **Fase 4 — Core del Sito Web (Design System + One-Page):**
   * Implementare `tokens.css`, `style.css`, `index.html`, font locali, toggle tema e pannello `[ Ispeziona Sorgente & Privacy ]`.
   * *Cosa impariamo:* separazione token/stili, HTML semantico, accessibilità e verifica privacy lato rete.
5. **Fase 5 — Micro-App Client-Side (`apps/`) e Script Python (`scripts/python/`):**
   * Costruire l'estrattore metadati + hash, il generatore di report e almeno uno script Python di supporto ben documentato.
   * *Cosa impariamo:* elaborazione locale lato browser, struttura modulare, documentazione di utility CLI.
6. **Fase 6 — Revisione Qualità, Git Workflow & Deploy Gratuito:**
   * Eseguire le checklist (privacy, responsive, link, accessibilità), organizzare i commit Git e pubblicare su Vercel o Netlify.

---

## 7. Workflow di Deploy Gratuito

1. **Sviluppo Locale:** Aprire la cartella `ferrantelli-dossier` in **VS Code** con **Live Server** (o server statico locale) per testare su desktop e mobile.
2. **Repository GitHub:** Inizializzare Git da VS Code con commit parlanti (es. stile *Conventional Commits*: `docs:`, `feat:`, `chore:`) e caricare su GitHub.
3. **Hosting Gratuito (Deploy Automatico):**
   * Collegare il repository GitHub a **Vercel** (`vercel.com`) o **Netlify** (`netlify.com`).
   * Pubblicazione gratuita su URL HTTPS con aggiornamento automatico ad ogni `git push`.
   * Eventuali app esterne (`Flutter Web` o `Python / Streamlit`) possono essere ospitate separatamente e collegate nella **Sezione 03 (Laboratorio)**.

---

## 8. Decisioni Confermate (Fase 1 Completata)

- [x] **Titolo e identità del brand personale:** `Christian Ferrantelli`.
- [x] **Colore accento e tema di default:** Tema di partenza **Chiaro** (`#F8FAFC`) con toggle Dark Mode, colore accento **Blu cobalto** (`#1D4ED8`).
- [x] **Progetti IT reali da inserire:** Da definire in una fase successiva; inizialmente predisponiamo la struttura e il template (`docs/templates/template-progetto-case.md`) con questo stesso repository (`ferrantelli-dossier`) come primo caso studio reale.
- [x] **Contatti e livello OPSEC:** Nessun recapito diretto esposto in chiaro sull'HTML pubblico (recapiti riservati al CV PDF); sul sito è previsto un **form "Contattami"** senza email pubblica per evitare spam (compatibile con la piattaforma di deploy scelta, es. Netlify Forms / Vercel).
- [x] **Estrattore EXIF & SHA-256 (`apps/exif-inspector`):** Partenza con **parser leggero scritto da noi in JS puro** (metadati file + lettura EXIF JPEG + calcolo hash **SHA-256** nativo lato browser via Web Crypto API), valutando solo in seguito eventuali micro-librerie locali.
- [x] **Posizione di questo Master Blueprint:** Resta nella **cartella root** del progetto; tutta la documentazione modulare, gli ADR e i template vivono in `docs/` con indice in `docs/INDEX.md`.
