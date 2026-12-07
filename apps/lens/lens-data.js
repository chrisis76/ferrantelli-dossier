/**
 * lens-data.js — Dataset strutturato per "Dossier Lens" (Esplorazione Interattiva del Profilo).
 * Separato dal codice grafico SVG: per aggiungere film, libri, competenze o progetti
 * basta modificare questo file senza toccare la logica di rendering.
 */

export const LENS_PERSPECTIVES = {
  competenze: {
    id: "competenze",
    label: "01 // Per Aree del Profilo",
    intro:
      "Esplora il profilo a 360°: clicca su una fetta (o sul pulsante corrispondente) per ricomporre l'intero anello nei suoi argomenti specifici.",
    areas: [
      {
        id: "tech-web-ai",
        title: "Tech, Web & AI",
        shortLabel: "Tech & AI",
        color: "#1D4ED8",
        summary:
          "Oltre vent'anni di sviluppo web, gestione sistemi/CMS, automazione Python e integrazione strutturata dell'Intelligenza Artificiale.",
        children: [
          {
            id: "web-frontend",
            title: "Sviluppo Web & Tool Interni",
            shortLabel: "Web & JS",
            color: "#1D4ED8",
            tags: ["HTML5", "CSS3", "JavaScript ES6+", "PHP", "SEO / GEO"],
            description:
              "Progettazione e manutenzione di siti leggeri, accessibili e orientati alle performance (Core Web Vitals), con focus su SEO tecnico, AI Search (llms.txt, JSON-LD) e micro-app client-side.",
            highlights: [
              "Architettura Vanilla JS modulare senza framework pesanti (come questo stesso Dossier).",
              "Esperienza ventennale su siti e portali aziendali (HTML, CSS, JS, PHP).",
              "Testing funzionale e QA maturati fin da Emondo.com PLC (Torino).",
            ],
          },
          {
            id: "python-ai",
            title: "Python, Automazione & AI Workflow",
            shortLabel: "Python & AI",
            color: "#2563EB",
            tags: ["Python 3", "JSON / CSV", "OCR", "Ollama (LLM Locali)", "AI Skills"],
            description:
              "Automazione operativa tramite script Python e utilizzo metodico dell'Intelligenza Artificiale (sia cloud sia modelli locali offline via Ollama per documenti riservati).",
            highlights: [
              "Script CLI Python senza dipendenze (es. audit_site.py per privacy, SEO e manifest SHA-256).",
              "Normalizzazione dataset JSON/CSV e pipeline OCR nel progetto Nautikos.",
              "Ingegnerizzazione di skill AI riutilizzabili (.agents/skills/) e documentazione Docs-as-Code.",
            ],
          },
          {
            id: "cms-hosting-grafica",
            title: "CMS, Database, Hosting & Grafica",
            shortLabel: "CMS & Sistemi",
            color: "#3B82F6",
            tags: ["WordPress", "MySQL / SQLite", "cPanel", "DNS / SSL", "Photoshop"],
            description:
              "Gestione completa di ambienti web in produzione: database relazionali, pannelli hosting, sicurezza SSL/backup, piattaforme CMS e ritocco/impaginazione grafica.",
            highlights: [
              "Amministrazione completa hosting cPanel, DNS, certificati SSL e piani di backup.",
              "Gestione database MySQL/MariaDB, SQLite e manutenzione piattaforme WordPress.",
              "Utilizzo pratico di strumenti grafici (Photoshop) e ottimizzazione media per il web.",
            ],
          },
          {
            id: "nautikos-flutter",
            title: "Progetto Nautikos / Nautilex",
            shortLabel: "Nautikos",
            color: "#1E40AF",
            tags: ["Cartografia Nautica", "Dart / Flutter", "Web", "Python"],
            description:
              "Applicativo indipendente dedicato alla cartografia nautica e al calcolo/risoluzione di esercizi geografici, sviluppato dal 2020 integrando interfacce interattive, Python e AI.",
            highlights: [
              "Sviluppo interfacce interattive per cartografia e coordinate geografiche.",
              "Automazione e verifica coerenza dei dataset strutturati in JSON.",
              "Ponte concreto tra passione personale (nautica) e ingegneria software.",
            ],
          },
        ],
      },
      {
        id: "analisi-forensics",
        title: "Investigazione Tech, Dati & Report",
        shortLabel: "Forensics & Dati",
        color: "#0F766E",
        summary:
          "Applicazione pratica dell'informatica alla verifica documentale, all'analisi metadati, alla cartografia e alla redazione di report chiari e oggettivi.",
        children: [
          {
            id: "reportistica",
            title: "Reportistica & Gestione Fascicoli",
            shortLabel: "Reportistica",
            color: "#0F766E",
            tags: ["Cronologia Oggettiva", "Markdown", "PDF", "Pacchetti ZIP", "SOP"],
            description:
              "Redazione di relazioni operative, verifiche documentali e verbali tecnici con separazione netta tra fatti osservati, allegati fotografici e considerazioni finali.",
            highlights: [
              "Micro-app dimostrativa Report Builder con multi-foto, webcam, sidecar .txt ed export ZIP.",
              "Standardizzazione documentale tramite template riutilizzabili e indici navigabili.",
              "Cura dell'integrità documentale per uso aziendale o studi legali.",
            ],
            cta: { label: "Apri Report Builder →", href: "../report-builder/index.html" },
          },
          {
            id: "metadati-ela",
            title: "Metadati EXIF, SHA-256 & ELA",
            shortLabel: "EXIF & ELA",
            color: "#0D9488",
            tags: ["ExifTool", "MAT2", "SHA-256", "ELA Canvas", "Chain of Custody"],
            description:
              "Estrazione e verifica metadati su immagini e documenti, calcolo impronte crittografiche di integrità e indicatori preliminari di alterazione digitale (Error Level Analysis).",
            highlights: [
              "Micro-app locale EXIF & ELA Inspector con confronto affiancato Foto A vs Foto B.",
              "Conservazione integrità del file originale mediante file sidecar .txt.",
              "Esperienza con strumenti open source: ExifTool, MAT2, VeraCrypt, KeePassXC.",
            ],
            cta: { label: "Apri EXIF & ELA Inspector →", href: "../exif-inspector/index.html#confronto" },
          },
          {
            id: "cartografia-osint",
            title: "Cartografia GIS & Ricerca OSINT",
            shortLabel: "GIS & OSINT",
            color: "#14B8A6",
            tags: ["QGIS", "OpenStreetMap", "Overpass Turbo", "Google Dorks", "Maltego CE"],
            description:
              "Analisi territoriale tramite strumenti GIS open source, lettura coordinate GPS/UTM e ricerche strutturate su fonti aperte e registri pubblici.",
            highlights: [
              "Utilizzo di QGIS, OpenStreetMap, Overpass Turbo e Google Earth Pro.",
              "Tracciamento automatico punti GPS e calcolo distanze Haversine nel Report Builder.",
              "Ricerche su fonti aperte (OSINT/SOCMINT) nel rispetto rigoroso della liceità.",
            ],
          },
          {
            id: "normativa-privacy",
            title: "Privacy-by-Design & Normativa",
            shortLabel: "Privacy & Leggi",
            color: "#115E59",
            tags: ["GDPR", "T.U.L.P.S. Art. 134", "Art. 139", "D.M. 269/2010", "OPSEC"],
            description:
              "Approccio Privacy-by-Design applicato sia al codice web (0 tracker, 0 CDN esterne, OPSEC contatti) sia allo studio del quadro normativo investigativo italiano.",
            highlights: [
              "Studio di Art. 134 e Art. 139 T.U.L.P.S., D.M. 269/2010 (art. 5, c.1) e GDPR.",
              "Protezione archivi cifrati (VeraCrypt, 7-Zip AES-256) e gestione credenziali (KeePassXC).",
              "Politica OPSEC verificabile sul sito tramite audit automatico Python.",
            ],
          },
        ],
      },
      {
        id: "operativita-persone",
        title: "Operatività, Persone & Sicurezza",
        shortLabel: "Operatività",
        color: "#334155",
        summary:
          "Vent'anni di gestione operativa sul campo, osservazione silenziosa dei contesti umani, didattica istituzionale e disciplina della sicurezza.",
        children: [
          {
            id: "osservazione-campo",
            title: "Osservazione, Lettura Contesti & Campo",
            shortLabel: "Osservazione",
            color: "#334155",
            tags: ["C.I.I.E.", "Ascolto Attivo", "Mimetizzazione", "Torino", "Automunito"],
            description:
              "Oltre vent'anni a diretto contatto con flussi elevati di pubblico hanno affinato attenzione ai dettagli, lettura del linguaggio non verbale, discrezione e naturalezza negli ambienti sociali.",
            highlights: [
              "Disponibilità per incarichi investigativi elementari (C.I.I.E.) su Torino e provincia.",
              "Capacità di memorizzare dettagli, abitudini, orari e cogliere anomalie.",
              "Ottima conoscenza della viabilità torinese; patente B, automunito.",
            ],
          },
          {
            id: "vigilanza-esercito",
            title: "Vigilanza & Protocolli di Sicurezza",
            shortLabel: "Sicurezza",
            color: "#475569",
            tags: ["Esercito Italiano", "34° AVES Toro", "Controllo Accessi", "Emergenze"],
            description:
              "Esperienza nei servizi di vigilanza presso l'Esercito Italiano (34° Gruppo Squadroni AVES 'Toro', Venaria Reale): disciplina operativa, controllo accessi e rispetto rigoroso dei protocolli.",
            highlights: [
              "Presidio di sicurezza operativa e gestione ordinata delle emergenze.",
              "Riservatezza, affidabilità fiduciaria e puntualità.",
            ],
          },
          {
            id: "gestione-organizzazione",
            title: "Direzione Operativa & Gestione Ufficio",
            shortLabel: "Gestione",
            color: "#64748B",
            tags: ["Strutture 600 mq", "Fornitori", "Compliance", "Pro Loco"],
            description:
              "Coordinamento quotidiano di strutture complesse fino a 600 mq, gestione fornitori, tracciabilità documentale, pratiche amministrative/comunali (Segretario Pro Loco) e problem solving sotto stress.",
            highlights: [
              "Abitudine a governare priorità multiple mantenendo lucidità e ordine.",
              "Tracciabilità documentale e gestione pratiche con enti istituzionali.",
            ],
          },
          {
            id: "didattica-comunicazione",
            title: "Didattica ICT & Chiarezza Espositiva",
            shortLabel: "Docenza ICT",
            color: "#1E293B",
            tags: ["Trust Torino", "Regione Piemonte", "ITC ILO ONU", "Manuali SOP"],
            description:
              "Formatore tecnico-informatico e coordinatore corsi per enti istituzionali (Regione Piemonte, ITC ILO ONU): capacità di spiegare concetti tecnici complessi con sintesi e chiarezza.",
            highlights: [
              "Progettazione e docenza di moduli su web, informatica e applicativi.",
              "Stesura di guide operative (SOP) e documentazione chiara per team non tecnici.",
            ],
          },
        ],
      },
      {
        id: "cultura-interessi",
        title: "Lingue, Cultura & Passioni",
        shortLabel: "Cultura & Hobby",
        color: "#4F46E5",
        summary:
          "Il lato umano e culturale dietro il profilo tecnico: certificazione linguistica, letteratura classica e gialla, cinema, divulgazione e hobby pratici.",
        children: [
          {
            id: "lingue-formazione",
            title: "Lingue & Titoli di Studio",
            shortLabel: "Lingue & Titoli",
            color: "#4F46E5",
            tags: ["Cambridge PET (Merit)", "Inglese B1+", "Maturità Scientifica", "TSM CSEA"],
            description:
              "Formazione scientifica e multimediale affiancata da certificazione internazionale di inglese per la lettura fluida di documentazione tecnica IT e OSINT.",
            highlights: [
              "Inglese: University of Cambridge PET — Level 2, Pass with Merit (B1+ consolidato).",
              "Qualifica Tecnico dei Sistemi Multimediali (TSM) — CSEA Torino.",
              "Diploma di Maturità Scientifica — Liceo Statale 'Augusto Monti'.",
            ],
          },
          {
            id: "autori-libri",
            title: "Autori & Libri Preferiti",
            shortLabel: "Libri & Autori",
            color: "#6366F1",
            tags: ["Platone", "Arthur Conan Doyle", "Agatha Christie", "Filosofia & Giallo"],
            description:
              "Un filo conduttore evidente tra metodo critico filosofico e deduzione investigativa classica.",
            highlights: [
              "Platone: Apologia di Socrate, Critone, Fedone e il Convito.",
              "Arthur Conan Doyle: il metodo deduttivo e l'osservazione analitica.",
              "Agatha Christie: logica, psicologia dei personaggi e attenzione ai dettagli.",
            ],
          },
          {
            id: "film-preferiti",
            title: "Film Preferiti",
            shortLabel: "Cinema",
            color: "#4338CA",
            tags: ["Frankenstein Junior", "Matrix", "007", "Dracula di Bram Stoker"],
            description:
              "Tra ironia intelligente, visioni tecnologiche, spionaggio classico e grande cinema gotico d'atmosfera.",
            highlights: [
              "Frankenstein Junior — ironia brillante e tempi comici perfetti.",
              "Matrix — tecnologia, realtà simulata e sguardo critico sui sistemi.",
              "007 — eleganza operativa, gadget e investigazione internazionale.",
              "Dracula di Bram Stoker — cura visiva, narrazione epistolare e atmosfera.",
            ],
          },
          {
            id: "youtuber-canali",
            title: "YouTuber & Divulgazione",
            shortLabel: "YouTube",
            color: "#3730A3",
            tags: ["Avv. Angelo Greco", "Caos la Leggenda", "Ingegneria Italia", "Chef Stefano Barbato"],
            description:
              "Oggi la cultura e l'aggiornamento passano anche da divulgatori di qualità su diritto, ingegneria, intrattenimento e tecnica culinaria.",
            highlights: [
              "Avvocato Angelo Greco — divulgazione chiara su diritto, privacy e normativa.",
              "Ingegneria Italia — tecnologia, sistemi complessi e curiosità ingegneristiche.",
              "Caos la Leggenda — intrattenimento, analisi e cultura pop.",
              "Chef Stefano Barbato — tecnica, metodo e passione per la buona cucina.",
            ],
          },
          {
            id: "hobby-passioni",
            title: "Hobby: Nautica, Giardinaggio & Cucina",
            shortLabel: "Hobby",
            color: "#312E81",
            tags: ["Nautica", "Giardinaggio", "Cucina", "Metodo & Pazienza"],
            description:
              "Passioni concrete che richiedono orientamento, cura costante, precisione e senso pratico.",
            highlights: [
              "Nautica: orientamento, cartografia e rispetto delle regole del mare (da cui nasce Nautikos).",
              "Giardinaggio: pazienza, osservazione dei cicli naturali e cura quotidiana.",
              "Cucina: tecnica, organizzazione dei tempi e piacere della condivisione.",
            ],
          },
        ],
      },
    ],
  },

  settori: {
    id: "settori",
    label: "02 // Per Settore di Interesse",
    intro:
      "Stessi dati, diversa angolazione: scegli il settore che ti interessa per vedere quali competenze ed esperienze si collegano direttamente a quell'ambito.",
    areas: [
      {
        id: "settore-investigazione",
        title: "Settore Investigativo & Analisi",
        shortLabel: "Investigazione",
        color: "#0F766E",
        summary:
          "Come tecnologie forensi, ordine dei report, cartografia e capacità di osservazione sul campo si uniscono in un supporto investigativo completo.",
        children: [
          {
            id: "inv-software",
            title: "Software Forensics, EXIF & ELA",
            shortLabel: "Software & ELA",
            color: "#0F766E",
            tags: ["ExifTool", "MAT2", "SHA-256", "ELA", "OSINT"],
            description:
              "Verifica di immagini e documenti digitali, integrità tramite hash SHA-256, analisi metadati EXIF/GPS e confronto visivo ELA su file sospetti.",
            highlights: [
              "Demo live: confronto Foto 3 (originale) vs Foto 4 (alterata AI) nel Tool 01.",
              "Utilizzo di strumenti open source e LLM locali offline (Ollama) per la riservatezza.",
            ],
            cta: { label: "Prova Confronto Foto & ELA →", href: "../exif-inspector/index.html#confronto" },
          },
          {
            id: "inv-report",
            title: "Ordine dei Report & Automazione",
            shortLabel: "Reportistica",
            color: "#0D9488",
            tags: ["Cronologia", "Sidecar .txt", "PDF", "ZIP + SHA256SUMS"],
            description:
              "Redazione di relazioni chiare e oggettive (non solo OSINT), con gestione strutturata di allegati fotografici e tracciato GPS.",
            highlights: [
              "Importazione automatica da cartella foto + file .txt affiancati.",
              "Esportazione ordinata in PDF stampabile e pacchetto ZIP verificabile.",
            ],
            cta: { label: "Prova Report Builder →", href: "../report-builder/index.html" },
          },
          {
            id: "inv-osservazione",
            title: "Osservazione Persone & Vigilanza",
            shortLabel: "Osservazione",
            color: "#14B8A6",
            tags: ["Contatto Pubblico", "Esercito Italiano", "C.I.I.E.", "Torino"],
            description:
              "Vent'anni di contatto diretto con il pubblico e l'esperienza nei servizi di vigilanza (Esercito Italiano) tradotti in osservazione silenziosa, discrezione e lettura delle dinamiche umane.",
            highlights: [
              "Naturalezza nel muoversi in contesti sociali senza destare attenzione.",
              "Automunito, ottima conoscenza del territorio torinese e disponibilità C.I.I.E.",
            ],
          },
          {
            id: "inv-normativa",
            title: "Quadro Normativo & Riservatezza",
            shortLabel: "Normativa",
            color: "#115E59",
            tags: ["Art. 134 T.U.L.P.S.", "Art. 139", "D.M. 269/2010", "GDPR"],
            description:
              "Studio disciplinare delle regole sulle investigazioni private, segreto professionale e protezione crittografica dei dati (VeraCrypt, KeePassXC).",
            highlights: [
              "Consapevolezza dei limiti di liceità nella raccolta dati in luogo pubblico e su fonti aperte.",
              "Attenzione all'integrità probatoria della documentazione.",
            ],
          },
        ],
      },
      {
        id: "settore-web-tech",
        title: "Sviluppo Web, IT & Marketing Tech",
        shortLabel: "Web & IT",
        color: "#1D4ED8",
        summary:
          "Competenze trasversali per sviluppo siti, tool interni, automazione Python, SEO/GEO e manutenzione infrastrutture web.",
        children: [
          {
            id: "tech-tool-interni",
            title: "Sviluppo Siti & Tool Interni",
            shortLabel: "Siti & Tool",
            color: "#1D4ED8",
            tags: ["HTML5", "CSS3", "JavaScript", "PHP", "WordPress"],
            description:
              "Creazione e manutenzione di siti web veloci e sicuri, oltre allo sviluppo di utility interne per automatizzare i flussi di lavoro quotidiani.",
            highlights: [
              "Esperienza su siti aziendali, CMS WordPress, MySQL, cPanel e SSL.",
              "Micro-app web autonome senza dipendenze pesanti.",
            ],
          },
          {
            id: "tech-seo-geo",
            title: "SEO Tecnico, Performance & GEO",
            shortLabel: "SEO & GEO",
            color: "#2563EB",
            tags: ["Core Web Vitals", "JSON-LD", "llms.txt", "Metriche Web"],
            description:
              "Ottimizzazione per motori di ricerca tradizionali e assistenti AI, con attenzione a struttura semantica, tempi di caricamento e comprensione tecnica di metriche/eventi.",
            highlights: [
              "Strategia documentata in docs/05-seo-geo-ottimizzazione.md.",
              "Security Headers HTTP (CSP, Referrer-Policy) e font locali.",
            ],
          },
          {
            id: "tech-python-workflow",
            title: "Python, AI Workflow & Git",
            shortLabel: "Python & AI",
            color: "#3B82F6",
            tags: ["Python 3", "Git / GitHub", "CI/CD Netlify", "AI Skills"],
            description:
              "Automazioni in Python, controllo versione ordinato su GitHub, deploy continuo su Netlify e uso ingegnerizzato dell'IA con skill versionate.",
            highlights: [
              "Script CLI di audit automatico (scripts/python/audit_site.py).",
              "Repository strutturato in stile Docs-as-Code + ADR.",
            ],
          },
        ],
      },
      {
        id: "settore-cartografia",
        title: "Cartografia, GIS & Progetti",
        shortLabel: "Cartografia",
        color: "#334155",
        summary:
          "Dalla passione per la nautica allo sviluppo software geografico e all'analisi territoriale.",
        children: [
          {
            id: "geo-nautikos",
            title: "Nautikos / Nautilex (2020–Oggi)",
            shortLabel: "Nautikos",
            color: "#334155",
            tags: ["Cartografia Nautica", "Flutter / Web", "Python / JSON", "OCR"],
            description:
              "Applicativo interattivo dedicato alla cartografia nautica e agli esercizi geografici, con script Python per validazione dati e OCR.",
            highlights: [
              "Gestione coordinate, calcoli geografici e interfaccia interattiva.",
              "Integrazione di workflow AI per la verifica dei contenuti tecnici.",
            ],
          },
          {
            id: "geo-gis",
            title: "QGIS, OpenStreetMap & Tracciati GPS",
            shortLabel: "GIS & GPS",
            color: "#475569",
            tags: ["QGIS", "OpenStreetMap", "Overpass Turbo", "Google Earth Pro", "Haversine"],
            description:
              "Strumenti cartografici open source per pianificazione logistica, verifica territoriale e ricostruzione di percorsi da metadati GPS.",
            highlights: [
              "Calcolo automatico distanze e mini-tracciato SVG offline nel Report Builder.",
              "Lettura coordinate GPS/UTM e query geografiche.",
            ],
          },
        ],
      },
      {
        id: "settore-cultura",
        title: "Profilo Personale, Lingue & Hobby",
        shortLabel: "Oltre il Lavoro",
        color: "#4F46E5",
        summary:
          "Lingue, letture, cinema, divulgazione YouTube e passioni pratiche (nautica, giardinaggio, cucina).",
        children: [
          {
            id: "pers-lingue",
            title: "Inglese (Cambridge PET — Merit)",
            shortLabel: "Inglese",
            color: "#4F46E5",
            tags: ["Cambridge PET", "Level 2", "B1+ Tecnico"],
            description:
              "Certificazione University of Cambridge PET (Pass with Merit), con lettura quotidiana di documentazione software, sicurezza e OSINT.",
            highlights: ["Comprensione fluida di manuali tecnici, API e risorse internazionali."],
          },
          {
            id: "pers-libri-film",
            title: "Libri & Film Preferiti",
            shortLabel: "Libri & Film",
            color: "#6366F1",
            tags: ["Platone", "Conan Doyle", "Agatha Christie", "Matrix", "007"],
            description:
              "Filosofia socratica, investigazione classica e cinema tra ironia, tecnologia e atmosfera.",
            highlights: [
              "Autori: Platone (Apologia di Socrate, Critone, Fedone, Convito), Arthur Conan Doyle, Agatha Christie.",
              "Film: Frankenstein Junior, Matrix, 007, Dracula di Bram Stoker.",
            ],
          },
          {
            id: "pers-youtube-hobby",
            title: "YouTuber & Hobby Pratici",
            shortLabel: "YouTube & Hobby",
            color: "#4338CA",
            tags: ["Angelo Greco", "Ingegneria Italia", "Nautica", "Giardinaggio", "Cucina"],
            description:
              "Curiosità culturale trasversale tra diritto, ingegneria e passioni manuali.",
            highlights: [
              "Canali seguiti: Avvocato Angelo Greco, Caos la Leggenda, Ingegneria Italia, Chef Stefano Barbato.",
              "Hobby: Nautica, Giardinaggio e Cucina.",
            ],
          },
        ],
      },
    ],
  },
};
