/**
 * lens-data.js — Dataset definitivo a 3 livelli per "Dossier Lens".
 * Basato sulla Matrice Master approvata in docs/07-mappa-contenuti-lens.md:
 * - Vista 01: 6 spicchi di Livello 1 (Sviluppo & Software, Sistemi/HW/IoT, AI, Operatività & Mobilità, Formazione & Lingue, Cultura & Hobby)
 * - Vista 02: 4 settori di interesse interconnessi (Investigativo, Web & App, Ufficio & Metodo, Cultura & Hobby)
 * - Ogni spicchio supporta: weight (ampiezza proporzionale sobria), status ("operativo" | "upgrading"), link opzionale.
 */

const CULTURE_MEDIA = {
  dante: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Portrait_de_Dante.jpg/250px-Portrait_de_Dante.jpg",
    imageAlt: "Ritratto di Dante Alighieri (Botticelli)",
    icon: "laurel",
    quote: "«Fatti non foste a viver come bruti, ma per seguir virtute e canoscenza.»",
    quoteBy: "Dante Alighieri · Inferno, Canto XXVI",
    link: { label: "Approfondisci su Wikipedia ↗", href: "https://it.wikipedia.org/wiki/Dante_Alighieri" },
  },
  platone: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Plato_Silanion_Musei_Capitolini_MC1377.png/250px-Plato_Silanion_Musei_Capitolini_MC1377.png",
    imageAlt: "Busto di Platone (Musei Capitolini)",
    icon: "column",
    quote: "«Una vita senza ricerca non è degna di essere vissuta.»",
    quoteBy: "Socrate · Apologia di Socrate (Platone)",
    link: { label: "Approfondisci su Wikipedia ↗", href: "https://it.wikipedia.org/wiki/Platone" },
  },
  doyle: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Arthur_Conan_Doyle_by_Walter_Benington%2C_1914.png/250px-Arthur_Conan_Doyle_by_Walter_Benington%2C_1914.png",
    imageAlt: "Ritratto di Arthur Conan Doyle (1914)",
    icon: "lens",
    quote: "«Eliminato l'impossibile, ciò che resta, per quanto improbabile, deve essere la verità.»",
    quoteBy: "Sherlock Holmes · Arthur Conan Doyle",
    link: { label: "Approfondisci su Wikipedia ↗", href: "https://it.wikipedia.org/wiki/Arthur_Conan_Doyle" },
  },
  christie: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Agatha_Christie_in_Nederland_%28detectiveschrijfster%29%2C_bij_aankomst_op_Schiphol_me%2C_Bestanddeelnr_916-8898_%28cropped%29.jpg/250px-Agatha_Christie_in_Nederland_%28detectiveschrijfster%29%2C_bij_aankomst_op_Schiphol_me%2C_Bestanddeelnr_916-8898_%28cropped%29.jpg",
    imageAlt: "Ritratto di Agatha Christie",
    icon: "key",
    quote: "«Ordine e metodo: le piccole cellule grigie fanno il resto.»",
    quoteBy: "Hercule Poirot · Agatha Christie",
    link: { label: "Approfondisci su Wikipedia ↗", href: "https://it.wikipedia.org/wiki/Agatha_Christie" },
  },
  poe: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Edgar_Allan_Poe%2C_circa_1849%2C_restored%2C_squared_off.jpg/250px-Edgar_Allan_Poe%2C_circa_1849%2C_restored%2C_squared_off.jpg",
    imageAlt: "Dagherrotipo di Edgar Allan Poe (1849)",
    icon: "raven",
    quote: "«Disse il Corvo: \"Mai più\".»",
    quoteBy: "Edgar Allan Poe · Il Corvo",
    link: { label: "Approfondisci su Wikipedia ↗", href: "https://it.wikipedia.org/wiki/Edgar_Allan_Poe" },
  },
  austen: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/CassandraAusten-JaneAusten%28c.1810%29_hires.jpg/250px-CassandraAusten-JaneAusten%28c.1810%29_hires.jpg",
    imageAlt: "Ritratto di Jane Austen (Cassandra Austen)",
    icon: "quill",
    quote: "«È una verità universalmente riconosciuta...»",
    quoteBy: "Jane Austen · Orgoglio e Pregiudizio",
    link: { label: "Approfondisci su Wikipedia ↗", href: "https://it.wikipedia.org/wiki/Jane_Austen" },
  },
  matrix: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Keanu_Reeves_at_TIFF_2025_02_%28Cropped%29.jpg/250px-Keanu_Reeves_at_TIFF_2025_02_%28Cropped%29.jpg",
    imageAlt: "Keanu Reeves (Neo in Matrix)",
    icon: "matrix",
    quote: "«C'è una differenza tra conoscere il sentiero e percorrerlo.»",
    quoteBy: "Matrix · Neo (Keanu Reeves)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=Matrix+scene+iconiche+italiano" },
  },
  startrek_film: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Patrick_Stewart_1999_%28retouch%29.jpg/250px-Patrick_Stewart_1999_%28retouch%29.jpg",
    imageAlt: "Patrick Stewart (Cap. Jean-Luc Picard)",
    icon: "delta",
    quote: "«Lunga vita e prosperità.»",
    quoteBy: "Star Trek · Cap. Picard (Patrick Stewart)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=Star+Trek+Capitano+Picard+italiano" },
  },
  starwars: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Mark_Hamill_at_Fan_Expo_Anaheim_2026-1_%283x4_cropped%29.jpg/250px-Mark_Hamill_at_Fan_Expo_Anaheim_2026-1_%283x4_cropped%29.jpg",
    imageAlt: "Mark Hamill (Luke Skywalker)",
    icon: "saber",
    quote: "«Che la Forza sia con te.»",
    quoteBy: "Star Wars · Luke Skywalker (Mark Hamill)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=Star+Wars+scene+iconiche+italiano" },
  },
  bond007: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Sean_Connery_as_James_Bond_at_Switzerland_1964_%28two_thirds_crop%29.jpg/250px-Sean_Connery_as_James_Bond_at_Switzerland_1964_%28two_thirds_crop%29.jpg",
    imageAlt: "Sean Connery nei panni di James Bond (1964)",
    icon: "target",
    quote: "«Il mio nome è Bond. James Bond.»",
    quoteBy: "007 · James Bond (Sean Connery)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=007+James+Bond+scene+iconiche" },
  },
  holmes_rdj: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/RobertDowneyJr-byPhilipRomano7_%28cropped%29.jpg/250px-RobertDowneyJr-byPhilipRomano7_%28cropped%29.jpg",
    imageAlt: "Robert Downey Jr. (Sherlock Holmes)",
    icon: "lens",
    quote: "«I dati! Non posso fare mattoni senza argilla.»",
    quoteBy: "Sherlock Holmes (Robert Downey Jr.)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=Sherlock+Holmes+Robert+Downey+Jr+italiano" },
  },
  frankenstein: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Gene_Wilder_1970.JPG/250px-Gene_Wilder_1970.JPG",
    imageAlt: "Gene Wilder (Dr. Frederick Frankenstein)",
    icon: "goggles",
    quote: "«Si può fare!»",
    quoteBy: "Dr. Frederick Frankenstein (Gene Wilder)",
    link: { label: "Guarda «Si può fare!» su YouTube ↗", href: "https://www.youtube.com/results?search_query=Frankenstein+Junior+si+puo+fare+italiano" },
  },
  dracula: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Gary_Oldman_%2813925515511%29_%28cropped%29.jpg/250px-Gary_Oldman_%2813925515511%29_%28cropped%29.jpg",
    imageAlt: "Gary Oldman (Dracula di Bram Stoker)",
    icon: "bat",
    quote: "«Ho attraversato oceani di tempo per trovarti.»",
    quoteBy: "Conte Dracula (Gary Oldman)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=Dracula+di+Bram+Stoker+Gary+Oldman+italiano" },
  },
  pulpfiction: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/SamuelLJackson.jpg/250px-SamuelLJackson.jpg",
    imageAlt: "Samuel L. Jackson (Jules in Pulp Fiction)",
    icon: "briefcase",
    quote: "«Ezechiele 25:17...»",
    quoteBy: "Jules Winnfield (Samuel L. Jackson)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=Pulp+Fiction+scene+iconiche+italiano" },
  },
  startrek_tv: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Patrick_Stewart_1999_%28retouch%29.jpg/250px-Patrick_Stewart_1999_%28retouch%29.jpg",
    imageAlt: "Patrick Stewart (Cap. Jean-Luc Picard)",
    icon: "delta",
    quote: "«Energia.» (Make it so.)",
    quoteBy: "Cap. Jean-Luc Picard (Patrick Stewart)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=Star+Trek+The+Next+Generation+Picard+italiano" },
  },
  poirot: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/David_Suchet.jpg/250px-David_Suchet.jpg",
    imageAlt: "David Suchet (Hercule Poirot)",
    icon: "mustache",
    quote: "«Le piccole cellule grigie, mon ami.»",
    quoteBy: "Hercule Poirot (David Suchet)",
    link: { label: "Cerca episodi su YouTube ↗", href: "https://www.youtube.com/results?search_query=Poirot+David+Suchet+italiano" },
  },
  holmes_brett: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Portrait_of_Sherlock_Holmes_by_Sidney_Paget-Cropped.jpg/250px-Portrait_of_Sherlock_Holmes_by_Sidney_Paget-Cropped.jpg",
    imageAlt: "Sherlock Holmes (illustrazione classica Sidney Paget)",
    icon: "lens",
    quote: "«Il gioco è cominciato!»",
    quoteBy: "Sherlock Holmes (Jeremy Brett · ill. Sidney Paget)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=Sherlock+Holmes+Jeremy+Brett+italiano" },
  },
  elementary: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/MJK31291_Jonny_Lee_Miller_%28T2_Trainspotting%2C_Berlinale_2017%29.jpg/250px-MJK31291_Jonny_Lee_Miller_%28T2_Trainspotting%2C_Berlinale_2017%29.jpg",
    imageAlt: "Jonny Lee Miller (Sherlock in Elementary)",
    icon: "lens",
    quote: "«Osservare non è la stessa cosa che vedere.»",
    quoteBy: "Sherlock Holmes (Jonny Lee Miller · Elementary)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=Elementary+serie+tv+italiano" },
  },
  signora_giallo: {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Studio_publicity_Angela_Lansbury.jpg/250px-Studio_publicity_Angela_Lansbury.jpg",
    imageAlt: "Angela Lansbury (Jessica Fletcher)",
    icon: "typewriter",
    quote: "«Ogni dettaglio fuori posto racconta una storia.»",
    quoteBy: "Jessica Fletcher (Angela Lansbury)",
    link: { label: "Cerca scene su YouTube ↗", href: "https://www.youtube.com/results?search_query=La+Signora+in+Giallo+sigla+italiano" },
  },
};

