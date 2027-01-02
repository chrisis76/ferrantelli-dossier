"""
Single-Source-of-Truth Didactic Sync for Marketing Lab (Moduli 01–19).
1. Prepends a clear, beginner-friendly section ("In parole semplici" + "Come ricrearlo passo passo")
   to every DOC.md (keeping all technical details below).
2. Injects an SEO-friendly static HTML intro + responsive flow-blocks diagram
   (<!-- MKLAB:INTRO:START --> ... <!-- MKLAB:INTRO:END -->) into modules 01–14, 16, 19
   so every module explains clearly what it does, why it exists, and how it works under the hood.
Re-runnable & idempotent.
"""
import os
import re

MLAB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODULES = {
    "modulo-01-tracking": {
        "theme": "light",
        "inject_html": True,
        "plain": "Questo modulo mostra come un sito web registra le azioni dei visitatori (clic, iscrizioni, pagine viste) dentro un contenitore chiamato <code>window.dataLayer</code>, rispettando il consenso privacy prima di inviare qualsiasi dato a Google Analytics.",
        "steps_build": [
            "Crea una pagina HTML con alcuni pulsanti di test e inizializza <code>window.dataLayer = window.dataLayer || []</code>.",
            "Collega il gestore di consenso condiviso (<code>../shared/consent.js</code>) per bloccare i tracker finché l'utente non accetta.",
            "Scrivi una funzione JavaScript che al clic fa <code>dataLayer.push({ event: '...' })</code> e stampa l'evento a schermo.",
            "Verifica gli eventi nel browser (Console/Tag Assistant) e su GA4 DebugView dopo aver dato il consenso.",
        ],
        "flow": [
            ("👆", "1. Azione Utente", "Browser HTML", "Clic su pulsante o invio form nella pagina.", ""),
            ("🔒", "2. Controllo GDPR", "shared/consent.js", "Verifica se analytics_storage è concesso.", "db"),
            ("📦", "3. DataLayer", "window.dataLayer", "Salva l'evento strutturato in formato JSON.", "n8n"),
            ("📊", "4. Analytics", "GTM / GA4", "Invia l'evento a Google Analytics 4 (solo con consenso).", "api"),
        ],
    },
    "modulo-02-seo-geo": {
        "theme": "light",
        "inject_html": True,
        "plain": "Spiega come rendere una pagina web facile da capire sia per Google (SEO classica) sia per i motori di risposta AI come ChatGPT e Gemini (GEO), usando meta tag puliti, FAQ e dati strutturati JSON-LD.",
        "steps_build": [
            "Imposta correttamente <code>&lt;title&gt;</code>, <code>meta description</code>, Open Graph e gerarchia semantica <code>h1/h2/h3</code>.",
            "Aggiungi un blocco <code>&lt;script type='application/ld+json'&gt;</code> con schema Schema.org (Article / FAQPage).",
            "Verifica la presenza di <code>robots.txt</code>, <code>sitemap.xml</code> e <code>llms.txt</code> nella root del sito.",
            "Valida la pagina con Google Rich Results Test e invia la sitemap su Google Search Console.",
        ],
        "flow": [
            ("🧱", "1. HTML Semantico", "HTML5 + Meta Tag", "Struttura chiara con titoli, descrizione e FAQ.", ""),
            ("🏷️", "2. Dati Strutturati", "JSON-LD Schema.org", "Spiega ai motori entità, autore e risposte.", "ai"),
            ("🗺️", "3. File Crawler", "robots.txt · sitemap", "Guida Googlebot e i crawler AI sulle pagine chiave.", "db"),
            ("🔍", "4. Indicizzazione", "Search Console / AI", "Verifica copertura e risultati avanzati.", "api"),
        ],
    },
    "modulo-03-utm-ads": {
        "theme": "light",
        "inject_html": True,
        "plain": "Due strumenti pratici in una pagina: un generatore di link tracciati (parametri UTM) per sapere da quale post o campagna arriva ogni clic, e un calcolatore per simulare budget, costo per clic (CPC), costo per contatto (CPA) e ritorno economico (ROAS).",
        "steps_build": [
            "Crea un form HTML con URL di destinazione e campi <code>utm_source</code>, <code>utm_medium</code>, <code>utm_campaign</code>.",
            "Usa l'API nativa <code>URLSearchParams</code> in JavaScript per comporre e copiare il link tracciato senza errori.",
            "Aggiungi un secondo form per calcolare CPC, CPA, CTR e ROAS di pareggio a partire da budget e conversioni stimate.",
            "Usa i link UTM generati nei post social o nelle campagne e verifica le sorgenti su GA4.",
        ],
        "flow": [
            ("🔗", "1. Link + UTM", "URLSearchParams JS", "Aggiunge sorgente, mezzo e campagna all'URL.", ""),
            ("📣", "2. Condivisione", "Social / Email / Ads", "Pubblichi il link tracciato nei tuoi canali.", "api"),
            ("🧮", "3. Simulatore", "Calcolo CPC/CPA/ROAS", "Stima il punto di pareggio prima di spendere.", "ai"),
            ("📈", "4. Lettura Dati", "GA4 Acquisizione", "Scopri quale campagna porta davvero risultati.", "db"),
        ],
    },
    "modulo-04-dashboard": {
        "theme": "light",
        "inject_html": True,
        "plain": "Dimostra come pubblicare una dashboard di statistiche velocissima e in sola lettura senza database complessi: i numeri arrivano da un file JSON aggiornato periodicamente e la pagina li trasforma in KPI e grafici.",
        "steps_build": [
            "Prepara un file <code>metrics_demo.json</code> con KPI e serie storiche pulite (zero dati sensibili).",
            "Carica il JSON nella pagina via <code>fetch()</code> e popola le card KPI e i grafici client-side.",
            "Aggiungi filtri o viste di confronto per periodo/canale.",
            "In produzione, genera il JSON automaticamente da Python o n8n (come facciamo nei Moduli 14, 17 e 18).",
        ],
        "flow": [
            ("🐍", "1. Estrazione", "Python / n8n", "Raccoglie metriche da API o fogli esterni.", "n8n"),
            ("📄", "2. Snapshot", "metrics_demo.json", "Salva un file JSON leggero e senza segreti.", "db"),
            ("🖥️", "3. Dashboard", "HTML + JS Read-Only", "Legge il JSON e disegna KPI e grafici.", ""),
            ("👁️", "4. Condivisione", "GitHub Pages / Netlify", "Consultabile ovunque a costo 0 €.", "api"),
        ],
    },
    "modulo-05-crm-automation": {
        "theme": "light",
        "inject_html": True,
        "plain": "Simula il percorso completo di un potenziale cliente (lead): compila un form su una landing page, il sistema prepara un pacchetto JSON pronto per il CRM e mostra come parte una sequenza di email automatiche.",
        "steps_build": [
            "Costruisci una landing page con form contatti validato (nome, email, interesse, consenso).",
            "Trasforma i campi del form in un payload JSON pulito pronto per un webhook CRM/n8n.",
            "Salva i lead di prova in <code>localStorage</code> per simulare la pipeline commerciale.",
            "Collega opzionalmente il form a un webhook n8n per inviare notifiche Telegram o creare il contatto nel CRM.",
        ],
        "flow": [
            ("📝", "1. Form Landing", "HTML + Validazione", "Il visitatore lascia contatto e richiesta.", ""),
            ("📦", "2. Payload JSON", "JavaScript", "Impacchetta i dati in formato standard API.", "n8n"),
            ("📇", "3. CRM / Pipeline", "localStorage / n8n", "Registra il lead e assegna lo stato.", "db"),
            ("✉️", "4. Follow-up", "Sequenza Email", "Invia risposta automatica e promemoria.", "api"),
        ],
    },
    "modulo-06-attribution-ads": {
        "theme": "light",
        "inject_html": True,
        "plain": "Spiega come non perdere mai l'origine di un contatto: quando un utente arriva da un link UTM, la pagina memorizza automaticamente sorgente e campagna e li allega al lead, così sai esattamente quale canale ha funzionato.",
        "steps_build": [
            "Leggi i parametri <code>utm_*</code> da <code>window.location.search</code> all'apertura della pagina.",
            "Salva i lead insieme ai loro UTM in <code>localStorage</code> (<code>marketing_lab_mod06_leads</code>).",
            "Aggiungi l'invio opzionale via <code>fetch</code> POST al webhook n8n (<code>lead-demo</code>).",
            "Collega i dati raccolti al Modulo 09 per calcolare il costo per lead reale (CPL).",
        ],
        "flow": [
            ("🔗", "1. Arrivo con UTM", "URL Query String", "Cattura source, medium e campaign.", ""),
            ("📝", "2. Invio Lead", "Form + JS", "Abbina i dati del cliente ai suoi UTM.", "n8n"),
            ("💾", "3. Memoria Locale", "localStorage", "Condivide i lead con il Modulo 09.", "db"),
            ("🎯", "4. Attribuzione", "n8n / Report Mod. 09", "Calcola quanti lead arrivano da ogni canale.", "api"),
        ],
    },
    "modulo-07-monetizzazione-adsense": {
        "theme": "light",
        "inject_html": True,
        "plain": "Un registro pratico per calcolare i ricavi pubblicitari (AdSense o sponsorizzazioni) scorporando automaticamente l'IVA (22%) così da ottenere CTR, CPC, eCPM e RPM reali sull'imponibile netto.",
        "steps_build": [
            "Crea un form per inserire visualizzazioni, clic, ricavo lordo e aliquota IVA (default 22%).",
            "Applica la formula <code>Imponibile = Totale / (1 + IVA/100)</code> prima di calcolare eCPM e RPM.",
            "Salva gli snapshot mensili in <code>localStorage</code> (<code>m07_adsense_snapshots</code>).",
            "Condividi i totali automaticamente con il cruscotto economico del Modulo 09.",
        ],
        "flow": [
            ("💶", "1. Inserimento Ricavi", "Form HTML", "Inserisci impression, clic, ricavi e IVA.", ""),
            ("🧮", "2. Scorporo IVA", "JavaScript (22%)", "Separa imponibile netto e IVA a debito.", "ai"),
            ("💾", "3. Archivio Locale", "localStorage", "Salva gli snapshot mensili nel browser.", "db"),
            ("📊", "4. Consolidamento", "Modulo 09", "Alimenta il calcolo di Margine e Saldo IVA.", "api"),
        ],
    },
    "modulo-08-costi-campagne": {
        "theme": "light",
        "inject_html": True,
        "plain": "Un registro ordinato per tenere sotto controllo tutte le spese di marketing (Meta Ads, Google Ads e abbonamenti software) con scorporo IVA automatico e calcolo del costo per clic (CPC) e per contatto (CPL).",
        "steps_build": [
            "Crea il form spese diviso per categoria (Meta Ads, Google Ads, Tool/SaaS) con aliquota IVA.",
            "Calcola automaticamente imponibile netto, IVA a credito, CPC e CPL.",
            "Salva le voci in <code>localStorage</code> (<code>m08_costs_entries</code>) con filtri ed export.",
            "Collega il totale costi al Modulo 09 per calcolare il ROI reale.",
        ],
        "flow": [
            ("🧾", "1. Registro Spese", "Form HTML", "Inserisci costi Ads, tool, clic e lead.", ""),
            ("🧮", "2. Calcolo Netto", "Scorporo IVA + CPL", "Ricava costo netto e costo per lead.", "ai"),
            ("💾", "3. Archivio Locale", "localStorage", "Persiste le spese e le passa al Mod. 09.", "db"),
            ("📉", "4. Controllo Budget", "Modulo 09", "Confronta costi e ricavi sullo stesso piano.", "api"),
        ],
    },
    "modulo-09-report-costi-ricavi": {
        "theme": "light",
        "inject_html": True,
        "plain": "È il cruscotto economico centrale: unisce automaticamente i lead (Mod. 06), i ricavi (Mod. 07) e i costi (Mod. 08), calcola Margine netto, ROI, ROAS e Saldo IVA, e con un clic invia il report su Google Sheets e Telegram tramite n8n.",
        "steps_build": [
            "Leggi in JavaScript i dati salvati in <code>localStorage</code> dai Moduli 06, 07 e 08.",
            "Calcola Margine netto, ROI%, ROAS e Saldo IVA (IVA ricavi − IVA costi).",
            "Importa su n8n il workflow in <code>WORKFLOW_N8N.md</code> e crea il foglio <code>Marketing Lab - Storico Mod 09</code> dal template <code>.xlsx</code>.",
            "Collega il pulsante di invio al Webhook n8n Production per archiviare su Sheets e ricevere il riepilogo su Telegram.",
        ],
        "flow": [
            ("🧩", "1. Unione Dati", "Mod. 06 + 07 + 08", "Legge lead, ricavi netti e costi netti.", ""),
            ("🧮", "2. KPI Economici", "Margine · ROI · IVA", "Calcola redditività reale in tempo reale.", "ai"),
            ("⚙️", "3. Automazione", "n8n Webhook POST", "Riceve il riepilogo e lo instrada.", "n8n"),
            ("📨", "4. Storico & Chat", "Google Sheets + Telegram", "Salva la riga mensile e invia il report.", "db"),
        ],
    },
    "modulo-10-datalayer-lead": {
        "theme": "light",
        "inject_html": True,
        "plain": "Mostra come collegare un vero form contatti a Google Tag Manager e Google Analytics 4 usando l'evento standard <code>generate_lead</code>, così ogni richiesta ricevuta diventa una conversione misurabile.",
        "steps_build": [
            "Crea un form lead che al submit esegue <code>dataLayer.push({ event: 'generate_lead', ... })</code>.",
            "In Google Tag Manager crea un attivatore Evento personalizzato su <code>generate_lead</code>.",
            "Collega l'attivatore a un tag Evento GA4 e verifica in Google Tag Assistant (Preview).",
            "Opzionalmente collega il form al workflow n8n in <code>WORKFLOW_N8N.md</code> per inviare i dati al CRM.",
        ],
        "flow": [
            ("📝", "1. Form Contatti", "HTML + JS", "L'utente invia una richiesta dal sito.", ""),
            ("📦", "2. Evento Standard", "dataLayer generate_lead", "Espone parametri puliti per GTM.", "n8n"),
            ("🏷️", "3. Tag Manager", "GTM + Tag Assistant", "Intercetta l'evento e attiva il tag GA4.", "api"),
            ("📊", "4. Conversione", "GA4 Key Event", "Registra il lead nei report di acquisizione.", "db"),
        ],
    },
    "modulo-11-gdpr-consent-mode": {
        "theme": "light",
        "inject_html": True,
        "plain": "Spiega in modo pratico come funziona il GDPR sui cookie: mostra i 4 segnali di Google Consent Mode v2 (<code>analytics_storage</code>, <code>ad_storage</code>, <code>ad_user_data</code>, <code>ad_personalization</code>) e la differenza tra bloccare tutto prima del consenso (Basic Mode) e inviare ping anonimi (Advanced Mode).",
        "steps_build": [
            "Imposta tutti e 4 i segnali di consenso su <code>denied</code> di default all'apertura della pagina.",
            "Mostra un banner chiaro (come <code>../shared/consent.js</code>) con pulsanti Accetta, Rifiuta e Personalizza.",
            "Al salvataggio, aggiorna <code>localStorage</code> e invia <code>consent_updated</code> al <code>dataLayer</code>.",
            "Verifica in Tag Assistant che nessun cookie di profilazione venga scritto prima dell'ok esplicito.",
        ],
        "flow": [
            ("🔒", "1. Default Bloccato", "Tutti i 4 segnali denied", "Zero cookie di profilazione all'accesso.", ""),
            ("🍪", "2. Scelta Utente", "Banner shared/consent.js", "L'utente accetta, rifiuta o personalizza.", "n8n"),
            ("📡", "3. Aggiornamento", "Consent Mode v2", "Emette consent_updated nel dataLayer.", "api"),
            ("✅", "4. Tag Condizionati", "GA4 / Meta Pixel", "Si attivano solo se autorizzati.", "db"),
        ],
    },
    "modulo-12-automazione-avanzata-n8n-ga4": {
        "theme": "light",
        "inject_html": True,
        "plain": "Unisce automaticamente i dati economici salvati su Google Sheets (Modulo 09) con il traffico reale letto da Google Analytics 4 via API, inviandoti ogni 1° del mese alle 09:00 un report completo su Telegram senza dover aprire nessuna dashboard.",
        "steps_build": [
            "Abilita GA4 Data API e Google Sheets API in Google Cloud Console e crea le credenziali OAuth2 per n8n.",
            "Crea un workflow n8n con <code>Schedule Trigger</code> (1° del mese, ore 09:00 <code>Europe/Rome</code>).",
            "Aggiungi i nodi Google Sheets (leggi <code>Riepilogo</code>) + Google Analytics (<code>getReport</code> con <code>Execute Once</code>).",
            "Formatta il testo in un nodo <code>Code</code> e invialo al tuo bot Telegram.",
        ],
        "flow": [
            ("⏰", "1. Timer Mensile", "n8n Schedule (1° mese)", "Parte in automatico alle 09:00 ora italiana.", "n8n"),
            ("📊", "2. Dati Economici", "Google Sheets Riepilogo", "Legge ricavi, costi e margini del Modulo 09.", "db"),
            ("📈", "3. Traffico Reale", "GA4 Data API (OAuth2)", "Scarica utenti, sessioni e conversioni reali.", "api"),
            ("📨", "4. Report Unico", "Telegram Bot", "Invia il riepilogo mensile pronto da leggere.", ""),
        ],
    },
    "modulo-13-studio_da_eseguire": {
        "theme": "dark",
        "inject_html": True,
        "plain": "Un percorso di studio guidato e interattivo sui 3 ecosistemi pubblicitari principali (Google Skillshop, Meta Blueprint, LinkedIn Marketing Labs), collegato ai moduli pratici che hai già costruito, con progressi salvati, quiz stile esame e tutor Gemini aggiornato all'anno corrente.",
        "steps_build": [
            "Struttura i corsi, la tabella comparativa e le domande quiz in un unico file <code>data/study_plan.json</code>.",
            "Crea la dashboard HTML con filtro per piattaforma e salvataggio progressi in <code>localStorage</code>.",
            "Aggiungi i 3 pulsanti evergreen (Apri corso, Google con anno dinamico, Copia prompt Tutor Gemini).",
            "Completa i 3 percorsi e usa il quiz a 12 domande per verificare la preparazione.",
        ],
        "flow": [
            ("📚", "1. Catalogo Corsi", "data/study_plan.json", "10 corsi ufficiali Google, Meta e LinkedIn.", "db"),
            ("✨", "2. Studio Evergreen", "Google + Tutor Gemini", "Link aggiornati all'anno corrente a 0 €.", "ai"),
            ("🧪", "3. Pratica nel Lab", "Moduli 01–19", "Ogni concetto rimanda al modulo pratico.", "n8n"),
            ("🏆", "4. Verifica Quiz", "12 Domande Esame", "Correzione immediata e miglior punteggio.", ""),
        ],
    },
    "modulo-14-meta-sandbox": {
        "theme": "dark",
        "inject_html": True,
        "plain": "Permette di fare pratica vera con le API pubblicitarie di Meta (creare campagne, Ad Set, esplorare il targeting e simulare budget) dentro la Sandbox ufficiale a 0 €, senza carta di credito e senza erogare annunci reali.",
        "steps_build": [
            "Attiva il prodotto Marketing API su Meta for Developers e genera un account pubblicitario Sandbox gratuito.",
            "Salva ID e token Sandbox in <code>x.env</code> e testa le chiamate con gli script Python o il server MCP (<code>meta_mcp_server.py</code>).",
            "Esporta i report in <code>data/*.json</code> per alimentare <code>index.html</code>, <code>explore.html</code> e <code>simulator.html</code>.",
            "Importa il workflow demo in <code>WORKFLOW_N8N.md</code> per inviare alert KPI su Telegram.",
        ],
        "flow": [
            ("🧪", "1. Meta Sandbox", "Marketing API (0 €)", "Account pubblicitario di test senza spesa.", "api"),
            ("🐍", "2. Python & MCP", "12 Tool + Script Export", "Crea campagne in pausa ed esporta JSON/CSV.", "n8n"),
            ("🖥️", "3. Report & What-If", "index · explore · simulator", "Visualizza KPI e simula allocazioni budget.", ""),
            ("📨", "4. Alert KPI", "n8n → Telegram", "Confronta variazioni CPC/CTR con lo storico.", "db"),
        ],
    },
    "modulo-15-meta-pixel": {
        "theme": "dark",
        "inject_html": False,
        "plain": "È il ponte reale tra il tuo sito (o un POS in negozio) e i server di Meta e Google: genera un codice univoco <code>event_id</code>, rispetta il consenso GDPR condiviso, cifra email e telefono in <code>SHA-256</code> su n8n e invia l'evento in tempo reale a Meta CAPI v27.0 e Google GA4.",
        "steps_build": [
            "Crea il Dataset Web nel Portfolio Business su Meta Events Manager (<code>META_DATASET_ID</code>, <code>META_CAPI_ACCESS_TOKEN</code>, <code>META_TEST_EVENT_CODE</code>) e il segreto GA4 Measurement Protocol (<code>GA4_MP_API_SECRET</code>).",
            "Importa su Google Drive il template <code>MarketingLab_Meta_DB_template.xlsx</code> (scheda <code>6_CAPI_Log</code>).",
            "Importa in n8n il workflow <code>Modulo15_Meta_GA4_CAPI_Bridge</code> da <code>WORKFLOW_N8N.md</code> e collega le 2 credenziali criptate.",
            "Apri <code>index.html</code>, testa prima con consenso negato (blocco GDPR) e poi con consenso attivo verificando la deduplicazione su Meta Testa gli eventi e GA4 DebugView.",
        ],
        "flow": [],
    },
    "modulo-16-social-publishing-analytics": {
        "theme": "dark",
        "inject_html": True,
        "plain": "Mostra come pubblicare un video/Reel in parallelo sulla Pagina Facebook e su Instagram Creator tramite API ufficiali Meta (con token permanente senza scadenza) e rileggere automaticamente le statistiche reali dei post.",
        "steps_build": [
            "Collega Pagina Facebook e Instagram Creator, genera uno User Token con i permessi richiesti e convertilo in Page Token permanente con gli script Python del modulo.",
            "Salva il token permanente nella credenziale criptata <code>Meta Page Token</code> su n8n.",
            "Importa i 3 workflow da <code>WORKFLOW_N8N.md</code> (Pubblicazione parallela, Monitoraggio Insights, Webhook GET).",
            "Apri <code>index.html</code> per verificare permessi, anteprima video e statistiche live/statiche.",
        ],
        "flow": [
            ("🔑", "1. Token Permanente", "Python + Meta API", "Scambia il token temporaneo in PAGE token.", "api"),
            ("🎬", "2. Pubblicazione", "n8n → IG Reel + FB", "Crea container IG (polling) e pubblica su FB.", "n8n"),
            ("📈", "3. Insights Reali", "n8n Stats Monitor", "Legge like, commenti, share e views reali.", "db"),
            ("🖥️", "4. Dashboard", "Webhook GET + HTML", "Mostra i numeri aggiornati in pagina.", ""),
        ],
    },
    "modulo-17-meta-competitor-intelligence": {
        "theme": "dark",
        "inject_html": False,
        "plain": "Monitora in modo 100% legale e silenzioso i profili Instagram Business/Creator di riferimento del tuo settore (zero scraping, zero notifiche ai competitor), calcolando ritmo di pubblicazione, engagement rate, argomenti e hashtag strategici con Gemini AI.",
        "steps_build": [
            "Importa su Google Drive il template <code>MarketingLab_Meta_DB_template.xlsx</code> (schede <code>4_Competitor_Target</code> e <code>5_Competitor_Storico</code>) e inserisci gli <code>@username</code> da monitorare.",
            "Importa in n8n i 3 workflow da <code>WORKFLOW_N8N.md</code> (Monitor settimanale + Gemini, Dashboard GET, Preview POST protetto da PIN e tetto 10/giorno).",
            "Imposta il tuo PIN segreto in <code>x.env</code> e nel nodo <code>Validate PIN &amp; Rate Limit</code> di n8n.",
            "Apri <code>index.html</code> per confrontare follower, ER, post/giorno, ultimi 10 post e testare nuovi profili al volo in sessione.",
        ],
        "flow": [],
    },
    "modulo-18_meta_automation": {
        "theme": "dark",
        "inject_html": False,
        "plain": "Un assistente editoriale completo dentro Telegram: mandi una foto, un video, un link o un'idea, Gemini genera 3 bozze con hashtag, tu scegli una proposta oppure premi <code>✏️ Modifica testo/tag</code> per scrivere i tuoi valori in chat, imposti lo Smart Schedule (orari migliori separati per FB e IG) e il sistema traccia automaticamente i risultati.",
        "steps_build": [
            "Importa su Google Drive <code>MarketingLab_Meta_DB_template.xlsx</code> (schede <code>0_Config</code>, <code>1_Calendario</code>, <code>2_Metrics_Log</code>, <code>3_Audience_Audit</code>) e crea un repo GitHub pubblico per i media.",
            "Configura in n8n le credenziali criptate (Telegram, Google Sheets, Gemini AI, GitHub, Meta Page Token).",
            "Importa i 5 workflow da <code>WORKFLOW_N8N.md</code> (WF #0 Intake AI, WF #1 Publisher protetto, WF #2 Analytics, WF #3 Weekly Coach, WF #3b Webhook Dashboard).",
            "Invia una foto al bot Telegram per testare le 3 bozze, la modifica manuale in chat e lo Smart Schedule prima di abilitare la pubblicazione reale.",
        ],
        "flow": [],
    },
    "modulo-19-paragoni_software": {
        "theme": "dark",
        "inject_html": True,
        "plain": "Un osservatorio aggiornabile che confronta tutti i 18 moduli del tuo Marketing Lab (0 €/mese) con 14 software SaaS famosi (Adspirer, Adalysis, Metricool, Sprout Social, Zapier, Supermetrics, Stape, Semrush, ecc.) per sapere sempre quando conviene costruire e quando comprare.",
        "steps_build": [
            "Raccogli i software di mercato da confrontare in <code>data/software_comparisons.json</code> (prezzi, piano free, punti di forza SaaS vs Lab, verdetto).",
            "Mappa ogni modulo del Marketing Lab (01–18) ai servizi equivalenti.",
            "Usa <code>index.html</code> per filtrare per categoria/modulo o fare un confronto diretto Testa a Testa.",
            "Ogni volta che nasce un nuovo tool, aggiungi 1 record nel JSON e la dashboard si aggiorna da sola.",
        ],
        "flow": [
            ("📂", "1. Database Unico", "software_comparisons.json", "14 software SaaS + mappa dei 18 moduli.", "db"),
            ("⚖️", "2. Testa a Testa", "Comparatore Interattivo", "Affianca pro SaaS vs vantaggi del Lab.", "ai"),
            ("🔎", "3. Filtri & Matrice", "Categoria · Modulo · Search", "Trova subito l'equivalente di ogni modulo.", ""),
            ("💡", "4. Decisione", "Build vs Buy", "Stima il risparmio annuo reale.", "api"),
        ],
    },
}


