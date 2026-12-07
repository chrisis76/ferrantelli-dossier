/**
 * lens-data.js — Dataset definitivo a 3 livelli per "Dossier Lens".
 * Basato sulla Matrice Master approvata in docs/07-mappa-contenuti-lens.md:
 * - Vista 01: 6 spicchi di Livello 1 (Sviluppo & Software, Sistemi/HW/IoT, AI, Operatività & Mobilità, Formazione & Lingue, Cultura & Hobby)
 * - Vista 02: 4 settori di interesse interconnessi (Investigativo, Web & App, Ufficio & Metodo, Cultura & Hobby)
 * - Ogni spicchio supporta: weight (ampiezza proporzionale sobria), status ("operativo" | "upgrading"), link opzionale.
 */

export const LENS_PERSPECTIVES = {
  competenze: {
    id: "competenze",
    label: "01 // Aree Profilo",
    intro:
      "6 aree del profilo con ampiezza pesata e badge di stato (Operativo / Upgrading). Tocca uno spicchio per scendere fino al 3° livello.",
    areas: [
      {
        id: "sviluppo-software",
        title: "Sviluppo & Software",
        shortLabel: "Software",
        color: "#1D4ED8",
        weight: 1.45,
        status: "operativo",
        summary:
          "Sviluppo web core, gestione CMS/database, app AI-assisted (Nautikos e micro-app Dossier), suite ufficio/ERP, grafica e software forensics/GIS.",
        children: [
          {
            id: "web-cms",
            title: "Web, CMS & Database",
            shortLabel: "Web & CMS",
            color: "#1D4ED8",
            weight: 1.45,
            status: "operativo",
            tags: ["HTML5", "CSS3", "JavaScript", "WordPress", "PHP", "SQL", "SEO/GEO"],
            description:
              "Conoscenza solida di HTML5, CSS3 e JavaScript; gestione CMS WordPress, interventi mirati su PHP e fondamenti solidi di database relazionali (query AI-assisted).",
            highlights: [
              "HTML5, CSS3 e JavaScript ES6+ operativi (micro-app, Design Tokens, accessibilità).",
              "SEO tecnico e AI Search (JSON-LD, Core Web Vitals, robots.txt, llms.txt).",
              "Fondamenti di MySQL, PostgreSQL e SQLite; manutenzione siti WordPress e PHP.",
            ],
            leaves: [
              { shortLabel: "HTML/CSS/JS", title: "HTML5, CSS3 & JavaScript", color: "#1D4ED8", weight: 1.6, status: "operativo", note: "Layout responsive mobile-first, Design Tokens, micro-app Vanilla JS e messa a punto codice." },
              { shortLabel: "SEO & GEO", title: "SEO Tecnico & AI Search", color: "#2563EB", weight: 1.3, status: "upgrading", note: "Core Web Vitals, HTML semantico, JSON-LD Schema.org, robots.txt e llms.txt." },
              { shortLabel: "WP & PHP", title: "WordPress & PHP", color: "#0284C7", weight: 1.0, status: "operativo", note: "Gestione siti WordPress, manutenzione contenuti/sicurezza e interventi mirati su PHP." },
              { shortLabel: "SQL DB", title: "MySQL, PostgreSQL, SQLite", color: "#1E40AF", weight: 1.0, status: "operativo", note: "Fondamenti di modellazione relazionale e gestione query supportata da strumenti AI." },
            ],
          },
          {
            id: "app-webapp",
            title: "App, Web App & Python",
            shortLabel: "App & Python",
            color: "#2563EB",
            weight: 1.35,
            status: "operativo",
            tags: ["App Nautikos", "Micro-App", "Python AI-Assisted", "Flutter / Web"],
            description:
              "Creazione di applicativi e utility governando la logica e il codice tramite Intelligenza Artificiale (senza rivendicare il ruolo di programmatore industriale puro).",
            highlights: [
              "App Nautikos: app complessa di simulazione di carteggio grafico nautico a scopo didattico.",
              "Dossier & Micro-App: EXIF/ELA Inspector, Report Builder multi-foto ZIP e Dossier Lens.",
              "Script Python di automazione/audit (audit_site.py, JSON, OCR) sviluppati e rifiniti con AI.",
            ],
            leaves: [
              { shortLabel: "App Nautikos", title: "App Nautikos / Nautilex", color: "#1E40AF", weight: 1.5, status: "operativo", note: "App complessa di simulazione di carteggio grafico nautico a scopo didattico (Web/Flutter + JSON/OCR)." },
              { shortLabel: "Dossier App", title: "Dossier & Micro-App", color: "#1D4ED8", weight: 1.5, status: "operativo", note: "Sito privacy-first + Tool EXIF/ELA, Report Builder con ZIP/GPS e Dossier Lens." },
              { shortLabel: "Python AI", title: "Python AI-Assisted", color: "#2563EB", weight: 1.1, status: "upgrading", note: "Logica applicativa e realizzazione script Python (audit, OCR, dati) governati via IA." },
              { shortLabel: "Metodi App", title: "Flutter & Prototipi App", color: "#0284C7", weight: 0.9, status: "upgrading", note: "Metodi moderni di creazione app (Dart/Flutter, Web App, AI Studio) guidati da IA." },
            ],
          },
          {
            id: "ufficio-erp-grafica",
            title: "Ufficio, ERP & Grafica",
            shortLabel: "Ufficio & ERP",
            color: "#0284C7",
            weight: 1.3,
            status: "operativo",
            tags: ["Office", "LibreOffice", "Google Workspace", "ERP", "Photoshop", "Canva", "Figma"],
            description:
              "Padronanza quotidiana degli ambienti di produttività d'ufficio, software gestionali/ERP, grafica operativa e prime esperienze su media AI.",
            highlights: [
              "Microsoft Office, LibreOffice, Google Workspace, Markdown e Obsidian.",
              "Utilizzo operativo di software gestionali ed ERP per flussi e amministrazione.",
              "Photoshop e Canva operativi; conoscenze base/intermedie di Illustrator e Figma.",
            ],
            leaves: [
              { shortLabel: "Office/GWS", title: "Office, LibreOffice & Workspace", color: "#0284C7", weight: 1.5, status: "operativo", note: "Microsoft Office, LibreOffice, Google Workspace, Markdown e Obsidian per documenti e dati." },
              { shortLabel: "ERP/Gest.", title: "Gestionali & ERP", color: "#0369A1", weight: 1.4, status: "operativo", note: "Utilizzo pratico di software gestionali ed ERP per processi aziendali, magazzino e controllo." },
              { shortLabel: "Grafica", title: "Photoshop, Canva, Figma", color: "#1D4ED8", weight: 1.2, status: "operativo", note: "Photoshop e Canva operativi; conoscenze base/intermedie di Illustrator e Figma." },
              { shortLabel: "Audio/Video", title: "Media Base & AI", color: "#2563EB", weight: 0.9, status: "upgrading", note: "Editing audio/video di base supportato da strumenti generativi AI." },
            ],
          },
          {
            id: "forensics-gis-osint",
            title: "Forensics, GIS & OSINT",
            shortLabel: "Forensics/GIS",
            color: "#1E40AF",
            weight: 1.15,
            status: "upgrading",
            tags: ["ExifTool", "Autopsy", "QGIS", "Sherlock/Maigret", "CSI Linux", "CAINE"],
            description:
              "Comprensione operativa e logica di software open source per analisi metadati, cartografia digitale, OSINT e ambienti Linux forensi.",
            highlights: [
              "ExifTool, MAT2, Autopsy, SHA-256 e analisi preliminare ELA.",
              "QGIS, OpenStreetMap e Google Earth Pro per cartografia e coordinate GPS.",
              "OSINT open source (Sherlock, Maigret, Google Dorks) e distro dedicate (CSI Linux, Trace Labs, CAINE, Kali).",
            ],
            cta: { label: "Apri EXIF & ELA Inspector →", href: "../exif-inspector/index.html#confronto" },
            leaves: [
              { shortLabel: "Exif/Autopsy", title: "ExifTool, Autopsy & ELA", color: "#1E40AF", weight: 1.2, status: "upgrading", note: "Analisi metadati (ExifTool, MAT2), impronte SHA-256, ELA e logica operativa di Autopsy." },
              { shortLabel: "QGIS/Mappe", title: "QGIS & Cartografia", color: "#1D4ED8", weight: 1.2, status: "operativo", note: "Cartografia open source con QGIS, OpenStreetMap, Google Earth Pro e tracciati GPS." },
              { shortLabel: "OSINT Open", title: "OSINT Open Source", color: "#2563EB", weight: 1.1, status: "upgrading", note: "Google Dorks, Sherlock, Maigret e framework open source su fonti pubbliche." },
              { shortLabel: "Linux OSINT", title: "Distro Linux Forensics", color: "#0284C7", weight: 1.0, status: "upgrading", note: "Comprensione logica di ambienti live dedicati: CSI Linux, Trace Labs OSINT VM, CAINE, Kali." },
            ],
          },
        ],
      },
      {
        id: "sistemi-hardware-iot",
        title: "Sistemi, Hardware & IoT",
        shortLabel: "Sistemi & IoT",
        color: "#0F766E",
        weight: 1.25,
        status: "operativo",
        summary:
          "Domotica e dispositivi connessi (Shelly, sensori, Arduino/Raspberry), reti locali d'ufficio, virtualizzazione (VirtualBox, VMware, Docker), hosting e sicurezza dati.",
        children: [
          {
            id: "iot-dispositivi",
            title: "IoT & Dispositivi Connessi",
            shortLabel: "IoT & Smart",
            color: "#0F766E",
            weight: 1.4,
            status: "operativo",
            tags: ["Domotica", "Shelly", "Sensori", "Arduino", "Raspberry Pi", "GPS"],
            description:
              "Operatività concreta su domotica, smart home, moduli Shelly, sensori, basi solide di Arduino/Raspberry Pi e dispositivi connessi.",
            highlights: [
              "Domotica, Smart Home, dispositivi smart connessi e moduli Shelly.",
              "Basi concrete su Arduino e Raspberry Pi per automazioni e prototipi.",
              "Sensori, tracker GPS e conoscenza base di telecamere IP (videosorveglianza in approfondimento).",
            ],
            leaves: [
              { shortLabel: "Smart/Shelly", title: "Smart Home & Shelly", color: "#0F766E", weight: 1.5, status: "operativo", note: "Domotica, dispositivi smart connessi, moduli Shelly e integrazione sensori." },
              { shortLabel: "Cam & GPS", title: "Telecamere IP, Sensori & GPS", color: "#0D9488", weight: 1.2, status: "upgrading", note: "Sensori, tracker GPS e telecamere IP (ambito videosorveglianza in approfondimento)." },
              { shortLabel: "Arduino/RPi", title: "Arduino & Raspberry Pi", color: "#115E59", weight: 1.1, status: "operativo", note: "Basi concrete su schede Arduino e Raspberry Pi per prototipi e piccoli controlli." },
            ],
          },
          {
            id: "reti-periferiche",
            title: "Reti Locali & Periferiche",
            shortLabel: "Reti & Ufficio",
            color: "#0D9488",
            weight: 1.2,
            status: "operativo",
            tags: ["Wi-Fi / Router", "Smartphone", "Stampanti", "Windows / Linux"],
            description:
              "Gestione quotidiana di reti locali, router Wi-Fi, smartphone, backup e periferiche d'ufficio in ambienti Windows e Linux.",
            highlights: [
              "Configurazione router/Wi-Fi locali, stampanti e periferiche condivise d'ufficio.",
              "Gestione smartphone, backup e diagnostica base trasversale.",
            ],
            leaves: [
              { shortLabel: "Wi-Fi/Ufficio", title: "Wi-Fi, Router & Periferiche", color: "#0D9488", weight: 1.4, status: "operativo", note: "Gestione reti Wi-Fi/router locali, smartphone, backup e stampanti d'ufficio." },
              { shortLabel: "HW Base", title: "Hardware & Sistemi Base", color: "#0F766E", weight: 0.9, status: "operativo", note: "Diagnostica hardware di base e operatività trasversale in ambienti Windows e Linux." },
            ],
          },
          {
            id: "vm-docker-hosting",
            title: "Virtualizzazione & Hosting",
            shortLabel: "VM & Hosting",
            color: "#115E59",
            weight: 1.3,
            status: "operativo",
            tags: ["VirtualBox", "VMware", "Docker", "cPanel", "DNS / SSL", "Netlify"],
            description:
              "Utilizzo pratico di macchine virtuali e container per ambienti isolati, unito alla gestione operativa di domini, DNS, SSL e hosting.",
            highlights: [
              "Macchine virtuali con VirtualBox e VMware + utilizzo di container Docker.",
              "Gestione pratica di cPanel, record DNS, certificati SSL e deploy statico su Netlify.",
            ],
            leaves: [
              { shortLabel: "VM & Docker", title: "VirtualBox, VMware & Docker", color: "#115E59", weight: 1.4, status: "operativo", note: "Ambienti isolati per test, sviluppo e distro OSINT tramite VM e container Docker." },
              { shortLabel: "DNS/SSL/Web", title: "Hosting, cPanel, DNS & SSL", color: "#0F766E", weight: 1.1, status: "operativo", note: "Gestione operativa di domini, DNS, certificati HTTPS, cPanel e CI/CD Netlify." },
            ],
          },
          {
            id: "sicurezza-cifratura",
            title: "Sicurezza & Cifratura",
            shortLabel: "Sicurezza",
            color: "#14B8A6",
            weight: 1.15,
            status: "operativo",
            tags: ["VeraCrypt", "KeePassXC", "AES-256", "OPSEC"],
            description:
              "Protezione pratica di archivi, credenziali e riservatezza operativa mediante strumenti crittografici standard.",
            highlights: [
              "Cifratura volumi (VeraCrypt), archivi AES-256 (7-Zip) e password manager (KeePassXC).",
              "Applicazione pratica dei principi OPSEC sul web e nella gestione file.",
            ],
            leaves: [
              { shortLabel: "Cifratura", title: "VeraCrypt & AES-256", color: "#14B8A6", weight: 1.3, status: "operativo", note: "Protezione di archivi e volumi sensibili con strumenti crittografici open source." },
              { shortLabel: "OPSEC", title: "KeePassXC & Igiene Digitale", color: "#0F766E", weight: 1.2, status: "operativo", note: "Gestione sicura delle credenziali, minimizzazione tracce e tutela contatti." },
            ],
          },
        ],
      },
      {
        id: "intelligenza-artificiale",
        title: "Intelligenza Artificiale",
        shortLabel: "AI & Agenti",
        color: "#4338CA",
        weight: 1.3,
        status: "operativo",
        summary:
          "Uso quotidiano di agenti AI in VS Code (Antigravity) per costruire app complesse, skill riutilizzabili, piattaforme cloud (Gemini/AI Studio) ed esplorazione automazioni.",
        children: [
          {
            id: "agenti-dev",
            title: "Agenti & AI-Assisted Dev",
            shortLabel: "Agenti AI",
            color: "#4338CA",
            weight: 1.5,
            status: "operativo",
            tags: ["Antigravity", "VS Code", "AI Skills", "Claude Code", "Docs-as-Code"],
            description:
              "Governo strutturato di agenti AI in VS Code per progettare, documentare e realizzare app reali (come Nautikos e questo Dossier).",
            highlights: [
              "Antigravity in VS Code usato quotidianamente come ambiente principale di sviluppo.",
              "Creazione di skill AI versionate (.agents/skills/), ADR e documentazione ordinata.",
              "Studio delle logiche di Claude / Claude Code e architetture tipo second brain.",
            ],
            leaves: [
              { shortLabel: "Antigravity", title: "Antigravity & VS Code", color: "#4338CA", weight: 1.6, status: "operativo", note: "Uso quotidiano per costruire app complesse (Nautikos), micro-app e progetti ordinati." },
              { shortLabel: "AI Skills", title: "Skill AI & Docs-as-Code", color: "#4F46E5", weight: 1.4, status: "operativo", note: "Routine ripetibili in .agents/skills/, ADR, Git CI/CD e standard verificabili." },
              { shortLabel: "Claude", title: "Claude & Claude Code", color: "#6366F1", weight: 1.0, status: "upgrading", note: "Comprensione delle logiche Claude e studio di workflow evoluti per ufficio / second brain." },
            ],
          },
          {
            id: "piattaforme-media-ai",
            title: "Piattaforme & Media AI",
            shortLabel: "Gemini & AI",
            color: "#4F46E5",
            weight: 1.3,
            status: "operativo",
            tags: ["Google AI Studio", "Gemini", "ChatGPT", "Nano Banana", "Google Flow"],
            description:
              "Utilizzo operativo dei principali ecosistemi AI cloud per analisi, prompting strutturato, prototipazione e contenuti multimediali.",
            highlights: [
              "Google AI Studio, Gemini e ChatGPT usati operativamente per analisi e prototipi.",
              "Esperimenti su generatori immagini e video AI (Nano Banana, Google Flow/Labs).",
            ],
            leaves: [
              { shortLabel: "Gemini/AI St.", title: "Google AI Studio & Gemini", color: "#4F46E5", weight: 1.5, status: "operativo", note: "Prototipazione app, analisi documentale e prompting strutturato su ecosistema Google." },
              { shortLabel: "ChatGPT", title: "ChatGPT & Prompting", color: "#4338CA", weight: 1.1, status: "operativo", note: "Supporto rapido su sintesi, stesura testi e verifica logica." },
              { shortLabel: "Media AI", title: "Immagini & Video AI", color: "#6366F1", weight: 0.9, status: "upgrading", note: "Primi utilizzi di strumenti generativi visuali/video (Nano Banana, Google Flow)." },
            ],
          },
          {
            id: "automazione-ocr",
            title: "Automazione, OCR & n8n",
            shortLabel: "Automazione",
            color: "#6366F1",
            weight: 1.15,
            status: "upgrading",
            tags: ["Script Locali", "OCR", "n8n", "Flussi Ufficio"],
            description:
              "Approccio pragmatico basato su script locali + agenti + OCR, con esplorazione attiva di orchestratori visuali come n8n.",
            highlights: [
              "Script locali + agenti AI + OCR per estrarre e normalizzare dati documentali.",
              "Esplorazione di n8n e diagrammi di flusso per automatizzare processi d'ufficio.",
            ],
            leaves: [
              { shortLabel: "Script & OCR", title: "Script Locali & OCR", color: "#6366F1", weight: 1.3, status: "operativo", note: "Combinazione di script locali, agenti AI e OCR per velocizzare il lavoro d'ufficio." },
              { shortLabel: "n8n Flussi", title: "n8n & Workflow Visuali", color: "#4338CA", weight: 1.0, status: "upgrading", note: "Studio di n8n e automazioni a nodi per collegare processi e strumenti aziendali." },
            ],
          },
          {
            id: "llm-locali-colab",
            title: "LLM Locali & Notebook",
            shortLabel: "Ollama/Colab",
            color: "#3730A3",
            weight: 0.9,
            status: "upgrading",
            tags: ["Ollama", "Qwen", "Google Colab"],
            description:
              "Esperimenti pratici con modelli locali (Ollama/Qwen) e Google Colab, con realistica consapevolezza dei limiti hardware/costi.",
            highlights: [
              "Test pratici di inferenza locale (Ollama, Qwen) e ambienti notebook Google Colab.",
              "Valutazione pragmatica tra soluzioni locali offline e modelli cloud.",
            ],
            leaves: [
              { shortLabel: "Ollama/Qwen", title: "Test LLM Locali", color: "#3730A3", weight: 1.0, status: "upgrading", note: "Prove pratiche con Ollama e Qwen; consapevolezza dei limiti di velocità e hardware." },
              { shortLabel: "Google Colab", title: "Notebook Google Colab", color: "#4338CA", weight: 0.9, status: "upgrading", note: "Utilizzo di ambienti notebook cloud per test e sperimentazione modelli." },
            ],
          },
        ],
      },
      {
        id: "operativita-mobilita",
        title: "Operatività & Mobilità",
        shortLabel: "Operatività",
        color: "#B45309",
        weight: 1.35,
        status: "operativo",
        summary:
          "Oltre vent'anni di direzione operativa e contatto con il pubblico, ordine dei report, servizio militare alla base AVES di Venaria Reale e piena mobilità.",
        children: [
          {
            id: "direzione-ufficio",
            title: "Direzione & Gestione",
            shortLabel: "Gestione",
            color: "#B45309",
            weight: 1.45,
            status: "operativo",
            tags: ["Strutture 600 mq", "Fornitori", "Contatto Umano", "Pro Loco"],
            description:
              "Oltre vent'anni di direzione operativa in strutture commerciali/ristorative fino a 600 mq e segreteria amministrativa (Pro Loco).",
            highlights: [
              "Organizzazione quotidiana di flussi, fornitori, tracciabilità documentale e compliance.",
              "Gestione diretta del pubblico, problem solving sotto pressione e coordinamento.",
              "Segretario Pro Loco: pratiche amministrative, permessi comunali e logistica eventi.",
            ],
            leaves: [
              { shortLabel: "Direzione", title: "Direzione Operativa (20+ anni)", color: "#B45309", weight: 1.5, status: "operativo", note: "Gestione strutture fino a 600 mq: organizzazione, fornitori, flussi e relazione umana." },
              { shortLabel: "Pro Loco", title: "Segreteria & Pratiche", color: "#D97706", weight: 1.1, status: "operativo", note: "Gestione pratiche comunali/istituzionali, permessi e coordinamento logistico eventi." },
            ],
          },
          {
            id: "reportistica-metodo",
            title: "Reportistica & C.I.I.E.",
            shortLabel: "Reportistica",
            color: "#D97706",
            weight: 1.2,
            status: "operativo",
            tags: ["Ordine Documentale", "Sidecar .txt", "PDF/ZIP", "C.I.I.E."],
            description:
              "Metodo rigoroso nella redazione di documenti e archivi, con approfondimento attivo su reportistica legale e incarichi C.I.I.E.",
            highlights: [
              "Strutturazione cronologica oggettiva, manuali SOP, sidecar .txt ed export PDF/ZIP.",
              "Approfondimento attivo su standard di reportistica legale e incarichi elementari (C.I.I.E.).",
            ],
            cta: { label: "Apri Report Builder →", href: "../report-builder/index.html" },
            leaves: [
              { shortLabel: "Report/Arch.", title: "Ordine Documentale & Report", color: "#D97706", weight: 1.3, status: "operativo", note: "Relazioni ordinate, manuali SOP, gestione allegati multi-foto e pacchetti ZIP." },
              { shortLabel: "C.I.I.E./Leg.", title: "C.I.I.E. & Report Legali", color: "#B45309", weight: 1.0, status: "upgrading", note: "Approfondimento su incarichi elementari (C.I.I.E.) e standard di reportistica legale." },
            ],
          },
          {
            id: "osservazione-servizio",
            title: "Osservazione & Servizio",
            shortLabel: "Osservazione",
            color: "#C2410C",
            weight: 1.2,
            status: "operativo",
            tags: ["Ascolto Attivo", "Discrezione", "Base AVES Venaria"],
            description:
              "Capacità di osservazione e lettura dei contesti umani maturata sul campo, affiancata dal servizio militare presso la base elicotteristica AVES.",
            highlights: [
              "Vent'anni a contatto col pubblico: ascolto attivo, attenzione ai dettagli e discrezione.",
              "Servizio militare (34° Gruppo Squadroni AVES 'Toro', Venaria Reale): sicurezza al volo, operatore e controllo sistemi antincendio, accessi pista e servizi di guardia.",
            ],
            leaves: [
              { shortLabel: "Pubblico", title: "Osservazione & Contesti Umani", color: "#C2410C", weight: 1.4, status: "operativo", note: "Lettura silenziosa delle dinamiche interpersonali, memoria dettagli e lucidità." },
              { shortLabel: "Base AVES", title: "Servizio Militare (Venaria)", color: "#9A3412", weight: 0.9, status: "operativo", note: "Base elicotteristica 34° AVES: sicurezza al volo, operatore antincendio, accessi pista e guardia." },
            ],
          },
          {
            id: "mobilita-disponibilita",
            title: "Mobilità & Disponibilità",
            shortLabel: "Mobilità",
            color: "#9A3412",
            weight: 1.25,
            status: "operativo",
            tags: ["Patente A e B", "Automunito", "Trasferte IT/Estero", "Orari Flessibili"],
            description:
              "Piena autonomia negli spostamenti, base su Torino e cintura, lavoro da remoto e disponibilità a trasferte e orari molto flessibili.",
            highlights: [
              "Patente A e Patente B, automunito, ottima conoscenza della viabilità torinese.",
              "Disponibile per lavoro in sede (Torino/cintura), da remoto e trasferte nazionali e internazionali.",
              "Orari molto flessibili senza rigidità.",
            ],
            leaves: [
              { shortLabel: "Patenti A/B", title: "Patente A & B · Automunito", color: "#9A3412", weight: 1.3, status: "operativo", note: "Piena autonomia di guida su Torino e provincia." },
              { shortLabel: "Trasferte", title: "Trasferte & Orari Flessibili", color: "#B45309", weight: 1.4, status: "operativo", note: "Disponibilità a trasferte nazionali/internazionali, lavoro remoto e orari molto flessibili." },
            ],
          },
        ],
      },
      {
        id: "formazione-lingue",
        title: "Formazione & Lingue",
        shortLabel: "Formazione",
        color: "#15803D",
        weight: 1.2,
        status: "operativo",
        summary:
          "Titoli di studio, certificazione Cambridge PET, certificati LinkedIn Learning & Alison, docenza ICT istituzionale e studio normativo.",
        children: [
          {
            id: "titoli-lingue",
            title: "Titoli & Lingua Inglese",
            shortLabel: "Titoli/Inglese",
            color: "#15803D",
            weight: 1.35,
            status: "operativo",
            tags: ["Cambridge PET (Merit)", "Maturità Scientifica", "TSM CSEA"],
            description:
              "Formazione scientifica e multimediale unita a certificazione internazionale di lingua inglese per documentazione tecnica.",
            highlights: [
              "Inglese: University of Cambridge PET — Level 2, Pass with Merit (B1+ consolidato).",
              "Qualifica Tecnico dei Sistemi Multimediali (TSM) — CSEA Torino.",
              "Diploma di Maturità Scientifica — Liceo Statale 'Augusto Monti'.",
            ],
            leaves: [
              { shortLabel: "Inglese PET", title: "Cambridge PET (Pass with Merit)", color: "#15803D", weight: 1.4, status: "operativo", note: "Livello B1+ consolidato; lettura fluida di documentazione IT, AI e OSINT." },
              { shortLabel: "Titoli", title: "Scientifico & TSM (CSEA)", color: "#166534", weight: 1.3, status: "operativo", note: "Diploma di Maturità Scientifica ('A. Monti') + Tecnico Sistemi Multimediali (CSEA Torino)." },
            ],
          },
          {
            id: "certificazioni-corsi",
            title: "Corsi & Certificazioni",
            shortLabel: "Certificati",
            color: "#16A34A",
            weight: 1.4,
            status: "operativo",
            tags: ["LinkedIn Learning", "Alison", "IT Service Desk", "AI Marketing", "Supply Chain"],
            description:
              "Aggiornamento continuo certificato su IT Service Management, AI per il Marketing, Logistica/Supply Chain e Problem Solving clienti.",
            highlights: [
              "IT & AI Marketing (LinkedIn): IT Service Desk: Service Management · Marketing Tools: How to Leverage AI Tools to Transform Your Marketing · Marketing Communications.",
              "Logistica & Operazioni (LinkedIn): Supply Chain Beyond the Basics (Information Systems) · Understanding Logistics.",
              "Clienti & Management: Assistenza clienti: problem solving e risoluzione dei problemi (LinkedIn) · Hospitality Management Studies — F&B Services (Alison).",
            ],
            leaves: [
              { shortLabel: "IT & AI Mkt", title: "IT Service Desk & AI Marketing", color: "#16A34A", weight: 1.4, status: "operativo", note: "Certificati LinkedIn: IT Service Desk Management, AI Tools per il Marketing, Marketing Communications." },
              { shortLabel: "Supply Chain", title: "Logistica & Supply Chain", color: "#15803D", weight: 1.2, status: "operativo", note: "Certificati LinkedIn: Supply Chain Information Systems e Understanding Logistics." },
              { shortLabel: "Clienti/Hosp.", title: "Problem Solving & Management", color: "#166534", weight: 1.1, status: "operativo", note: "Assistenza clienti & Problem Solving (LinkedIn) + Hospitality Management Studies (Alison)." },
            ],
          },
          {
            id: "docenza-qa",
            title: "Docenza ICT & QA",
            shortLabel: "Docenza/QA",
            color: "#166534",
            weight: 1.2,
            status: "operativo",
            tags: ["Trust Torino", "Regione Piemonte", "ITC ILO ONU", "Emondo.com"],
            description:
              "Esperienza formativa per enti istituzionali e controllo qualità web, a garanzia di chiarezza espositiva e rigore metodico.",
            highlights: [
              "Formatore ICT e coordinatore corsi (Trust Torino) per Regione Piemonte e ITC ILO ONU.",
              "Web Master Senior & QA Tester (Emondo.com PLC, Torino): testing funzionale e segnalazione anomalie.",
            ],
            leaves: [
              { shortLabel: "Docenza ICT", title: "Regione Piemonte & ITC ILO ONU", color: "#166534", weight: 1.3, status: "operativo", note: "Progettazione e docenza corsi ICT/web per enti pubblici e internazionali." },
              { shortLabel: "QA Testing", title: "QA & Bug Hunting (Emondo)", color: "#15803D", weight: 1.1, status: "operativo", note: "Testing funzionale front-end, segnalazione metodica anomalie e stesura guide SOP." },
            ],
          },
          {
            id: "studio-normativo",
            title: "Studio Normativo",
            shortLabel: "Normativa",
            color: "#14532D",
            weight: 1.05,
            status: "upgrading",
            tags: ["T.U.L.P.S. Art. 134/139", "D.M. 269/2010", "GDPR"],
            description:
              "Approfondimento disciplinare della normativa sulla protezione dati e sulle investigazioni private in Italia.",
            highlights: [
              "T.U.L.P.S. (Art. 134 e Art. 139): licenze prefettizie, segreto professionale e obblighi verso la P.S.",
              "D.M. 269/2010 (art. 5 c.1) e GDPR (Reg. UE 2016/679).",
            ],
            leaves: [
              { shortLabel: "T.U.L.P.S.", title: "Art. 134 & 139 T.U.L.P.S.", color: "#14532D", weight: 1.1, status: "upgrading", note: "Quadro normativo degli istituti investigativi, segreto professionale e collaborazione P.S." },
              { shortLabel: "DM269/GDPR", title: "D.M. 269/2010 & GDPR", color: "#15803D", weight: 1.1, status: "upgrading", note: "Disciplina collaboratori C.I.I.E., privacy-by-design e liceità raccolta dati." },
            ],
          },
        ],
      },
      {
        id: "cultura-hobby",
        title: "Cultura & Hobby",
        shortLabel: "Cultura",
        color: "#86198F",
        weight: 1.1,
        status: "operativo",
        summary:
          "Il lato personale e culturale: filosofia e gialli classici, cinema, canali YouTube di divulgazione e passioni pratiche.",
        children: [
          {
            id: "autori-libri",
            title: "Autori & Libri Preferiti",
            shortLabel: "Autori",
            color: "#9D174D",
            weight: 1.3,
            status: "operativo",
            tags: ["Platone", "Conan Doyle", "Agatha Christie", "Edgar Allan Poe", "Jane Austen"],
            description:
              "Dal rigore del dialogo socratico alla deduzione investigativa, al gotico psicologico fino alla fine osservazione sociale.",
            highlights: [
              "Platone (Apologia di Socrate, Critone, Fedone, Convito).",
              "Arthur Conan Doyle, Agatha Christie, Edgar Allan Poe e Jane Austen.",
            ],
            leaves: [
              { shortLabel: "Platone", title: "Platone", color: "#9D174D", weight: 1.2, status: "operativo", note: "Apologia di Socrate, Critone, Fedone e il Convito: dialogo critico e ricerca della chiarezza." },
              { shortLabel: "Conan Doyle", title: "Arthur Conan Doyle", color: "#86198F", weight: 1.1, status: "operativo", note: "Metodo deduttivo, attenzione ai minimi dettagli e logica analitica." },
              { shortLabel: "A. Christie", title: "Agatha Christie", color: "#7E22CE", weight: 1.1, status: "operativo", note: "Psicologia dei personaggi, coerenza degli indizi e rigore narrativo." },
              { shortLabel: "E. A. Poe", title: "Edgar Allan Poe", color: "#6B21A8", weight: 1.1, status: "operativo", note: "Atmosfera, intuizione raziocinante e origini del racconto investigativo moderno." },
              { shortLabel: "Jane Austen", title: "Jane Austen", color: "#A21CAF", weight: 1.1, status: "operativo", note: "Osservazione acuta delle dinamiche sociali, ironia elegante e lettura dei caratteri." },
            ],
          },
          {
            id: "film-preferiti",
            title: "Film Preferiti",
            shortLabel: "Cinema",
            color: "#7E22CE",
            weight: 1.3,
            status: "operativo",
            tags: ["Frankenstein Junior", "Matrix", "007", "Dracula", "Pulp Fiction"],
            description:
              "Ironia intelligente, visioni tecnologiche, spionaggio classico, cinema gotico e grande scrittura cinematografica.",
            highlights: [
              "Frankenstein Junior, Matrix, 007, Dracula di Bram Stoker e Pulp Fiction.",
            ],
            leaves: [
              { shortLabel: "Frankenstein", title: "Frankenstein Junior", color: "#7E22CE", weight: 1.1, status: "operativo", note: "Ironia brillante, leggerezza e tempi comici perfetti." },
              { shortLabel: "Matrix", title: "Matrix", color: "#6B21A8", weight: 1.1, status: "operativo", note: "Tecnologia, realtà simulata e sguardo critico sui sistemi." },
              { shortLabel: "007", title: "007", color: "#9D174D", weight: 1.1, status: "operativo", note: "Eleganza operativa, investigazione e tecnologia applicata." },
              { shortLabel: "Dracula", title: "Dracula di Bram Stoker", color: "#86198F", weight: 1.1, status: "operativo", note: "Estetica gotica, atmosfera e struttura epistolare/documentale." },
              { shortLabel: "Pulp Fiction", title: "Pulp Fiction", color: "#581C87", weight: 1.1, status: "operativo", note: "Dialoghi memorabili, montaggio non lineare e ritmo narrativo." },
            ],
          },
          {
            id: "youtuber-canali",
            title: "YouTuber & Divulgazione",
            shortLabel: "YouTube",
            color: "#86198F",
            weight: 1.2,
            status: "operativo",
            tags: ["Avv. Angelo Greco", "Caos la Leggenda", "Ingegneria Italia", "Chef Stefano Barbato"],
            description:
              "Canali seguiti per divulgazione giuridica, ingegneristica, intrattenimento e tecnica culinaria (con link diretto alla ricerca YouTube).",
            highlights: [
              "Avvocato Angelo Greco, Caos la Leggenda, Ingegneria Italia, Chef Stefano Barbato.",
            ],
            leaves: [
              { shortLabel: "Avv. Greco", title: "Avvocato Angelo Greco", color: "#86198F", weight: 1.1, status: "operativo", note: "Divulgazione chiara su diritto italiano, privacy e casi legali concreti.", link: { label: "Cerca su YouTube ↗", href: "https://www.youtube.com/results?search_query=Avvocato+Angelo+Greco" } },
              { shortLabel: "Ingegneria", title: "Ingegneria Italia", color: "#7E22CE", weight: 1.1, status: "operativo", note: "Tecnologia, sistemi complessi e curiosità ingegneristiche.", link: { label: "Cerca su YouTube ↗", href: "https://www.youtube.com/results?search_query=Ingegneria+Italia" } },
              { shortLabel: "Caos", title: "Caos la Leggenda", color: "#9D174D", weight: 1.1, status: "operativo", note: "Intrattenimento, analisi e cultura digitale.", link: { label: "Cerca su YouTube ↗", href: "https://www.youtube.com/results?search_query=Caos+la+Leggenda" } },
              { shortLabel: "Chef Barbato", title: "Chef Stefano Barbato", color: "#6B21A8", weight: 1.1, status: "operativo", note: "Tecnica culinaria spiegata con chiarezza, metodo e passione.", link: { label: "Cerca su YouTube ↗", href: "https://www.youtube.com/results?search_query=Chef+Stefano+Barbato" } },
            ],
          },
          {
            id: "hobby-passioni",
            title: "Hobby & Passioni",
            shortLabel: "Hobby",
            color: "#581C87",
            weight: 1.1,
            status: "operativo",
            tags: ["Nautica", "Giardinaggio", "Cucina"],
            description:
              "Passioni concrete che allenano orientamento, pazienza, cura dei dettagli e senso pratico.",
            highlights: [
              "Nautica (da cui nasce l'app didattica Nautikos), Giardinaggio e Cucina.",
            ],
            leaves: [
              { shortLabel: "Nautica", title: "Nautica", color: "#581C87", weight: 1.2, status: "operativo", note: "Orientamento, cartografia e mare — passione che ha ispirato l'App Nautikos." },
              { shortLabel: "Giardinaggio", title: "Giardinaggio", color: "#7E22CE", weight: 1.0, status: "operativo", note: "Osservazione paziente dei cicli naturali e cura costante." },
              { shortLabel: "Cucina", title: "Cucina", color: "#9D174D", weight: 1.0, status: "operativo", note: "Tecnica, gestione dei tempi e piacere della condivisione." },
            ],
          },
        ],
      },
    ],
  },

  settori: {
    id: "settori",
    label: "02 // Per Settore",
    intro:
      "Stessi dati riorganizzati per obiettivo: scegli il settore che ti interessa per raccogliere subito competenze, certificati ed esperienze pertinenti.",
    areas: [
      {
        id: "settore-investigazione",
        title: "Settore Investigativo",
        shortLabel: "Investigazione",
        color: "#0F766E",
        weight: 1.3,
        status: "upgrading",
        summary:
          "Software forensics/OSINT, ordine dei report, dispositivi/GPS, osservazione delle persone e studio normativo.",
        children: [
          {
            id: "inv-forensics",
            title: "Forensics, EXIF & OSINT",
            shortLabel: "Forensics",
            color: "#0F766E",
            weight: 1.3,
            status: "upgrading",
            tags: ["ExifTool", "Autopsy", "SHA-256", "ELA", "CSI Linux", "Sherlock/Maigret"],
            description: "Verifica immagini, metadati EXIF/GPS, hash SHA-256, filtro ELA e comprensione logica di Autopsy e distro Linux OSINT.",
            highlights: ["Demo live nel Tool 01 (Foto 3 originale vs Foto 4 alterata AI)."],
            cta: { label: "Apri EXIF & ELA →", href: "../exif-inspector/index.html#confronto" },
            leaves: [
              { shortLabel: "EXIF/ELA", title: "ExifTool, SHA-256 & ELA", color: "#0F766E", weight: 1.3, status: "operativo", note: "Estrazione metadati, verifica impronte crittografiche e mappa visiva ELA." },
              { shortLabel: "Autopsy/OSINT", title: "Autopsy, Sherlock & Distro", color: "#0D9488", weight: 1.1, status: "upgrading", note: "Logica operativa di Autopsy, Sherlock, Maigret e distro CSI Linux / CAINE / Kali." },
              { shortLabel: "GPS/Sensori", title: "QGIS, GPS & Dispositivi", color: "#115E59", weight: 1.2, status: "operativo", note: "QGIS, OpenStreetMap, tracker GPS e conoscenza base telecamere IP." },
            ],
          },
          {
            id: "inv-report",
            title: "Reportistica & Archivi",
            shortLabel: "Reportistica",
            color: "#0D9488",
            weight: 1.3,
            status: "operativo",
            tags: ["Cronologia", "Sidecar .txt", "PDF", "ZIP", "Report Legali"],
            description: "Relazioni cronologiche ordinate con allegati multi-foto, tracciato GPS e pacchetti ZIP verificabili.",
            highlights: ["Tool 02 con importazione automatica da cartella foto + file .txt."],
            cta: { label: "Apri Report Builder →", href: "../report-builder/index.html" },
            leaves: [
              { shortLabel: "Sidecar .txt", title: "Automazione Cartella + .txt", color: "#0D9488", weight: 1.3, status: "operativo", note: "Compilazione automatica cronologia preservando l'integrità dei file originali." },
              { shortLabel: "PDF & ZIP", title: "Tracciato GPS, PDF & ZIP", color: "#0F766E", weight: 1.3, status: "operativo", note: "Mappa schematica GPS offline (Haversine) + export ZIP con SHA256SUMS.txt." },
              { shortLabel: "Report Legali", title: "Standard Legali & C.I.I.E.", color: "#115E59", weight: 1.0, status: "upgrading", note: "Approfondimento pratico sui requisiti probatori e sugli incarichi C.I.I.E." },
            ],
          },
          {
            id: "inv-osservazione",
            title: "Osservazione & Mobilità",
            shortLabel: "Campo & Mob.",
            color: "#B45309",
            weight: 1.25,
            status: "operativo",
            tags: ["Pubblico", "Base AVES", "Patenti A/B", "Trasferte"],
            description: "Osservazione maturata tra il pubblico, servizio militare AVES e massima flessibilità di spostamento.",
            highlights: ["Patenti A e B, automunito, trasferte nazionali/internazionali e orari molto flessibili."],
            leaves: [
              { shortLabel: "Persone", title: "Osservazione Silenziosa", color: "#B45309", weight: 1.4, status: "operativo", note: "Vent'anni a contatto con il pubblico: ascolto attivo, dettagli e discrezione." },
              { shortLabel: "Base AVES", title: "Servizio Militare (Venaria)", color: "#C2410C", weight: 0.9, status: "operativo", note: "Sicurezza al volo, operatore antincendio, controllo accessi pista e guardia." },
              { shortLabel: "Mobilità", title: "Patenti A/B & Trasferte", color: "#9A3412", weight: 1.3, status: "operativo", note: "Automunito, Torino/cintura, trasferte Italia/estero e orari molto flessibili." },
            ],
          },
          {
            id: "inv-normativa",
            title: "Normativa & Sicurezza",
            shortLabel: "Normativa",
            color: "#115E59",
            weight: 1.1,
            status: "upgrading",
            tags: ["T.U.L.P.S. 134/139", "D.M. 269/2010", "GDPR", "VeraCrypt"],
            description: "Studio disciplinare della normativa investigativa e protezione dati con cifratura e VM isolate.",
            highlights: ["Art. 134/139 T.U.L.P.S., D.M. 269/2010, GDPR, VeraCrypt, KeePassXC, VM/Docker."],
            leaves: [
              { shortLabel: "T.U.L.P.S.", title: "Art. 134/139 & D.M. 269", color: "#115E59", weight: 1.1, status: "upgrading", note: "Licenze prefettizie, segreto professionale, C.I.I.E. e compliance GDPR." },
              { shortLabel: "OPSEC/VM", title: "Cifratura & Ambienti Isolati", color: "#0F766E", weight: 1.2, status: "operativo", note: "VeraCrypt, KeePassXC, VirtualBox, VMware e Docker per lavorare in sicurezza." },
            ],
          },
        ],
      },
      {
        id: "settore-web-tech",
        title: "Web, IT, IoT & AI",
        shortLabel: "Tech & AI",
        color: "#1D4ED8",
        weight: 1.45,
        status: "operativo",
        summary: "Sviluppo web, AI-Assisted Dev (Antigravity, Gemini), App Nautikos, IoT/Shelly, Docker e certificati IT/AI Marketing.",
        children: [
          {
            id: "tech-siti-seo",
            title: "Web, CMS & AI Marketing",
            shortLabel: "Web & SEO",
            color: "#1D4ED8",
            weight: 1.4,
            status: "operativo",
            tags: ["HTML/CSS/JS", "WordPress", "SEO/GEO", "AI Marketing (LinkedIn)"],
            description: "Siti leggeri, SEO/GEO, manutenzione WordPress/hosting e formazione certificata su AI Tools per il Marketing.",
            highlights: ["Certificati LinkedIn su AI Marketing Tools, Marketing Communications e IT Service Desk."],
            leaves: [
              { shortLabel: "Web Core", title: "HTML5, CSS3, JS & WordPress", color: "#1D4ED8", weight: 1.5, status: "operativo", note: "Interfacce responsive, micro-app Vanilla JS, gestione CMS e cPanel/DNS/SSL." },
              { shortLabel: "SEO/GEO", title: "SEO Tecnico & AI Marketing", color: "#2563EB", weight: 1.3, status: "upgrading", note: "JSON-LD, llms.txt, performance e certificazioni LinkedIn su AI per il Marketing." },
            ],
          },
          {
            id: "tech-app-ai",
            title: "App & Agenti AI",
            shortLabel: "App & AI",
            color: "#4338CA",
            weight: 1.45,
            status: "operativo",
            tags: ["App Nautikos", "Antigravity", "Python AI", "Google AI Studio"],
            description: "Realizzazione di app reali (Nautikos, Dossier) e script Python governando agenti AI in VS Code.",
            highlights: ["Antigravity + VS Code quotidiani, skill AI versionate, Python CLI e OCR."],
            leaves: [
              { shortLabel: "App Nautikos", title: "App Nautikos (Didattica)", color: "#4338CA", weight: 1.5, status: "operativo", note: "Simulazione di carteggio grafico nautico a scopo didattico (Web/Flutter + JSON/OCR)." },
              { shortLabel: "Agenti/Python", title: "Antigravity, Python & n8n", color: "#4F46E5", weight: 1.4, status: "operativo", note: "Script locali, agenti AI, audit_site.py ed esplorazione di Claude Code e n8n." },
            ],
          },
          {
            id: "tech-iot-docker",
            title: "IoT, Reti & Docker",
            shortLabel: "IoT & Docker",
            color: "#0284C7",
            weight: 1.25,
            status: "operativo",
            tags: ["Smart Home", "Shelly", "Arduino/RPi", "Docker", "VM"],
            description: "Domotica, sensori, basi di Arduino/Raspberry Pi, reti Wi-Fi e virtualizzazione con VM e Docker.",
            highlights: ["Shelly, dispositivi smart, VirtualBox, VMware e container Docker."],
            leaves: [
              { shortLabel: "IoT/Shelly", title: "Domotica, Shelly & Arduino", color: "#0284C7", weight: 1.4, status: "operativo", note: "Smart Home, sensori, moduli Shelly e basi concrete su Arduino/Raspberry Pi." },
              { shortLabel: "VM/Docker", title: "VirtualBox, VMware & Docker", color: "#0369A1", weight: 1.3, status: "operativo", note: "Container e macchine virtuali per ambienti di test e sviluppo puliti." },
            ],
          },
        ],
      },
      {
        id: "settore-ufficio",
        title: "Ufficio, ERP & Docenza",
        shortLabel: "Ufficio",
        color: "#B45309",
        weight: 1.25,
        status: "operativo",
        summary: "Organizzazione operativa, ERP, logistica/supply chain certificata, problem solving clienti e docenza ICT.",
        children: [
          {
            id: "uff-gestione",
            title: "Gestione, ERP & Supply Chain",
            shortLabel: "ERP & Flussi",
            color: "#B45309",
            weight: 1.4,
            status: "operativo",
            tags: ["Office/GWS", "ERP", "Supply Chain (LinkedIn)", "Logistics"],
            description: "Gestione strutture complesse, ERP, suite Office/Google Workspace e certificazioni su Supply Chain e Logistica.",
            highlights: ["Certificati LinkedIn: Supply Chain Information Systems, Understanding Logistics, Problem Solving."],
            leaves: [
              { shortLabel: "Office/ERP", title: "Suite Ufficio & ERP", color: "#B45309", weight: 1.5, status: "operativo", note: "Office, LibreOffice, Google Workspace, software gestionali/ERP e Obsidian." },
              { shortLabel: "Logistica", title: "Supply Chain & Gestione", color: "#D97706", weight: 1.3, status: "operativo", note: "Direzione flussi/fornitori + certificati LinkedIn su Supply Chain e Logistica." },
            ],
          },
          {
            id: "uff-docenza",
            title: "Docenza ICT & Service Desk",
            shortLabel: "Docenza/ITSM",
            color: "#15803D",
            weight: 1.2,
            status: "operativo",
            tags: ["Regione Piemonte", "ITC ILO ONU", "IT Service Desk", "SOP"],
            description: "Formazione istituzionale, manuali SOP e certificazione IT Service Desk Management.",
            highlights: ["Docenze Trust Torino (Regione Piemonte, ITC ILO ONU) + IT Service Desk (LinkedIn)."],
            leaves: [
              { shortLabel: "Docenza", title: "Corsi Istituzionali & SOP", color: "#15803D", weight: 1.3, status: "operativo", note: "Chiarezza espositiva e manuali operativi per enti pubblici e team." },
              { shortLabel: "Service Desk", title: "IT Service Management", color: "#166534", weight: 1.2, status: "operativo", note: "Certificato LinkedIn IT Service Desk + Assistenza clienti e problem solving." },
            ],
          },
        ],
      },
      {
        id: "settore-cultura",
        title: "Cultura, Lingue & Hobby",
        shortLabel: "Cultura",
        color: "#86198F",
        weight: 1.1,
        status: "operativo",
        summary: "Inglese Cambridge PET, 5 autori, 5 film, 4 canali YouTube seguiti e passioni pratiche.",
        children: [
          {
            id: "pers-libri-film",
            title: "Autori & Cinema",
            shortLabel: "Libri & Film",
            color: "#9D174D",
            weight: 1.3,
            status: "operativo",
            tags: ["Platone", "Conan Doyle", "Christie", "Poe", "Austen", "Matrix", "Pulp Fiction"],
            description: "Filosofia, gialli, gotico, osservazione sociale e 5 film cult.",
            highlights: [
              "Autori: Platone, Arthur Conan Doyle, Agatha Christie, Edgar Allan Poe, Jane Austen.",
              "Film: Frankenstein Junior, Matrix, 007, Dracula di Bram Stoker, Pulp Fiction.",
            ],
            leaves: [
              { shortLabel: "5 Autori", title: "Platone, Doyle, Christie, Poe, Austen", color: "#9D174D", weight: 1.2, status: "operativo", note: "Dialogo socratico, deduzione investigativa, gotico e ironia sociale." },
              { shortLabel: "5 Film", title: "Frankenstein Jr, Matrix, 007, Dracula, Pulp", color: "#7E22CE", weight: 1.2, status: "operativo", note: "Ironia, tecnologia, spionaggio, atmosfera gotica e grande scrittura." },
            ],
          },
          {
            id: "pers-youtube-hobby",
            title: "YouTube, Lingue & Hobby",
            shortLabel: "YouTube/Hobby",
            color: "#86198F",
            weight: 1.2,
            status: "operativo",
            tags: ["Cambridge PET", "Angelo Greco", "Ingegneria Italia", "Nautica", "Cucina"],
            description: "Divulgazione YouTube, inglese certificato e hobby pratici.",
            highlights: [
              "YouTuber: Avv. Angelo Greco, Caos la Leggenda, Ingegneria Italia, Chef Stefano Barbato.",
              "Hobby: Nautica, Giardinaggio, Cucina · Inglese: Cambridge PET (Merit).",
            ],
            leaves: [
              { shortLabel: "YouTube", title: "4 Canali YouTube Seguiti", color: "#86198F", weight: 1.2, status: "operativo", note: "Avv. Angelo Greco, Caos la Leggenda, Ingegneria Italia, Chef Stefano Barbato." },
              { shortLabel: "Hobby/PET", title: "Nautica, Orto, Cucina & PET", color: "#581C87", weight: 1.2, status: "operativo", note: "Passioni concrete + certificazione Inglese Cambridge PET (Pass with Merit)." },
            ],
          },
        ],
      },
    ],
  },
};