export const LENS_PERSPECTIVES = {
  competenze: {
    id: "competenze",
    label: "01 // Aree Profilo",
    intro:
      "Esplora le aree del profilo: tocca uno spicchio per approfondire competenze, strumenti ed esperienze.",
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
              { shortLabel: "SEO & GEO", title: "SEO Tecnico & AI Search", color: "#0284C7", weight: 1.3, status: "upgrading", note: "Core Web Vitals, HTML semantico, JSON-LD Schema.org, robots.txt e llms.txt." },
              { shortLabel: "WP & PHP", title: "WordPress, PHP & Supporto Web", color: "#3B82F6", weight: 1.0, status: "operativo", note: "Gestione siti WordPress, manutenzione contenuti/sicurezza, supporto blog/mailing list e interventi mirati su PHP." },
              { shortLabel: "SQL DB", title: "MySQL, PostgreSQL, SQLite", color: "#1E3A8A", weight: 1.0, status: "operativo", note: "Fondamenti di modellazione relazionale e gestione query supportata da strumenti AI." },
            ],
          },
          {
            id: "app-webapp",
            title: "App, Web App & Python",
            shortLabel: "App & Python",
            color: "#0284C7",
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
              { shortLabel: "App Nautikos", title: "App Nautikos", color: "#1E3A8A", weight: 1.5, status: "operativo", note: "App complessa di simulazione di carteggio grafico nautico a scopo didattico (Web/Flutter + JSON/OCR)." },
              { shortLabel: "Dossier App", title: "Dossier & Micro-App", color: "#0284C7", weight: 1.5, status: "operativo", note: "Sito privacy-first + Tool EXIF/ELA, Report Builder con ZIP/GPS e Dossier Lens." },
              { shortLabel: "Python AI", title: "Python AI-Assisted", color: "#3B82F6", weight: 1.1, status: "upgrading", note: "Logica applicativa e script Python locali (audit, OCR, dati) creati via AI per lavorare senza spreco continuo di token AI." },
              { shortLabel: "Metodi App", title: "Flutter & Prototipi App", color: "#0369A1", weight: 0.9, status: "upgrading", note: "Metodi moderni di creazione app (Dart/Flutter, Web App, AI Studio) guidati da AI." },
            ],
          },
          {
            id: "ufficio-erp-grafica",
            title: "Ufficio, ERP & Grafica",
            shortLabel: "Ufficio & ERP",
            color: "#3B82F6",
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
              { shortLabel: "Office/GWS", title: "Office, LibreOffice & Second Brain", color: "#3B82F6", weight: 1.5, status: "operativo", note: "Microsoft Office, LibreOffice, Google Workspace, Obsidian e sistemi Second Brain assistiti da AI (Antigravity, Claude) con dashboard e riordino archivi." },
              { shortLabel: "ERP / CRM", title: "Gestionali, ERP & CRM (es. Odoo)", color: "#1E3A8A", weight: 1.4, status: "operativo", note: "Scelta proporzionata e uso pratico di gestionali, e-commerce (WordPress/WooCommerce), CRM ed ERP modulari come Odoo per clienti, magazzino e controllo." },
              { shortLabel: "Grafica", title: "Photoshop, Canva, Figma", color: "#0284C7", weight: 1.2, status: "operativo", note: "Photoshop e Canva operativi; conoscenze base/intermedie di Illustrator e Figma." },
              { shortLabel: "Audio/Video", title: "Media Base & AI", color: "#60A5FA", weight: 0.9, status: "upgrading", note: "Editing audio/video di base supportato da strumenti generativi AI." },
            ],
          },
          {
            id: "forensics-gis-osint",
            title: "Forensics, GIS & OSINT",
            shortLabel: "Forensics/GIS",
            color: "#1E3A8A",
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
              { shortLabel: "Exif/Autopsy", title: "ExifTool, Metadati PDF/Foto & ELA", color: "#1E3A8A", weight: 1.2, status: "upgrading", note: "Analisi metadati foto/PDF (ExifTool, MAT2), controllo date reali, duplicati e impronte SHA-256 (utile anche per studi professionali e archivi), ELA e logica Autopsy." },
              { shortLabel: "QGIS/Mappe", title: "QGIS & Cartografia", color: "#0284C7", weight: 1.2, status: "operativo", note: "Cartografia open source con QGIS, OpenStreetMap, Google Earth Pro e tracciati GPS." },
              { shortLabel: "OSINT Open", title: "OSINT Open Source", color: "#3B82F6", weight: 1.1, status: "upgrading", note: "Google Dorks, Sherlock, Maigret e framework open source su fonti pubbliche." },
              { shortLabel: "Linux OSINT", title: "Distro Linux Forensics", color: "#0369A1", weight: 1.0, status: "upgrading", note: "Comprensione logica di ambienti live dedicati: CSI Linux, Trace Labs OSINT VM, CAINE, Kali." },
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
            color: "#0891B2",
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
            title: "Cloud, Hosting & Virtual Machine",
            shortLabel: "Cloud & Hosting",
            color: "#134E4A",
            weight: 1.4,
            status: "operativo",
            tags: ["Gestione Hosting", "Google Cloud", "Aruba Cloud", "Google Drive", "VirtualBox / VMware", "Docker"],
            description:
              "Gestione completa di ambienti Hosting e Cloud (Google Cloud, Aruba Cloud, Google Drive, cPanel, DNS, SSL, Netlify) affiancata a Virtual Machine e Docker.",
            highlights: [
              "Gestione Hosting (domini, DNS, certificati SSL, backup, cPanel, Aruba Hosting, Netlify CI/CD).",
              "Sistemi Cloud: Google Drive, Google Cloud e Aruba per macchine e ambienti in cloud.",
              "Macchine virtuali locali (VirtualBox, VMware) e container Docker.",
            ],
            leaves: [
              { shortLabel: "Cloud/Aruba", title: "Google Cloud, Aruba & Drive", color: "#0F766E", weight: 1.4, status: "operativo", note: "Gestione sistemi cloud: Google Drive, Google Cloud e Aruba per macchine e ambienti in cloud." },
              { shortLabel: "Hosting Web", title: "Gestione Hosting, DNS & SSL", color: "#0D9488", weight: 1.35, status: "operativo", note: "Gestione completa di hosting web (Aruba, cPanel, Netlify), domini, DNS, SSL e backup." },
              { shortLabel: "VM & Docker", title: "VirtualBox, VMware & Docker", color: "#115E59", weight: 1.4, status: "operativo", note: "Macchine virtuali e container Docker per ambienti di test, sviluppo e distro OSINT isolati." },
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
          "Uso quotidiano di agenti AI in VS Code (Antigravity) per costruire app complesse, skill riutilizzabili, connessioni a sistemi esterni via MCP (Model Context Protocol — il protocollo che collega l'AI a database, file e tool aziendali) ed esplorazione automazioni.",
        children: [
          {
            id: "agenti-dev",
            title: "Agenti & AI-Assisted Dev",
            shortLabel: "Agenti AI",
            color: "#4338CA",
            weight: 1.5,
            status: "operativo",
            tags: ["Antigravity", "VS Code", "MCP (Model Context Protocol)", "AI Skills", "Claude Code"],
            description:
              "Governo strutturato di agenti AI in VS Code collegabili a strumenti, file e servizi esterni tramite MCP (Model Context Protocol) per progettare, documentare e realizzare app reali.",
            highlights: [
              "Antigravity in VS Code usato quotidianamente come ambiente principale, con skill versionate e connettori MCP verso strumenti esterni.",
              "Comprensione del protocollo MCP (Model Context Protocol) per far dialogare in sicurezza agenti AI con archivi, database e servizi.",
              "Studio delle logiche di Claude / Claude Code e architetture tipo second brain.",
            ],
            leaves: [
              { shortLabel: "Antigravity", title: "Antigravity & VS Code", color: "#4338CA", weight: 1.6, status: "operativo", note: "Uso quotidiano per costruire app (Nautikos), micro-app, sistemi Second Brain con report testuali/grafici, slide e dashboard su misura, e collegare strumenti d'ufficio (email, calendario, Outlook, file) tramite MCP." },
              { shortLabel: "AI Skills", title: "Skill AI & Docs-as-Code", color: "#4F46E5", weight: 1.4, status: "operativo", note: "Routine ripetibili in .agents/skills/, ADR, Git CI/CD e standard verificabili." },
              { shortLabel: "Claude", title: "Claude, Claude Code & MCP", color: "#6366F1", weight: 1.3, status: "operativo", note: "Utilizzo operativo di Claude / Claude Code, server MCP (connessione dell'AI a email, calendario, Outlook e archivi) e workflow evoluti." },
            ],
          },
          {
            id: "piattaforme-media-ai",
            title: "Piattaforme & Media AI",
            shortLabel: "Gemini/Claude",
            color: "#7C3AED",
            weight: 1.3,
            status: "operativo",
            tags: ["Google AI Studio", "Gemini", "Claude", "ChatGPT", "Nano Banana", "Google Flow"],
            description:
              "Utilizzo dei principali ecosistemi AI cloud (Gemini, Claude, ChatGPT) per analisi, prompting strutturato, prototipazione e contenuti multimediali.",
            highlights: [
              "Google AI Studio, Gemini, Claude e ChatGPT per analisi, codice e prototipi.",
              "Esperimenti su generatori immagini e video AI (Nano Banana, Google Flow/Labs).",
            ],
            leaves: [
              { shortLabel: "Gemini/AI St.", title: "Google AI Studio & Gemini", color: "#4F46E5", weight: 1.5, status: "operativo", note: "Prototipazione app, analisi documentale, prompting strutturato e integrazione con strumenti esterni (API / MCP)." },
              { shortLabel: "Claude", title: "Claude & Claude Code", color: "#7C3AED", weight: 1.3, status: "operativo", note: "Utilizzo operativo di Claude e Claude Code per analisi, scrittura tecnica e workflow." },
              { shortLabel: "ChatGPT", title: "ChatGPT & Prompting", color: "#312E81", weight: 1.1, status: "operativo", note: "Supporto rapido su sintesi, stesura testi e verifica logica." },
              { shortLabel: "Media AI", title: "Immagini, Audio & Video AI", color: "#6366F1", weight: 0.9, status: "upgrading", note: "Generazione di immagini, audio e video a supporto di siti web, presentazioni e materiali di comunicazione (Nano Banana, Google Flow)." },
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
            color: "#312E81",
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
            color: "#EA580C",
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
            color: "#D97706",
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
            color: "#7C2D12",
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
        flatGroups: true,
        summary:
          "Titoli di studio, certificazione Cambridge PET, certificati LinkedIn Learning & Alison, docenza ICT istituzionale e studio normativo.",
        children: [
          {
            id: "titoli-lingue",
            title: "Titoli & Lingua Inglese",
            shortLabel: "Titoli/Inglese",
            color: "#16A34A",
            weight: 1.35,
            status: "operativo",
            tags: ["IFTS Liv. IV (con lode)", "Politecnico TO / Pininfarina", "Cambridge PET (Merit)", "Maturità Scientifica"],
            description:
              "Specializzazione tecnica superiore IFTS in Telecomunicazioni e Sistemi Multimediali (conseguita con lode), maturità scientifica e certificazione Cambridge PET.",
            highlights: [
              "Specializzazione Tecnica Superiore (IFTS — Livello Europeo IV) in Operatore Telecomunicazioni, indirizzo Tecnico di Sistemi Multimediali — conseguita con lode (1.800 ore · Regione Piemonte · ITIS Pininfarina, Politecnico di Torino, CSEA, AMMA).",
              "Inglese: University of Cambridge — Preliminary English Test (PET, Level 2 — Pass with Merit), con alto livello di performance in Listening.",
              "Diploma di Maturità Scientifica — Liceo Scientifico Statale 'Augusto Monti'.",
            ],
            leaves: [
              { shortLabel: "Inglese PET", title: "Cambridge PET (Pass with Merit)", color: "#16A34A", weight: 1.4, status: "operativo", note: "University of Cambridge PET (Level 2 — Pass with Merit, alto livello in Listening): lettura fluida di documentazione IT, AI e tecnica." },
              { shortLabel: "Titoli", title: "IFTS Telecomunicazioni/TSM (con lode) & Scientifico", color: "#159644", weight: 1.4, status: "operativo", note: "Specializzazione Tecnica Superiore (Livello Europeo IV, 1.800 ore, con lode · ITIS Pininfarina, Politecnico di Torino, CSEA, AMMA) + Maturità Scientifica ('A. Monti')." },
            ],
          },
          {
            id: "certificazioni-corsi",
            title: "Corsi & Certificazioni",
            shortLabel: "Certificati",
            color: "#0E7490",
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
              { shortLabel: "IT & AI Mkt", title: "IT Service Desk & AI Marketing", color: "#0E7490", weight: 1.4, status: "operativo", note: "Certificati LinkedIn: IT Service Desk Management, AI Tools per il Marketing, Marketing Communications." },
              { shortLabel: "Supply Chain", title: "Logistica & Supply Chain", color: "#0C6A83", weight: 1.2, status: "operativo", note: "Certificati LinkedIn: Supply Chain Information Systems e Understanding Logistics." },
              { shortLabel: "Clienti/Hosp.", title: "Problem Solving & Management", color: "#0A6077", weight: 1.1, status: "operativo", note: "Assistenza clienti & Problem Solving (LinkedIn) + Hospitality Management Studies (Alison)." },
            ],
          },
          {
            id: "docenza-qa",
            title: "Docenza ICT & QA",
            shortLabel: "Docenza/QA",
            color: "#65A30D",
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
              { shortLabel: "Docenza ICT", title: "Regione Piemonte & ITC ILO ONU", color: "#65A30D", weight: 1.3, status: "operativo", note: "Progettazione e docenza corsi ICT/web per enti pubblici e internazionali." },
              { shortLabel: "QA Testing", title: "QA & Bug Hunting (Emondo)", color: "#5C960B", weight: 1.1, status: "operativo", note: "Testing funzionale front-end, segnalazione metodica anomalie e stesura guide SOP." },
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
              { shortLabel: "DM269/GDPR", title: "D.M. 269/2010 & GDPR", color: "#114826", weight: 1.1, status: "upgrading", note: "Disciplina collaboratori C.I.I.E., privacy-by-design e liceità raccolta dati." },
            ],
          },
        ],
      },
      {
        id: "social-marketing",
        title: "Social, Marketing & Analytics",
        shortLabel: "Social & Mkt",
        color: "#BE123C",
        weight: 1.2,
        status: "operativo",
        summary:
          "Gestione social network, pubblicità online (Google Ads & AdSense), analisi statistiche di navigazione (Google Analytics), grafica e AI Marketing.",
        children: [
          {
            id: "sm-social",
            title: "Social Network & Comunicazione",
            shortLabel: "Social Media",
            color: "#BE123C",
            weight: 1.3,
            status: "operativo",
            tags: ["LinkedIn", "Social Network", "Marketing Communications", "Contenuti"],
            description:
              "Gestione e presenza sui principali social network (con focus professionale su LinkedIn), piano editoriale e comunicazione digitale.",
            highlights: [
              "Gestione profili e pagine social, contenuti mirati e comunicazione digitale.",
              "Certificazione LinkedIn Learning: Marketing Communications.",
            ],
            leaves: [
              { shortLabel: "LinkedIn", title: "LinkedIn & Network", color: "#BE123C", weight: 1.3, status: "operativo", note: "Presenza professionale, networking, pubblicazione contenuti e gestione profilo." },
              { shortLabel: "Social Ops", title: "Gestione Social Network", color: "#E11D48", weight: 1.2, status: "operativo", note: "Gestione pagine social, formati visivi, programmazione e supporto tecnico campagne." },
              { shortLabel: "Comunicaz.", title: "Marketing Communications", color: "#9F1239", weight: 1.2, status: "operativo", note: "Certificazione LinkedIn Learning in Comunicazioni Marketing e scrittura chiara." },
            ],
          },
          {
            id: "sm-ads-analytics",
            title: "Google Analytics, Ads & AdSense",
            shortLabel: "Ads/Analytics",
            color: "#881337",
            weight: 1.3,
            status: "operativo",
            tags: ["Google Analytics", "Google AdSense", "Google Ads", "SEO / GEO", "AI Marketing"],
            description:
              "Analisi delle statistiche di navigazione con Google Analytics, monetizzazione/pubblicità con Google AdSense & Ads e ottimizzazione SEO/GEO.",
            highlights: [
              "Google Analytics per monitoraggio traffico, comportamento utenti ed eventi web.",
              "Google AdSense / Ads per gestione spazi pubblicitari e campagne digitali.",
              "Certificazione LinkedIn Learning: AI Tools per il Marketing.",
            ],
            leaves: [
              { shortLabel: "Analytics", title: "Google Analytics (Statistiche)", color: "#9F1239", weight: 1.4, status: "operativo", note: "Lettura statistiche di navigazione, traffico, pagine viste, eventi e metriche web." },
              { shortLabel: "AdSense/Ads", title: "Google AdSense & Ads", color: "#BE123C", weight: 1.25, status: "operativo", note: "Gestione pubblicità web, spazi AdSense, configurazione tecnica annunci e tracciamenti." },
              { shortLabel: "AI Marketing", title: "SEO, GEO & AI Marketing", color: "#881337", weight: 1.3, status: "operativo", note: "Ottimizzazione motori di ricerca + certificazione LinkedIn su AI Tools per il Marketing." },
            ],
          },
          {
            id: "sm-grafica",
            title: "Grafica & Visual Design",
            shortLabel: "Grafica",
            color: "#F43F5E",
            weight: 1.15,
            status: "operativo",
            tags: ["Photoshop", "Canva", "Illustrator", "Figma", "Media AI"],
            description:
              "Creazione materiali visivi per web e social con Photoshop e Canva (più basi di Illustrator, Figma e strumenti media AI).",
            highlights: [
              "Adobe Photoshop e Canva operativi per creatività web, banner e social.",
              "Conoscenze base/intermedie di Illustrator, Figma e strumenti generativi immagini/video AI.",
            ],
            leaves: [
              { shortLabel: "Photoshop", title: "Adobe Photoshop", color: "#E11D48", weight: 2.4, status: "operativo", note: "Strumento principale per fotoritocco, scontorni, ottimizzazione immagini web e composizioni grafiche." },
              { shortLabel: "Canva", title: "Canva", color: "#BE123C", weight: 1.2, status: "operativo", note: "Creazione rapida di grafiche social, presentazioni e materiali di comunicazione." },
              { shortLabel: "Figma", title: "Figma (UI & Layout)", color: "#DB2777", weight: 1.0, status: "upgrading", note: "Ruolo dedicato a wireframe, layout di interfacce web/app e prototipazione visiva." },
              { shortLabel: "Illustrator", title: "Adobe Illustrator", color: "#881337", weight: 0.9, status: "upgrading", note: "Conoscenze base/intermedie di grafica vettoriale, loghi e tracciati." },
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
            color: "#BE185D",
            weight: 1.3,
            status: "operativo",
            tags: ["Dante Alighieri", "Platone", "Conan Doyle", "Agatha Christie", "Edgar Allan Poe", "Jane Austen"],
            description:
              "Dalla Divina Commedia e dal dialogo socratico fino alla deduzione investigativa, al gotico e alla fine osservazione sociale.",
            highlights: [
              "Dante Alighieri (La Divina Commedia) e Platone (Apologia di Socrate, Critone, Fedone, Convito).",
              "Arthur Conan Doyle, Agatha Christie, Edgar Allan Poe e Jane Austen.",
            ],
            leaves: [
              { shortLabel: "Dante", title: "Dante Alighieri", color: "#B45309", weight: 2.1, status: "operativo", note: "La Divina Commedia: architettura poetica, visione morale e profondità della lingua italiana.", ...CULTURE_MEDIA.dante },
              { shortLabel: "Platone", title: "Platone", color: "#9D174D", weight: 2.1, status: "operativo", note: "Apologia di Socrate, Critone, Fedone e il Convito: dialogo critico e ricerca della chiarezza.", ...CULTURE_MEDIA.platone },
              { shortLabel: "Conan Doyle", title: "Arthur Conan Doyle", color: "#86198F", weight: 1.9, status: "operativo", note: "Metodo deduttivo, attenzione ai minimi dettagli e logica analitica.", ...CULTURE_MEDIA.doyle },
              { shortLabel: "A. Christie", title: "Agatha Christie", color: "#7E22CE", weight: 1.0, status: "operativo", note: "Psicologia dei personaggi, coerenza degli indizi e rigore narrativo.", ...CULTURE_MEDIA.christie },
              { shortLabel: "E. A. Poe", title: "Edgar Allan Poe", color: "#6B21A8", weight: 1.0, status: "operativo", note: "Atmosfera, intuizione raziocinante e origini del racconto investigativo moderno.", ...CULTURE_MEDIA.poe },
              { shortLabel: "Jane Austen", title: "Jane Austen", color: "#A21CAF", weight: 0.9, status: "operativo", note: "Osservazione acuta delle dinamiche sociali, ironia elegante e lettura dei caratteri.", ...CULTURE_MEDIA.austen },
            ],
          },
          {
            id: "film-preferiti",
            title: "Film Preferiti (per Genere)",
            shortLabel: "Film",
            color: "#7E22CE",
            weight: 1.35,
            status: "operativo",
            tags: ["Fantascienza (Blu)", "Investigazione (Ottanio)", "Cult & Gotico (Borgogna)"],
            description:
              "Colorati per genere: Fantascienza (blu), Investigazione & Spionaggio (ottanio), Commedia/Gotico/Cult (borgogna e ambra).",
            highlights: [
              "Fantascienza: Matrix, Star Trek (saga cinematografica), Star Wars.",
              "Investigazione & Spionaggio: 007, Sherlock Holmes (con Robert Downey Jr.).",
              "Cult, Ironia & Gotico: Frankenstein Junior, Dracula di Bram Stoker, Pulp Fiction.",
            ],
            leaves: [
              { shortLabel: "Matrix", title: "Matrix (Fantascienza)", color: "#1D4ED8", weight: 1.1, status: "operativo", note: "Fantascienza · Tecnologia, realtà simulata e sguardo critico sui sistemi.", ...CULTURE_MEDIA.matrix },
              { shortLabel: "Star Trek", title: "Star Trek — Film (Fantascienza)", color: "#2563EB", weight: 1.1, status: "operativo", note: "Fantascienza · Esplorazione, logica, etica e lavoro di squadra.", ...CULTURE_MEDIA.startrek_film },
              { shortLabel: "Star Wars", title: "Star Wars (Fantascienza)", color: "#0284C7", weight: 1.1, status: "operativo", note: "Fantascienza · Grande epica moderna, mitologia e immaginario tecnologico.", ...CULTURE_MEDIA.starwars },
              { shortLabel: "007", title: "007 (Spionaggio)", color: "#0F766E", weight: 1.1, status: "operativo", note: "Investigazione & Spionaggio · Eleganza operativa, intelligence e tecnologia.", ...CULTURE_MEDIA.bond007 },
              { shortLabel: "S. Holmes", title: "Sherlock Holmes — R. Downey Jr.", color: "#0D9488", weight: 1.1, status: "operativo", note: "Investigazione · Ritmo moderno, deduzione visiva e brillante interpretazione di Robert Downey Jr.", ...CULTURE_MEDIA.holmes_rdj },
              { shortLabel: "Frankenstein", title: "Frankenstein Junior (Cult)", color: "#9D174D", weight: 1.0, status: "operativo", note: "Commedia Cult · Ironia intelligente, leggerezza e tempi comici perfetti.", ...CULTURE_MEDIA.frankenstein },
              { shortLabel: "Dracula", title: "Dracula di Bram Stoker (Gotico)", color: "#7E22CE", weight: 1.0, status: "operativo", note: "Gotico · Atmosfera, estetica raffinata e struttura epistolare/documentale.", ...CULTURE_MEDIA.dracula },
              { shortLabel: "Pulp Fiction", title: "Pulp Fiction (Cult)", color: "#B45309", weight: 1.0, status: "operativo", note: "Cult · Dialoghi memorabili, montaggio non lineare e grande scrittura.", ...CULTURE_MEDIA.pulpfiction },
            ],
          },
          {
            id: "serie-tv",
            title: "Serie TV Preferite",
            shortLabel: "Serie TV",
            color: "#4C1D95",
            weight: 1.3,
            status: "operativo",
            tags: ["Star Trek", "Poirot (David Suchet)", "Sherlock (Jeremy Brett)", "Elementary", "La Signora in Giallo"],
            description:
              "Colorate per genere: Fantascienza (blu) e grande tradizione Investigativa classica e moderna (ottanio).",
            highlights: [
              "Fantascienza: tutte le serie di Star Trek.",
              "Investigazione Classica & Moderna: Poirot (David Suchet), Sherlock Holmes (Jeremy Brett), Elementary, La Signora in Giallo.",
            ],
            leaves: [
              { shortLabel: "Star Trek", title: "Star Trek — Tutte le Serie", color: "#1D4ED8", weight: 1.3, status: "operativo", note: "Fantascienza · Tutte le serie del franchise: esplorazione, dilemmi etici e metodo.", ...CULTURE_MEDIA.startrek_tv },
              { shortLabel: "Poirot", title: "Poirot (con David Suchet)", color: "#0F766E", weight: 1.2, status: "operativo", note: "Investigazione Classica · L'iconica serie con David Suchet: ordine, metodo e 'cellule grigie'.", ...CULTURE_MEDIA.poirot },
              { shortLabel: "S. Holmes", title: "Sherlock Holmes (Jeremy Brett)", color: "#0D9488", weight: 1.2, status: "operativo", note: "Investigazione Classica · La storica serie Granada TV con Jeremy Brett, fedele a Conan Doyle.", ...CULTURE_MEDIA.holmes_brett },
              { shortLabel: "Elementary", title: "Elementary", color: "#115E59", weight: 1.1, status: "operativo", note: "Investigazione Moderna · Rilettura contemporanea di Sherlock Holmes tra deduzione e indagine moderna.", ...CULTURE_MEDIA.elementary },
              { shortLabel: "Sign. Giallo", title: "La Signora in Giallo", color: "#15803D", weight: 1.1, status: "operativo", note: "Investigazione Classica · Osservazione silenziosa, intuito e attenzione alle incongruenze quotidiane.", ...CULTURE_MEDIA.signora_giallo },
            ],
          },
          {
            id: "youtuber-canali",
            title: "YouTuber & Divulgazione",
            shortLabel: "YouTube",
            color: "#C026D3",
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
            color: "#701A75",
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
    label: "01 // Cosa vuoi realizzare?",
    intro:
      "Scegli cosa vuoi realizzare: tocca uno spicchio per vedere tutti gli strumenti trasversali (AI, Web, Gestionali, Dati) che servono al tuo progetto.",
    areas: [
      {
        id: "goal-sito-web",
        title: "Sito Web & Portale",
        shortLabel: "Sito Web",
        color: "#1D4ED8",
        weight: 1.35,
        status: "operativo",
        summary:
          "Siti vetrina, portali aziendali, blog o news: struttura leggera o CMS, visibilità SEO/GEO, grafica e hosting.",
        highlights: [
          "Scelta tra sito leggero su misura (HTML5/CSS3/JS) oppure CMS WordPress se pubblichi spesso news o articoli.",
          "Visibilità su Google e motori AI (SEO & GEO), lettura dati con Google Analytics e supporto mailing list.",
          "Immagine coordinata (Photoshop, Canva, Media AI) e gestione domini, SSL e hosting/cloud.",
        ],
        leaves: [
          { shortLabel: "Struttura/CMS", title: "Struttura su Misura o WordPress", color: "#1D4ED8", weight: 1.4, status: "operativo", note: "Sito veloce in codice pulito per massima leggerezza, oppure CMS WordPress per gestire in autonomia news, blog e molti contenuti." },
          { shortLabel: "SEO/GEO/Dati", title: "Visibilità (SEO & GEO), Analytics & Mailing List", color: "#0284C7", weight: 1.35, status: "operativo", note: "Ottimizzazione tecnica per Google e motori AI (GEO), lettura traffico con Google Analytics e supporto tecnico per newsletter/mailing list." },
          { shortLabel: "Visual/Media", title: "Grafica & Contenuti Media AI", color: "#3B82F6", weight: 1.2, status: "operativo", note: "Immagini, banner e materiali visivi con Photoshop e Canva (più basi Figma/Illustrator) e generazione immagini/audio/video AI." },
          { shortLabel: "Hosting/Cloud", title: "Hosting, Domini & Sicurezza", color: "#1E3A8A", weight: 1.2, status: "operativo", note: "Gestione completa di domini, DNS, SSL, backup e spazi su Aruba, cPanel, Google Cloud o Netlify CI/CD." },
        ],
      },
      {
        id: "goal-ecommerce",
        title: "E-commerce & Vendita Online",
        shortLabel: "E-commerce",
        color: "#BE123C",
        weight: 1.25,
        status: "operativo",
        summary:
          "Negozio online proporzionato al catalogo reale: piattaforma store, SEO/Ads per vendere, foto prodotto e infrastruttura.",
        highlights: [
          "Store su WordPress / WooCommerce dimensionato su catalogo, varianti, spedizioni e pagamenti.",
          "SEO & GEO sulle schede prodotto, tracciamento conversioni su Google Analytics e supporto Google Ads.",
          "Fotoritocco catalogo (Photoshop, Canva, Media AI) e hosting affidabile.",
        ],
        leaves: [
          { shortLabel: "WooCommerce", title: "Piattaforma Store (WooCommerce / CMS)", color: "#BE123C", weight: 1.45, status: "operativo", note: "Negozio online su WordPress/WooCommerce pulito, veloce e facile da aggiornare su listini e ordini." },
          { shortLabel: "SEO & Ads", title: "SEO/GEO Prodotto, Analytics & Google Ads", color: "#881337", weight: 1.35, status: "operativo", note: "Farsi trovare su Google e ricerche AI, leggere le vendite in Analytics e supportare tecnicamente campagne Ads." },
          { shortLabel: "Catalogo/Media", title: "Foto Catalogo, Grafica & Media AI", color: "#F43F5E", weight: 1.25, status: "operativo", note: "Scontorni e ottimizzazione immagini in Photoshop, grafiche promo in Canva e contenuti visivi/video AI." },
          { shortLabel: "Hosting/Ordini", title: "Hosting Dedicato & Flusso Ordini", color: "#9F1239", weight: 1.1, status: "operativo", note: "Hosting veloce, certificati SSL, backup automatici e raccordo ordinato con spedizioni e magazzino." },
        ],
      },
      {
        id: "goal-app-tool",
        title: "App, Micro-App & Tool Dedicati",
        shortLabel: "App & Tool",
        color: "#0284C7",
        weight: 1.3,
        status: "operativo",
        summary:
          "Funzioni interattive sul sito senza plugin pesanti, web app aziendali su misura e prototipi accelerati con AI.",
        highlights: [
          "Micro-app Vanilla JS integrate nel sito (come i tool dimostrativi di questo Dossier).",
          "Web app e applicativi di progetto complessi sviluppati in modalità AI-assisted (Antigravity, Claude, AI Studio).",
          "Motore dati dietro le quinte: script Python, estrazioni OCR, JSON, SQL e pubblicazione Cloud.",
        ],
        cta: { label: "Apri Report Builder →", href: "../report-builder/index.html" },
        leaves: [
          { shortLabel: "Micro-App Web", title: "Micro-App su Sito (Zero Plugin Pesanti)", color: "#0284C7", weight: 1.4, status: "operativo", note: "Piccoli strumenti interattivi (calcolatori, ispettori, generatori report) senza installare piattaforme o plugin costosi." },
          { shortLabel: "Web App AI", title: "Web App & Progetti Complessi AI-Assisted", color: "#1D4ED8", weight: 1.35, status: "operativo", note: "Sviluppo rapido con Antigravity, Claude e Google AI Studio (es. App Nautikos in Web/Flutter)." },
          { shortLabel: "Python & Dati", title: "Python, OCR, JSON, SQL & Cloud", color: "#1E3A8A", weight: 1.2, status: "operativo", note: "Logica dati con script Python, pipeline OCR, database relazionali e deploy su Cloud o Hosting." },
        ],
      },
      {
        id: "goal-ufficio-ai",
        title: "Ufficio & Automazione AI",
        shortLabel: "Ufficio & AI",
        color: "#4338CA",
        weight: 1.45,
        status: "operativo",
        summary:
          "Eliminare compiti ripetitivi senza sprecare token AI, collegare l'AI a email/Outlook/calendario e formare il team.",
        highlights: [
          "Script Python creati con AI una volta sola per girare gratis in locale su controlli e dati.",
          "Connettori MCP (Model Context Protocol) verso email, calendario, Outlook, fogli e archivi.",
          "Second Brain, dashboard per ruolo, report, slide e guide operative (SOP) per l'ufficio.",
        ],
        leaves: [
          { shortLabel: "Python No-Token", title: "Script Python senza spreco di token AI", color: "#4338CA", weight: 1.45, status: "operativo", note: "L'AI costruisce lo script su misura, poi il tool gira in locale a costo zero su file, PDF, OCR e fogli." },
          { shortLabel: "MCP Ufficio", title: "Agenti AI & Connettori MCP", color: "#7C3AED", weight: 1.4, status: "operativo", note: "Collega in sicurezza l'AI a email, Outlook, calendario e cartelle d'ufficio, sempre con verifica umana." },
          { shortLabel: "Dash & Slide", title: "Second Brain, Dashboard, Report & Slide", color: "#6366F1", weight: 1.35, status: "operativo", note: "Sistemi su misura per trasformare dati sparsi in report testuali/grafici, slide e dashboard per i colleghi." },
          { shortLabel: "Guide SOP", title: "Formazione Team & Manuali SOP", color: "#312E81", weight: 1.1, status: "operativo", note: "Affiancamento pratico, docenza ICT e procedure scritte chiare per rendere autonomo chi lavora in ufficio." },
        ],
      },
      {
        id: "goal-gestionale",
        title: "Gestionale (ERP & CRM)",
        shortLabel: "Gestionale",
        color: "#B45309",
        weight: 1.3,
        status: "operativo",
        summary:
          "Scegliere e governare il gestionale giusto (ERP & CRM): analisi flussi, Odoo modulare, anagrafiche clienti e pulizia dati.",
        highlights: [
          "Mappatura dei processi aziendali prima di scegliere lo strumento, evitando software troppo stretti o sovradimensionati.",
          "ERP modulari come Odoo per crescere gradualmente su magazzino, ordini e fornitori.",
          "CRM per gestire clienti, storico contatti e preventivi insieme all'affiancamento del team.",
        ],
        leaves: [
          { shortLabel: "Analisi Flussi", title: "Analisi Processi prima dello Strumento", color: "#B45309", weight: 1.35, status: "operativo", note: "Studio concreto di ordini, magazzino, scadenze e clienti per scegliere la taglia giusta di gestionale." },
          { shortLabel: "ERP Odoo", title: "ERP Modulari (es. Odoo)", color: "#EA580C", weight: 1.4, status: "operativo", note: "Partire dai soli moduli essenziali (magazzino, acquisti, vendite) e ampliare senza mai cambiare piattaforma." },
          { shortLabel: "CRM Clienti", title: "CRM & Gestione Relazioni Clienti", color: "#D97706", weight: 1.3, status: "operativo", note: "Customer Relationship Management ordinato: anagrafiche, storico richieste, preventivi e follow-up." },
          { shortLabel: "Dati & Team", title: "Pulizia Dati & Affiancamento Ufficio", color: "#7C2D12", weight: 1.15, status: "operativo", note: "Importazione fogli storici, normalizzazione archivi e formazione pratica degli operatori." },
        ],
      },
      {
        id: "goal-archivi-dati",
        title: "Archivi, Dati & Verifiche",
        shortLabel: "Archivi & Dati",
        color: "#0F766E",
        weight: 1.35,
        status: "operativo",
        summary:
          "Riordino archivi PDF/foto, Second Brain & Dashboard AI, verifica metadati/SHA-256, sicurezza e cartografia.",
        highlights: [
          "Riordino di cartelle clienti complesse (studi professionali, archivi foto) con Office, Workspace e Obsidian.",
          "Second Brain AI & Dashboard per interrogare archivi, confrontare versioni e generare report e slide.",
          "Controllo date reali, duplicati, SHA-256, metadati EXIF/PDF, ELA, ambienti isolati (VM/Docker) e mappe QGIS.",
        ],
        cta: { label: "Apri EXIF & ELA →", href: "../exif-inspector/index.html#confronto" },
        leaves: [
          { shortLabel: "Ordine PDF", title: "Riordino Archivi PDF, Studi & Obsidian", color: "#0891B2", weight: 1.35, status: "operativo", note: "Sistemazione di cartelle clienti con decine di PDF/versioni simili e knowledge base ordinate in Obsidian." },
          { shortLabel: "Second Brain", title: "Second Brain, Dashboard & Slide AI", color: "#14B8A6", weight: 1.35, status: "operativo", note: "Usare l'AI (Antigravity, Claude) sugli archivi per estrarre sintesi, report grafici, slide e dashboard." },
          { shortLabel: "EXIF/SHA/OSINT", title: "Metadati EXIF/PDF, SHA-256, ELA & OSINT", color: "#0F766E", weight: 1.35, status: "operativo", note: "Verifica di date reali, duplicati e integrità file (utile per studi e archivi oltre che per indagini OSINT)." },
          { shortLabel: "VM & Mappe", title: "Ambienti Isolati (VM/Docker), Report & QGIS", color: "#134E4A", weight: 1.2, status: "operativo", note: "Lavoro sicuro in VirtualBox/Docker + VeraCrypt, relazioni con Report Builder e mappe QGIS/OSM." },
        ],
      },
    ],
  },
};