def build_flow_html(flow_items):
    parts = ['<div class="mklab-flow" role="region" aria-label="Flusso di ragionamento del modulo">']
    for i, (icon, title, sw, desc, variant) in enumerate(flow_items):
        if i > 0:
            parts.append('  <div class="mklab-flow-arrow" aria-hidden="true"></div>')
        vcls = f" {variant}" if variant else ""
        parts.append(
            f'  <div class="mklab-flow-step{vcls}">'
            f'<div class="mklab-flow-icon">{icon}</div>'
            f'<div class="mklab-flow-title">{title}</div>'
            f'<div class="mklab-flow-sw">{sw}</div>'
            f'<div class="mklab-flow-desc">{desc}</div>'
            f'</div>'
        )
    parts.append('</div>')
    return "\n".join(parts)


def build_intro_html(cfg):
    flow_html = build_flow_html(cfg["flow"]) if cfg["flow"] else ""
    return (
        "<!-- MKLAB:INTRO:START -->\n"
        '<section class="mklab-didactic-intro">\n'
        '  <h2>In parole semplici: cos\'è, a cosa serve e come ragiona</h2>\n'
        f'  <p>{cfg["plain"]}</p>\n'
        f'{flow_html}\n'
        "</section>\n"
        "<!-- MKLAB:INTRO:END -->"
    )


