/**
 * lens-data.js — Dataset a 3 livelli per "Dossier Lens".
 * Livello 1: Macro-aree (4 tonalità editoriali: Blu Cobalto, Ottanio, Terracotta/Ambra, Prugna/Borgogna)
 * Livello 2: Categorie specifiche (ricompone l'anello a 360°)
 * Livello 3: Voci sintetiche immediate (leaves) direttamente nell'anello — navigabile su smartphone senza scroll!
 */

export const LENS_PERSPECTIVES = {
  competenze: {
    id: "competenze",
    label: "01 // Per Aree del Profilo",
    intro:
      "Tocca uno spicchio per far girare la ruota e scendere fino al 3° livello: tutto è visibile subito, anche da smartphone.",
    areas: [
      {
        id: "tech-web-ai",
        title: "Tech, Web & AI",
        shortLabel: "Tech & AI",
        color: "#1D4ED8",
        summary:
          "Oltre vent'anni di sviluppo web, gestione sistemi/CMS, automazione Python, app dedicate e integrazione strutturata dell'IA.",
        children: [
          {
            id: "web-frontend",
            title: "Sviluppo Web & Tool",
            shortLabel: "Web & JS",
            color: "#1D4ED8",
            tags: ["HTML5", "CSS3", "JavaScript", "PHP", "SEO/GEO"],
            description:
              "Siti leggeri, veloci e accessibili, SEO tecnico, AI Search (llms.txt, JSON-LD) e micro-app client-side.",
            highlights: [
              "Architettura Vanilla JS modulare senza framework pesanti.",
              "Esperienza ventennale su siti e portali (HTML, CSS, JS, PHP).",
              "Testing funzionale e QA (Emondo.com PLC, Torino).",
            ],
            leaves: [
              { shortLabel: "HTML5/CSS3", title: "HTML5 & CSS3", color: "#1D4ED8", note: "Layout responsive mobile-first, Design Tokens, Light/Dark mode e stampa PDF." },
              { shortLabel: "Vanilla JS", title: "JavaScript ES6+", color: "#2563EB", note: "Micro-app client-side autonome, Web Crypto API, Canvas ELA ed encoder ZIP." },
              { shortLabel: "PHP & QA", title: "PHP & QA Testing", color: "#0284C7", note: "Sviluppo e manutenzione portali aziendali, bug hunting e diagnostica tecnica." },
              { shortLabel: "SEO & GEO", title: "SEO Tecnico & GEO", color: "#1E40AF", note: "Core Web Vitals, JSON-LD Schema.org, robots.txt, sitemap.xml e llms.txt." },
            ],
          },
          {
            id: "python-ai",
            title: "Python & AI Workflow",
            shortLabel: "Python & AI",
            color: "#2563EB",
            tags: ["Python 3", "JSON/CSV", "OCR", "Ollama", "AI Skills"],
            description:
              "Automazione operativa in Python e uso metodico di LLM cloud e locali offline (Ollama) per dati riservati.",
            highlights: [
              "Script CLI Python senza dipendenze (audit_site.py).",
              "Normalizzazione dataset JSON/CSV e pipeline OCR.",
              "Skill AI versionate (.agents/skills/) e Docs-as-Code.",
            ],
            leaves: [
              { shortLabel: "Python CLI", title: "Script Python 3", color: "#2563EB", note: "Utility di automazione, audit privacy/SEO e calcolo manifest SHA-256." },
              { shortLabel: "Ollama LLM", title: "LLM Locali (Ollama)", color: "#1D4ED8", note: "Elaborazione offline di testi e documenti riservati senza invio in cloud." },
              { shortLabel: "OCR & JSON", title: "OCR & Dataset JSON", color: "#0284C7", note: "Estrazione documentale OCR e validazione/pulizia archivi JSON e CSV." },
              { shortLabel: "AI Skills", title: "AI Workflow & Skills", color: "#1E40AF", note: "Routine ripetibili in .agents/skills/, ADR e documentazione Docs-as-Code." },
            ],
          },
          {
            id: "cms-hosting-grafica",
            title: "CMS, Hosting & Grafica",
            shortLabel: "CMS & Sistemi",
            color: "#0284C7",
            tags: ["WordPress", "MySQL/SQLite", "cPanel", "SSL", "Photoshop"],
            description:
              "Gestione completa di ambienti web in produzione, database, sicurezza hosting e ritocco grafico.",
            highlights: [
              "Gestione cPanel, DNS, certificati SSL e backup automatici.",
              "Database MySQL/MariaDB, SQLite e piattaforme WordPress.",
              "Fotoritocco e ottimizzazione immagini con Photoshop.",
            ],
            leaves: [
              { shortLabel: "WordPress", title: "WordPress & CMS", color: "#0284C7", note: "Gestione contenuti, manutenzione tecnica, performance e sicurezza CMS." },
              { shortLabel: "Database", title: "MySQL & SQLite", color: "#0369A1", note: "Strutturazione dati relazionali, backup e interrogazioni archivi." },
              { shortLabel: "cPanel/SSL", title: "Hosting, DNS & SSL", color: "#1D4ED8", note: "Amministrazione completa domini, certificati HTTPS e Linux/Ubuntu base." },
              { shortLabel: "Photoshop", title: "Grafica & Photoshop", color: "#2563EB", note: "Ritocco, ottimizzazione immagini web e cura visiva dei materiali." },
            ],
          },
          {
            id: "nautikos-app",
            title: "App Nautikos / Nautilex",
            shortLabel: "App Nautikos",
            color: "#1E40AF",
            tags: ["App IT", "Dart / Flutter", "Web", "Cartografia", "Python"],
            description:
              "Applicativo software indipendente (2020–oggi) dedicato alla cartografia nautica e al calcolo geografico.",
            highlights: [
              "App interattiva sviluppata con tecnologie Web e Dart/Flutter.",
              "Script Python di automazione per validazione dataset JSON e OCR.",
              "Esperienza concreta di progettazione app end-to-end.",
            ],
            leaves: [
              { shortLabel: "Flutter/Web", title: "Interfaccia App", color: "#1E40AF", note: "Sviluppo applicativo interattivo in HTML/CSS/JS e Dart/Flutter." },
              { shortLabel: "Cartografia", title: "Calcolo Geografico", color: "#1D4ED8", note: "Gestione coordinate, rotte e risoluzione esercizi di cartografia nautica." },
              { shortLabel: "Pipeline Dati", title: "Python & JSON", color: "#0284C7", note: "Controllo coerenza e normalizzazione automatica dei dataset dell'app." },
            ],
          },
        ],
      },
      {
        id: "analisi-forensics",
        title: "Investigazione Tech & Dati",
        shortLabel: "Forensics",
        color: "#0F766E",
        summary:
          "Informatica applicata a reportistica oggettiva, verifica metadati, integrità dei file, cartografia GIS e normativa.",
        children: [
          {
            id: "reportistica",
            title: "Reportistica & Fascicoli",
            shortLabel: "Reportistica",
            color: "#0F766E",
            tags: ["Cronologia", "Sidecar .txt", "PDF", "ZIP", "SOP"],
            description:
              "Redazione di relazioni operative e tecniche chiare, imparziali e pronte per ufficio, aziende o studi legali.",
            highlights: [
              "Tool 02: Report Builder con multi-foto, webcam, sidecar .txt ed export ZIP.",
              "Standardizzazione documentale tramite template e fascicoli ordinati.",
            ],
            cta: { label: "Apri Report Builder →", href: "../report-builder/index.html" },
            leaves: [
              { shortLabel: "Cronologia", title: "Relazioni Cronologiche", color: "#0F766E", note: "Separazione rigorosa tra fatti osservati, orari, luoghi e conclusioni." },
              { shortLabel: "Sidecar .txt", title: "Metodo Sidecar .txt", color: "#0D9488", note: "Note affiancate alle foto senza alterare l'hash SHA-256 originale." },
              { shortLabel: "PDF & ZIP", title: "Export PDF & ZIP", color: "#115E59", note: "Impagnazione PDF pulita e pacchetti ZIP con manifest SHA256SUMS.txt." },
            ],
          },
          {
            id: "metadati-ela",
            title: "EXIF, SHA-256 & ELA",
            shortLabel: "EXIF & ELA",
            color: "#0D9488",
            tags: ["ExifTool", "MAT2", "SHA-256", "ELA", "Integrità"],
            description:
              "Analisi metadati su immagini/documenti, impronte crittografiche e indicatori preliminari di ritocco digitale.",
            highlights: [
              "Tool 01: confronto affiancato Foto Originale vs Alterata AI con mappa ELA.",
              "Esperienza con ExifTool, MAT2, VeraCrypt e KeePassXC.",
            ],
            cta: { label: "Apri EXIF & ELA →", href: "../exif-inspector/index.html#confronto" },
            leaves: [
              { shortLabel: "SHA-256", title: "Integrità SHA-256", color: "#0D9488", note: "Impronta crittografica univoca calcolata localmente via Web Crypto API." },
              { shortLabel: "EXIF & GPS", title: "Analisi EXIF/GPS", color: "#0F766E", note: "Lettura dispositivo, timestamp originale, software e coordinate GPS." },
              { shortLabel: "Mappa ELA", title: "Error Level Analysis", color: "#15803D", note: "Indicatore visivo preliminare su JPEG per rilevare aree rielaborate." },
            ],
          },
          {
            id: "cartografia-osint",
            title: "Cartografia GIS & OSINT",
            shortLabel: "GIS & OSINT",
            color: "#15803D",
            tags: ["QGIS", "OpenStreetMap", "Overpass", "Google Dorks", "Maltego CE"],
            description:
              "Analisi territoriale con strumenti GIS open source e verifiche strutturate su fonti aperte.",
            highlights: [
              "QGIS, OpenStreetMap, Overpass Turbo e Google Earth Pro.",
              "Tracciamento automatico punti GPS e distanze Haversine.",
            ],
            leaves: [
              { shortLabel: "QGIS / OSM", title: "QGIS & OpenStreetMap", color: "#15803D", note: "Cartografia open source, query Overpass Turbo e analisi territoriale." },
              { shortLabel: "Tracciati GPS", title: "Percorsi & Haversine", color: "#0F766E", note: "Ricostruzione spostamenti e distanze reali estratti dai metadati EXIF." },
              { shortLabel: "OSINT", title: "Fonti Aperte (OSINT)", color: "#0D9488", note: "Google Dorks, registri pubblici, Maltego CE e verifica incrociata." },
            ],
          },
          {
            id: "normativa-privacy",
            title: "Privacy & Normativa",
            shortLabel: "Normativa",
            color: "#115E59",
            tags: ["GDPR", "Art. 134 T.U.L.P.S.", "Art. 139", "D.M. 269/2010", "OPSEC"],
            description:
              "Privacy-by-Design nel software e studio del quadro normativo investigativo italiano.",
            highlights: [
              "Art. 134 e 139 T.U.L.P.S., D.M. 269/2010 (art. 5 c.1) e GDPR.",
              "Sicurezza archivi con VeraCrypt, KeePassXC e 7-Zip AES-256.",
            ],
            leaves: [
              { shortLabel: "T.U.L.P.S.", title: "Art. 134 & 139 T.U.L.P.S.", color: "#115E59", note: "Licenze prefettizie, segreto professionale e obblighi verso la P.S." },
              { shortLabel: "D.M. 269/10", title: "D.M. 269/2010 & C.I.I.E.", color: "#0F766E", note: "Ambiti autorizzati, collaboratori elementari e integrità probatoria." },
              { shortLabel: "GDPR/OPSEC", title: "GDPR & Sicurezza Dati", color: "#0D9488", note: "Minimizzazione dati, VeraCrypt, KeePassXC e 0 tracker sul web." },
            ],
          },
        ],
      },
      {
        id: "operativita-persone",
        title: "Operatività, Persone & Sicurezza",
        shortLabel: "Operatività",
        color: "#B45309",
        summary:
          "Vent'anni di direzione operativa a contatto con il pubblico, osservazione silenziosa, didattica istituzionale e disciplina della sicurezza.",
        children: [
          {
            id: "osservazione-campo",
            title: "Osservazione & Campo",
            shortLabel: "Osservazione",
            color: "#B45309",
            tags: ["C.I.I.E.", "Ascolto Attivo", "Mimetizzazione", "Torino"],
            description:
              "Capacità di lettura dei contesti umani, memorizzazione di dettagli, discrezione e naturalezza tra il pubblico.",
            highlights: [
              "Disponibilità incarichi elementari (C.I.I.E.) su Torino e cintura.",
              "Ottima conoscenza viabilità locale; patente B, automunito.",
            ],
            leaves: [
              { shortLabel: "Lettura Umana", title: "Osservazione Silenziosa", color: "#B45309", note: "Attenzione al non verbale, abitudini, volti, orari e incongruenze." },
              { shortLabel: "Discrezione", title: "Mimetizzazione", color: "#C2410C", note: "Naturalezza in ambienti pubblici dinamici senza destare attenzione." },
              { shortLabel: "Territorio", title: "Torino & Cintura", color: "#9A3412", note: "Automunito, patente B e conoscenza capillare della viabilità locale." },
            ],
          },
          {
            id: "vigilanza-esercito",
            title: "Vigilanza & Sicurezza",
            shortLabel: "Sicurezza",
            color: "#C2410C",
            tags: ["Esercito Italiano", "34° AVES Toro", "Protocolli"],
            description:
              "Servizio di vigilanza presso l'Esercito Italiano (34° Gruppo Squadroni AVES 'Toro', Venaria Reale).",
            highlights: [
              "Controllo accessi, presidio protocolli di sicurezza e gestione emergenze.",
              "Disciplina operativa, puntualità e affidabilità fiduciaria.",
            ],
            leaves: [
              { shortLabel: "Vigilanza", title: "Servizi di Vigilanza", color: "#C2410C", note: "34° Gruppo Squadroni AVES 'Toro' (Venaria Reale, TO)." },
              { shortLabel: "Protocolli", title: "Controllo & Emergenze", color: "#9A3412", note: "Controllo accessi, rispetto consegne e lucidità in situazioni critiche." },
            ],
          },
          {
            id: "gestione-organizzazione",
            title: "Gestione & Ufficio",
            shortLabel: "Gestione",
            color: "#D97706",
            tags: ["Strutture 600 mq", "Fornitori", "Compliance", "Pro Loco"],
            description:
              "Direzione operativa di strutture fino a 600 mq, tracciabilità documentale e segreteria amministrativa (Pro Loco).",
            highlights: [
              "Gestione priorità multiple, fornitori e conformità amministrativa.",
              "Pratiche comunali/istituzionali e coordinamento logistico eventi.",
            ],
            leaves: [
              { shortLabel: "Direzione", title: "Gestione Strutture", color: "#D97706", note: "Coordinamento operativo quotidiano, flussi e problem solving sotto stress." },
              { shortLabel: "Amministr.", title: "Segreteria & Pratiche", color: "#B45309", note: "Tracciabilità documentale, fornitori e permessi comunali (Pro Loco)." },
            ],
          },
          {
            id: "didattica-comunicazione",
            title: "Docenza ICT & SOP",
            shortLabel: "Docenza ICT",
            color: "#9A3412",
            tags: ["Trust Torino", "Regione Piemonte", "ITC ILO ONU"],
            description:
              "Formatore tecnico-informatico per enti istituzionali: sintesi, rigore espositivo e manuali operativi.",
            highlights: [
              "Docenze ICT per Regione Piemonte e ITC ILO ONU (Trust Torino).",
              "Stesura guide operative (SOP) chiare per utenti e team.",
            ],
            leaves: [
              { shortLabel: "Enti Pubblici", title: "Regione & ITC ILO ONU", color: "#9A3412", note: "Progettazione e docenza di corsi informatici e web istituzionali." },
              { shortLabel: "Manuali SOP", title: "Documentazione Chiara", color: "#B45309", note: "Capacità di tradurre concetti tecnici in istruzioni lineari e verificabili." },
            ],
          },
        ],
      },
      {
        id: "cultura-interessi",
        title: "Lingue, Cultura & Hobby",
        shortLabel: "Cultura & Hobby",
        color: "#7E22CE",
        summary:
          "Certificazione linguistica, filosofia classica, gialli, cinema, divulgazione YouTube e passioni pratiche.",
        children: [
          {
            id: "lingue-formazione",
            title: "Lingue & Titoli",
            shortLabel: "Lingue & Titoli",
            color: "#7E22CE",
            tags: ["Cambridge PET (Merit)", "Maturità Scientifica", "TSM CSEA"],
            description:
              "Inglese certificato B1+ per documentazione tecnica, diploma scientifico e qualifica sistemi multimediali.",
            highlights: [
              "University of Cambridge PET (Level 2 — Pass with Merit).",
              "Tecnico dei Sistemi Multimediali (TSM — CSEA Torino).",
              "Diploma di Maturità Scientifica (Liceo 'Augusto Monti').",
            ],
            leaves: [
              { shortLabel: "Inglese PET", title: "Cambridge PET (Merit)", color: "#7E22CE", note: "Livello B1+ consolidato; lettura fluida di manuali IT e OSINT." },
              { shortLabel: "TSM CSEA", title: "Tecnico Multimediale", color: "#6B21A8", note: "Corso biennale CSEA Torino su sistemi multimediali e web." },
              { shortLabel: "Scientifico", title: "Maturità Scientifica", color: "#9D174D", note: "Liceo Scientifico Statale 'Augusto Monti'." },
            ],
          },
          {
            id: "autori-libri",
            title: "Autori & Libri",
            shortLabel: "Libri",
            color: "#9D174D",
            tags: ["Platone", "Arthur Conan Doyle", "Agatha Christie"],
            description:
              "Filo conduttore tra metodo critico filosofico e deduzione investigativa classica.",
            highlights: [
              "Platone: Apologia di Socrate, Critone, Fedone, Convito.",
              "Arthur Conan Doyle e Agatha Christie.",
            ],
            leaves: [
              { shortLabel: "Platone", title: "Platone", color: "#9D174D", note: "Apologia di Socrate, Critone, Fedone e il Convito: rigore del dialogo e spirito critico." },
              { shortLabel: "Conan Doyle", title: "Arthur Conan Doyle", color: "#7E22CE", note: "Il metodo deduttivo, l'osservazione dei minimi dettagli e la logica." },
              { shortLabel: "A. Christie", title: "Agatha Christie", color: "#6B21A8", note: "Psicologia dei personaggi, coerenza degli indizi e struttura narrativa." },
            ],
          },
          {
            id: "film-preferiti",
            title: "Film Preferiti",
            shortLabel: "Cinema",
            color: "#6B21A8",
            tags: ["Frankenstein Junior", "Matrix", "007", "Dracula"],
            description:
              "Ironia brillante, visioni tecnologiche, spionaggio classico e grande cinema gotico.",
            highlights: [
              "Frankenstein Junior, Matrix, 007, Dracula di Bram Stoker.",
            ],
            leaves: [
              { shortLabel: "Frankenstein", title: "Frankenstein Junior", color: "#6B21A8", note: "Ironia intelligente, leggerezza e tempi comici perfetti." },
              { shortLabel: "Matrix", title: "Matrix", color: "#7E22CE", note: "Tecnologia, sistemi complessi e sguardo critico su ciò che appare." },
              { shortLabel: "007", title: "007", color: "#9D174D", note: "Eleganza operativa, investigazione e tecnologia applicata." },
              { shortLabel: "Dracula", title: "Dracula di Bram Stoker", color: "#86198F", note: "Atmosfera gotica, cura estetica e struttura epistolare/documentale." },
            ],
          },
          {
            id: "youtuber-canali",
            title: "YouTuber & Canali",
            shortLabel: "YouTube",
            color: "#86198F",
            tags: ["Angelo Greco", "Caos la Leggenda", "Ingegneria Italia", "Chef Barbato"],
            description:
              "Divulgazione contemporanea tra diritto, ingegneria, cultura pop e tecnica culinaria.",
            highlights: [
              "Avvocato Angelo Greco, Caos la Leggenda, Ingegneria Italia, Chef Stefano Barbato.",
            ],
            leaves: [
              { shortLabel: "Avv. Greco", title: "Avvocato Angelo Greco", color: "#86198F", note: "Divulgazione chiara su diritto italiano, privacy e casi legali concreti." },
              { shortLabel: "Ingegneria", title: "Ingegneria Italia", color: "#7E22CE", note: "Tecnologia, infrastrutture e approfondimenti ingegneristici." },
              { shortLabel: "Caos", title: "Caos la Leggenda", color: "#9D174D", note: "Intrattenimento, analisi e cultura digitale." },
              { shortLabel: "Chef Barbato", title: "Chef Stefano Barbato", color: "#6B21A8", note: "Tecnica culinaria spiegata con chiarezza, metodo e passione." },
            ],
          },
          {
            id: "hobby-passioni",
            title: "Hobby & Passioni",
            shortLabel: "Hobby",
            color: "#581C87",
            tags: ["Nautica", "Giardinaggio", "Cucina"],
            description:
              "Passioni pratiche che allenano orientamento, pazienza, cura e precisione.",
            highlights: [
              "Nautica (da cui nasce l'app Nautikos), Giardinaggio e Cucina.",
            ],
            leaves: [
              { shortLabel: "Nautica", title: "Nautica", color: "#581C87", note: "Orientamento, cartografia e mare — passione da cui nasce l'app Nautikos." },
              { shortLabel: "Giardinaggio", title: "Giardinaggio", color: "#7E22CE", note: "Osservazione paziente dei cicli naturali e cura costante." },
              { shortLabel: "Cucina", title: "Cucina", color: "#9D174D", note: "Organizzazione dei tempi, tecnica e piacere della condivisione." },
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
      "Scegli il settore che ti interessa: la ruota riorganizza competenze, app ed esperienze fino al 3° livello sintetico.",
    areas: [
      {
        id: "settore-investigazione",
        title: "Settore Investigativo",
        shortLabel: "Investigazione",
        color: "#0F766E",
        summary:
          "Tecnologie forensi, ordine dei report, osservazione delle persone e quadro normativo.",
        children: [
          {
            id: "inv-software",
            title: "Software, EXIF & ELA",
            shortLabel: "Forensics",
            color: "#0F766E",
            tags: ["ExifTool", "SHA-256", "ELA", "Ollama", "OSINT"],
            description: "Verifica immagini, metadati EXIF/GPS, hash SHA-256 e confronto visivo ELA.",
            highlights: ["Demo live nel Tool 01 (Foto 3 originale vs Foto 4 alterata AI)."],
            cta: { label: "Apri EXIF & ELA →", href: "../exif-inspector/index.html#confronto" },
            leaves: [
              { shortLabel: "SHA-256", title: "Impronte SHA-256", color: "#0F766E", note: "Verifica integrità file bit-per-bit lato browser e via Python CLI." },
              { shortLabel: "EXIF/ELA", title: "EXIF & Filtro ELA", color: "#0D9488", note: "Individuazione tag software, perdita GPS e anomalie di compressione." },
              { shortLabel: "OSINT/AI", title: "OSINT & LLM Locali", color: "#15803D", note: "Fonti aperte e analisi riservata offline tramite Ollama." },
            ],
          },
          {
            id: "inv-report",
            title: "Report & Automazione",
            shortLabel: "Reportistica",
            color: "#0D9488",
            tags: ["Cronologia", "Sidecar .txt", "PDF", "ZIP"],
            description: "Relazioni chiare e oggettive (non solo OSINT) con allegati multi-foto e tracciato GPS.",
            highlights: ["Importazione automatica da cartella foto + file .txt affiancati."],
            cta: { label: "Apri Report Builder →", href: "../report-builder/index.html" },
            leaves: [
              { shortLabel: "Sidecar .txt", title: "Cartella + .txt", color: "#0D9488", note: "Compilazione automatica cronologia preservando gli originali." },
              { shortLabel: "Tracciato GPS", title: "Percorso GPS SVG", color: "#0F766E", note: "Mappa schematica offline e calcolo distanze reali (Haversine)." },
              { shortLabel: "Export ZIP", title: "Pacchetto Reperti", color: "#115E59", note: "Report Markdown/HTML stampabile + foto originali + SHA256SUMS.txt." },
            ],
          },
          {
            id: "inv-osservazione",
            title: "Osservazione & Campo",
            shortLabel: "Osservazione",
            color: "#B45309",
            tags: ["Pubblico", "Esercito", "C.I.I.E.", "Torino"],
            description: "Osservazione silenziosa maturata tra il pubblico + disciplina dei servizi di vigilanza.",
            highlights: ["Automunito, patente B, disponibilità C.I.I.E. su Torino e cintura."],
            leaves: [
              { shortLabel: "Persone", title: "Lettura Contesti", color: "#B45309", note: "Vent'anni a contatto con il pubblico: dettagli, abitudini e discrezione." },
              { shortLabel: "Esercito", title: "Vigilanza AVES", color: "#C2410C", note: "Controllo accessi e protocolli di sicurezza (34° Gruppo Squadroni AVES)." },
              { shortLabel: "C.I.I.E.", title: "Operatività Torino", color: "#9A3412", note: "Conoscenza viabilità torinese e disponibilità su strada." },
            ],
          },
          {
            id: "inv-normativa",
            title: "Normativa & OPSEC",
            shortLabel: "Normativa",
            color: "#115E59",
            tags: ["T.U.L.P.S.", "D.M. 269/2010", "GDPR", "VeraCrypt"],
            description: "Studio Art. 134/139 T.U.L.P.S., D.M. 269/2010, GDPR e cifratura archivi.",
            highlights: ["Cura della liceità e della protezione dati (VeraCrypt, KeePassXC)."],
            leaves: [
              { shortLabel: "Art. 134/139", title: "T.U.L.P.S.", color: "#115E59", note: "Licenze prefettizie, segreto professionale e doveri verso la P.S." },
              { shortLabel: "GDPR/OPSEC", title: "Privacy & Cifratura", color: "#0F766E", note: "VeraCrypt, KeePassXC, AES-256 e zero tracker sul web." },
            ],
          },
        ],
      },
      {
        id: "settore-web-tech",
        title: "Web, IT & App",
        shortLabel: "Web & App",
        color: "#1D4ED8",
        summary: "Sviluppo siti, tool interni, App Nautikos, automazione Python, SEO/GEO e AI Workflow.",
        children: [
          {
            id: "tech-siti",
            title: "Siti, CMS & SEO/GEO",
            shortLabel: "Web & SEO",
            color: "#1D4ED8",
            tags: ["HTML5/CSS3/JS", "PHP", "WordPress", "SEO/GEO"],
            description: "Sviluppo e manutenzione siti veloci e sicuri, cPanel/SSL e ottimizzazione Google + AI Search.",
            highlights: ["Docs-as-Code, JSON-LD, llms.txt, Core Web Vitals."],
            leaves: [
              { shortLabel: "Web Core", title: "HTML/CSS/JS/PHP", color: "#1D4ED8", note: "Interfacce responsive leggere e micro-app client-side." },
              { shortLabel: "CMS/Hosting", title: "WordPress & cPanel", color: "#0284C7", note: "Gestione siti in produzione, MySQL, DNS, SSL e backup." },
              { shortLabel: "SEO/GEO", title: "SEO & AI Search", color: "#2563EB", note: "Struttura semantica, Schema.org, llms.txt e performance." },
            ],
          },
          {
            id: "tech-nautikos",
            title: "App Nautikos (IT)",
            shortLabel: "App Nautikos",
            color: "#1E40AF",
            tags: ["App", "Flutter / Web", "Python", "Cartografia"],
            description: "Applicativo software reale per cartografia nautica e calcolo geografico.",
            highlights: ["Web/Flutter + script Python per validazione JSON e OCR."],
            leaves: [
              { shortLabel: "App UI", title: "Web & Flutter", color: "#1E40AF", note: "Interfaccia interattiva per esercizi e calcoli geografici." },
              { shortLabel: "Dati Python", title: "Automazione JSON", color: "#2563EB", note: "Script Python per normalizzazione, verifica coerenza e OCR." },
            ],
          },
          {
            id: "tech-python-ai",
            title: "Python, AI & Git CI/CD",
            shortLabel: "Python & AI",
            color: "#2563EB",
            tags: ["Python 3", "Git/GitHub", "Netlify CI/CD", "AI Skills"],
            description: "Automazioni Python, deploy continuo e governo metodico degli agenti AI.",
            highlights: ["audit_site.py, .agents/skills/ e ADR versionati su GitHub."],
            leaves: [
              { shortLabel: "Python CLI", title: "Audit & Utility", color: "#2563EB", note: "Script Python 3 zero-dipendenze per controlli automatici." },
              { shortLabel: "Git CI/CD", title: "GitHub + Netlify", color: "#1D4ED8", note: "Conventional Commits, .gitignore OPSEC e deploy automatico." },
              { shortLabel: "AI Skills", title: "Skill Versionate", color: "#0284C7", note: "Routine ripetibili in .agents/skills/ per qualità costante." },
            ],
          },
        ],
      },
      {
        id: "settore-ufficio",
        title: "Ufficio, Metodo & Docenza",
        shortLabel: "Ufficio & Metodo",
        color: "#B45309",
        summary: "Organizzazione operativa, standardizzazione documentale e chiarezza didattica.",
        children: [
          {
            id: "uff-gestione",
            title: "Organizzazione & Flussi",
            shortLabel: "Gestione",
            color: "#B45309",
            tags: ["Strutture 600 mq", "Excel/Calc", "Docs-as-Code"],
            description: "Gestione operativa complessa, fornitori, tracciabilità documentale e archiviazione ordinata.",
            highlights: ["Esperienza in direzione operativa e segreteria Pro Loco."],
            leaves: [
              { shortLabel: "Flussi", title: "Gestione Operativa", color: "#B45309", note: "Coordinamento priorità, risorse e lucidità sotto pressione." },
              { shortLabel: "Archivi", title: "Ordine Documentale", color: "#D97706", note: "Template riutilizzabili, indici Markdown e fogli di calcolo." },
            ],
          },
          {
            id: "uff-docenza",
            title: "Docenza ICT & Manuali",
            shortLabel: "Docenza",
            color: "#9A3412",
            tags: ["Regione Piemonte", "ITC ILO ONU", "Manuali SOP"],
            description: "Formazione tecnica istituzionale e redazione di guide chiare per utenti non tecnici.",
            highlights: ["Trust Torino — docenze per Regione Piemonte e ITC ILO ONU."],
            leaves: [
              { shortLabel: "Docenza", title: "Corsi Istituzionali", color: "#9A3412", note: "Progettazione didattica e coordinamento corsi ICT." },
              { shortLabel: "SOP", title: "Guide Operative", color: "#C2410C", note: "Procedure scritte con sintesi, chiarezza e rigore." },
            ],
          },
        ],
      },
      {
        id: "settore-cultura",
        title: "Lingue, Cultura & Hobby",
        shortLabel: "Cultura & Hobby",
        color: "#7E22CE",
        summary: "Inglese Cambridge PET, autori classici e gialli, cinema, YouTuber e passioni pratiche.",
        children: [
          {
            id: "pers-libri-film",
            title: "Autori & Cinema",
            shortLabel: "Libri & Film",
            color: "#9D174D",
            tags: ["Platone", "Conan Doyle", "Agatha Christie", "Matrix", "007"],
            description: "Filosofia socratica, investigazione classica e cinema tra ironia e atmosfera.",
            highlights: [
              "Platone (Apologia, Critone, Fedone, Convito), A. Conan Doyle, A. Christie.",
              "Frankenstein Junior, Matrix, 007, Dracula di Bram Stoker.",
            ],
            leaves: [
              { shortLabel: "Platone", title: "Platone", color: "#9D174D", note: "Apologia di Socrate, Critone, Fedone e il Convito." },
              { shortLabel: "Gialli", title: "Conan Doyle & Christie", color: "#7E22CE", note: "Deduzione, indizi e psicologia investigativa classica." },
              { shortLabel: "Cinema", title: "4 Film Preferiti", color: "#6B21A8", note: "Frankenstein Junior, Matrix, 007, Dracula di Bram Stoker." },
            ],
          },
          {
            id: "pers-youtube-hobby",
            title: "YouTube, Lingue & Hobby",
            shortLabel: "YouTube & Hobby",
            color: "#7E22CE",
            tags: ["Cambridge PET", "Angelo Greco", "Ingegneria Italia", "Nautica", "Cucina"],
            description: "Divulgazione di qualità, inglese certificato e passioni concrete.",
            highlights: [
              "Canali: Avv. Angelo Greco, Caos la Leggenda, Ingegneria Italia, Chef Stefano Barbato.",
              "Hobby: Nautica, Giardinaggio e Cucina · Inglese: Cambridge PET (Merit).",
            ],
            leaves: [
              { shortLabel: "YouTube", title: "Canali Seguiti", color: "#86198F", note: "Avv. Angelo Greco, Caos la Leggenda, Ingegneria Italia, Chef Barbato." },
              { shortLabel: "Hobby", title: "Nautica, Orto, Cucina", color: "#581C87", note: "Nautica, giardinaggio e cucina: metodo, pazienza e creatività." },
              { shortLabel: "Inglese", title: "Cambridge PET (Merit)", color: "#7E22CE", note: "Certificazione B1+ per lettura fluida di documentazione IT/OSINT." },
            ],
          },
        ],
      },
    ],
  },
};