def ensure_top_doc_nav(html):
    if 'class="mklab-mod-header"' in html:
        return html
    # Fallback only for future brand-new modules without mklab-mod-header
    clean_nav = (
        '<div class="mklab-back-nav">'
        '<a class="mklab-nav-btn home" href="../index.html">&larr; Marketing Lab</a>'
        '<a class="mklab-nav-btn doc" href="./DOC.md">📄 Leggi DOC.md</a>'
        '<a class="mklab-nav-btn" href="../../../index.html">&larr; Dossier</a>'
        '</div>'
    )
    if 'class="mklab-back-nav"' in html:
        return re.sub(r'<div class="mklab-back-nav"[^>]*>.*?</div>', clean_nav, html, count=1, flags=re.DOTALL)
    return re.sub(r'(<body[^>]*>)', r'\1\n  ' + clean_nav + '\n', html, count=1, flags=re.IGNORECASE)


def update_doc_md(folder, cfg):
    doc_path = os.path.join(MLAB, folder, "DOC.md")
    if not os.path.exists(doc_path):
        return
    txt = open(doc_path, encoding="utf-8").read()
    marker_start = "<!-- MKLAB:DIDACTIC:START -->"
    marker_end = "<!-- MKLAB:DIDACTIC:END -->"

    plain_md = re.sub(r"</?code>", "`", cfg["plain"])
    steps_md = "\n".join(f"{i}. {re.sub(r'</?code>', '`', s)}" for i, s in enumerate(cfg["steps_build"], 1))
    didactic_block = (
        f"{marker_start}\n"
        "## In parole semplici: cos'è e a cosa serve\n\n"
        f"{plain_md}\n\n"
        "## Come ricrearlo passo passo (Guida Didattica)\n\n"
        f"{steps_md}\n"
        f"{marker_end}"
    )

    if marker_start in txt and marker_end in txt:
        txt = re.sub(f"{re.escape(marker_start)}.*?{re.escape(marker_end)}", didactic_block, txt, flags=re.DOTALL)
    else:
        # Insert right after first H1 heading
        m = re.match(r"^(# .+\n)", txt)
        if m:
            txt = m.group(1) + "\n" + didactic_block + "\n\n---\n\n" + txt[m.end():].lstrip()
        else:
            txt = didactic_block + "\n\n---\n\n" + txt

    with open(doc_path, "w", encoding="utf-8") as f:
        f.write(txt)
    print(f"DOC.md didactic synced: {folder}")


def update_index_html(folder, cfg):
    idx_path = os.path.join(MLAB, folder, "index.html")
    if not os.path.exists(idx_path):
        return
    html = open(idx_path, encoding="utf-8").read()

    if "../shared/flow-blocks.css" not in html and "</head>" in html:
        html = html.replace("</head>", '  <link rel="stylesheet" href="../shared/flow-blocks.css">\n</head>', 1)

    html = ensure_top_doc_nav(html)

    if cfg.get("inject_html"):
        intro_block = build_intro_html(cfg)
        if "<!-- MKLAB:INTRO:START -->" in html and "<!-- MKLAB:INTRO:END -->" in html:
            html = re.sub(r"<!-- MKLAB:INTRO:START -->.*?<!-- MKLAB:INTRO:END -->", intro_block, html, flags=re.DOTALL)
        elif "</header>" in html:
            html = html.replace("</header>", "</header>\n\n" + intro_block, 1)
        elif '<div class="mklab-back-nav"' in html:
            html = re.sub(r'(<div class="mklab-back-nav".*?</div>)', r"\1\n\n" + intro_block, html, count=1, flags=re.DOTALL)
        elif "<body" in html:
            html = re.sub(r"(<body[^>]*>)", r"\1\n" + intro_block + "\n", html, count=1, flags=re.IGNORECASE)

    with open(idx_path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"index.html unified & synced: {folder}")


def main():
    for folder, cfg in MODULES.items():
        update_doc_md(folder, cfg)
        update_index_html(folder, cfg)
    print("All 19 modules synced successfully.")


if __name__ == "__main__":
    main()
