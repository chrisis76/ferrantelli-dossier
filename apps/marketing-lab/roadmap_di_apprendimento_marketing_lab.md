# Roadmap di Apprendimento — Digital Marketing, Tracking, Ads & Automazione

Documento di riferimento completo che raccoglie:
1. **Stato dell'arte del laboratorio** (moduli già realizzati e flussi attivi).
2. **Strategia per fare pratica su piattaforme reali** (sandbox ufficiali e ambienti sicuri).
3. **Roadmap progressiva di studio e pratica** per passare dalle simulazioni ai dati reali.

> **Setup da zero & rubrica console esterne:** vedi [`GUIDA_SETUP_DA_ZERO.md`](./GUIDA_SETUP_DA_ZERO.md) (cosa configurare manualmente su Meta, Google, Telegram, GitHub, n8n vs cosa fa in automatico il Lab) e la pagina interattiva [`setup-e-link/index.html`](./setup-e-link/index.html).

---

## Parte 1 — Cosa abbiamo già costruito (Moduli 01–19)

Il progetto **Marketing Lab** è un ambiente didattico e operativo modulare basato su HTML, CSS e JavaScript puro (ospitabile su GitHub Pages e testabile in locale con VS Code + Live Server), integrato con **n8n**, **Google Sheets** e **Google Analytics 4 Data API**.

### Mappa dei moduli
| Modulo | Focus | Stato | File principali |
| :--- | :--- | :--- | :--- |
| **01 - Tracking & Fondamenta** | Eventi base e `window.dataLayer` | Completato | `index.html`, `js/tracking.js`, `docs/01_modulo_tracking.md` |
| **02 - SEO, GEO & Dati Strutturati** | Ottimizzazione per motori e AI | Completato | `docs/02_modulo_seo_geo.md` |
| **03 - Paid Media, UTM & Tool** | Parametri UTM e link tracciati | Completato | `docs/03_modulo_utm_ads.md` |
| **04 - Dashboard Read-Only** | Visualizzazione sintetica dati | Completato | `docs/04_modulo_dashboard.md` |
| **06 - Lead & Funnel** | Acquisizione lead, attribuzione `utm_*` e invio a n8n | Attivo | `modulo-06-lead-funnel/` (workflow `lead-demo`) |
| **07 - Monetizzazione & AdSense** | Calcolo **CTR**, **CPC**, **eCPM**, **RPM pagina** con **scorporo IVA** | Attivo | `modulo-07-monetizzazione-adsense/index.html`, `DOC.md`, `metriche-adsense.md` |
| **08 - Costi Campagne & Operativi** | Registro **Meta Ads**, **Google Ads**, **Tool/SaaS** con **scorporo IVA** e **CPL** | Attivo | `modulo-08-costi-campagne/index.html`, `DOC.md`, `metriche-costi-iva.md` |
| **09 - Report Costi/Ricavi & n8n** | Consolidamento Mod. 06/07/08, **Margine**, **ROI**, **ROAS**, **Saldo IVA** e invio a **Telegram** (Production URL `/webhook/`) | Attivo | `modulo-09-report-costi-ricavi/index.html`, `DOC.md` |
| **10 - DataLayer Lead & Tracking GTM/GA4** | Evento `generate_lead`, parametri tecnici, integrazione n8n/EspoCRM e report Looker Studio | Attivo | `modulo-10-datalayer-lead/index.html`, `DOC.md`, `metriche-datalayer-lead.md` |
| **11 - GDPR, CMP & Consent Mode v2** | Banner cookie simulato, 4 segnali Consent Mode v2, Basic vs Advanced Mode e tag `consent_updated` | Attivo | `modulo-11-gdpr-consent-mode/index.html`, `DOC.md`, `metriche-consent-mode.md` |
| **12 - Automazione Avanzata n8n & GA4** | Storico automatico su Google Sheets, report mensile schedulato (`Schedule Trigger`) e lettura dati reali tramite **GA4 Data API (`getReport`)** | Attivo | `12-automazione-avanzata-n8n-ga4/DOC.md`, `index.html` (copertina) |
| **13 - Studio & Certificazioni (Google, Meta, LinkedIn)** | Hub interattivo su **Google Skillshop** (GA4, Measurement, Search), **Meta Blueprint** (Buying, Creative, Science, DSA) e **LinkedIn Marketing Labs** (B2B, ABM, CAPI) con tracker progressi, confronto 3 piattaforme, tutor Gemini evergreen e quiz 12 domande | Attivo | `modulo-13-studio_da_eseguire/` (`index.html`, `DOC.md`, `data/study_plan.json`) |
| **14 - Meta Ads Sandbox & MCP Server** | Integrazione **Meta Marketing API** in sandbox (`Campaign` + `Ad Set` in `PAUSED`), server **MCP** (`12 tool`), esploratore endpoint/targeting, dashboard HTML report/explorer, simulatore *What-If* con esportazione `adset_config.json`, storico CSV + alert **Telegram** e workflow demo n8n | Attivo | `modulo-14-meta-sandbox/` (`index.html`, `explore.html`, `simulator.html`, `meta_mcp_server.py`, `DOC.md`), `GUIDA_CAPI_N8N_PRODUZIONE.md` |
| **15 - Pixel Opt-in, CAPI v27.0 & GA4 MP** | Tracking parallelo reale a 0 €: consenso condiviso (`shared/consent.js`), Meta Pixel opt-in (`1760443222373617`), **Meta CAPI v27.0** (`Test Events`), **Google GA4 Measurement Protocol** (`mp/collect`), workflow n8n `Modulo15_Meta_GA4_CAPI_Bridge` (hash `SHA-256`, `website` + `physical_store` POS/Stripe), log su `6_CAPI_Log` e verifica deduplicazione `event_id` | Attivo | `modulo-15-meta-pixel/` (`index.html`, `DOC.md`, `01-*.md`, `02-*.md`, `03-*.md`), `shared/consent.js` |
| **16 - Social Publishing & Organic Analytics** | Pubblicazione reale FB (`Labradoors`) + IG Creator (`@ferrantellichristian`) via Graph API `v27.0`, token permanente (`PAGE`, 13 permessi), script Python, 3 workflow n8n (`Meta_publish_trigger`, `Post Stats Monitor`, `Stats API Webhook GET`) e dashboard HTML live/statica | Attivo | `modulo-16-social-publishing-analytics/` (`index.html`, `modulo_16_implementazione_reale_e_metriche.md`, script `.py`) |
| **17 - Competitor Intelligence & Benchmark** | Business Discovery API `v27.0` (25 post/profilo) + **Gemini AI** (temi e hashtag) su 3 benchmark IT (`@giallozafferano`, `@will_ita`, `@geopop`), schede `4_Competitor_Target` + `5_Competitor_Storico` (18 col.), **3 workflow n8n** (`Monitor`, `Dashboard Webhook GET`, `Preview Webhook POST` protetto da PIN + tetto 10/giorno + cache), ultimi 10 post con titolo/caption e mappa Build vs Buy | Attivo | `modulo-17-meta-competitor-intelligence/` (`index.html`, `DOC.md`, `data/competitor_report.json`) |
| **18 - Meta Editorial Automation Pipeline** | Pipeline editoriale end-to-end su n8n (**WF #0 Intake AI multi-formato**, **WF #1 Publisher Auto** protetto in bozza, **WF #2 Analytics Sync** 2 rami), database `MarketingLab_Meta_DB` (4 schede) e upload automatico media su `chrisis76/marketinglab-media` | Attivo | `modulo-18_meta_automation/` (`index.html`, `DOC.md`, `wf0_*.md`, `wf1_*.md`, `wf2_*.md`) |
| **19 - Osservatorio Paragoni Software (Build vs Buy)** | Confronto aggiornabile tra tutti i 18 moduli del Marketing Lab (0 €/mese) e 14 software SaaS di mercato (**Adspirer**, **Adalysis**, **Metricool**, **Sprout Social**, **Zapier**, **Supermetrics**, **Stape**, **Semrush**, ecc.) con database JSON, report MD e dashboard comparatore testa-a-testa | Attivo | `modulo-19-paragoni_software/` (`index.html`, `DOC.md`, `paragoni_software_report.md`, `data/software_comparisons.json`) |

### Architettura dati e automazioni attive
- **Persistenza locale (`localStorage`):**
  - `marketing_lab_mod06_leads` → lead e parametri UTM del Modulo 06.
  - `m07_adsense_snapshots` → snapshot ricavi (imponibile + aliquota IVA) del Modulo 07.
  - `m08_costs_entries` → spese campagne e operative (imponibile + aliquota IVA, clic e lead) del Modulo 08.
- **Archivio Cloud (Google Sheets):**
  - File **`Marketing Lab - Storico Mod 09`** su Google Drive con schede `Storico` (log automatico singoli invii) e `Riepilogo` (tabella aggregata tramite formule automatiche).
- **Gestione fiscale uniforme:** scorporo IVA automatico (`Imponibile = Totale ÷ (1 + Aliquota/100)`) con default `22%`; tutte le metriche di marketing (**CPC**, **eCPM**, **RPM**, **CPL**, **ROI**, **ROAS**) sono calcolate sull'imponibile netto, mentre il **Saldo IVA** è gestito separatamente.
- **Navigazione incrociata:** header compatti allineati su desktop per saltare direttamente tra **Mod. 07**, **Mod. 08** e **Mod. 09**.
- **Workflow n8n separati e attivi (Published):**
  1. **`lead-demo` (Modulo 06):** real-time per ogni singolo lead inviato.
  2. **`Report Costi-Ricavi Mod. 09` (Tempo reale):** `Webhook (POST Production URL /webhook/)` → `Telegram` + `Google Sheets (Append Row su Storico)`.
  3. **`Riepilogo Mensile Mod. 09` (Schedulato — Modulo 12):** `Schedule Trigger` (1° del mese, ore 09:00 `Europe/Rome`) → `Google Sheets (Get Row(s) su Riepilogo)` → `Google Analytics (getReport, Execute Once)` → `Code (JS)` → `Telegram (Send Message, Parse Mode HTML)`.
  4. **`Modulo 14 - Meta Ads Insights & Alert (Sandbox Demo)` (`gCuu9H0Y1sIEVaix`, inattivo):** `Manual Trigger` → `Load Meta Insights Demo` → `Compare vs History & Build Alert` → `Send Telegram Report` (`Telegram account 2` / `MarketRep_bot`).
     - *Regola di sicurezza:* Bot Token Telegram, chiavi Meta e credenziali OAuth2 Google restano sempre e solo in `x.env` (locale) e nelle credenziali criptate di n8n, mai nei file JSON/CSV esportati o nel front-end.

### Dettaglio Modulo 14 — Meta Ads Sandbox, MCP & Simulazione
- **Server MCP (`meta_mcp_server.py`, `mcp 2.x`):** 12 tool esposti ad Antigravity (`list_campaigns`, `create_paused_campaign`, `set_campaign_status`, `list_adsets`, `create_paused_adset`, `list_ads`, `search_targeting_options`, `check_token_permissions`, `get_account_insights`, `list_connected_pages`, `get_page_posts`, `list_businesses`).
- **Pipeline Python & reportistica HTML (zero tracker, zero CDN esterne):**
  - `export_meta_report.py` → `data/meta_report.json` + `data/meta_campaigns.csv` → visualizzati in `index.html`.
  - `explore_sandbox.py` → `data/meta_explore.json` (8/9 endpoint accessibili, targeting `/search`, validazione a secco `validate_only=True`) → visualizzato in `explore.html`.
  - `generate_insights_demo.py` → `data/meta_insights_demo.json` + `.csv` (**dati simulati** con lo schema reale di `AdAccount.get_insights()`).
  - `history_report_telegram.py` → storico locale su `data/meta_history_demo.csv` (con 3 mesi seedati), calcolo `delta_cpc`, `delta_ctr`, risparmio stimato e click extra, più invio report su Telegram.
  - `simulator.html` → calcolatore *What-If* lato browser (budget settimanale/mensile, consiglio euristico di allocazione, micro-descrizioni KPI ed esportazione `adset_config.json` pronto per Python/MCP).
- **Riscontri reali emersi dalla Sandbox:**
  - **EU Digital Services Act (`error_subcode 3858081`):** con targeting `IT`, Meta richiede `dsa_beneficiary` e `dsa_payor` sull'Ad Set.
  - **Development Mode (`error_subcode 1885183`):** la creazione di nuovi `AdCreative` via `object_story_spec` richiede l'app in modalità Live/Public (lasciata intenzionalmente in *Development Mode* per sicurezza).
- **Promemoria passaggio in produzione:** vedi `GUIDA_CAPI_N8N_PRODUZIONE.md` (Meta Pixel vs CAPI, equivalenti Google `sGTM` / `Measurement Protocol` / `Enhanced Conversions`, ruoli EspoCRM vs Sheets/Supabase e template n8n).

### Dettaglio Modulo 17 — Meta Competitor Intelligence & Benchmark (Completato — Gennaio 2027)
- **Architettura attiva:** database unificato `MarketingLab_Meta_DB` (`4_Competitor_Target` con `@giallozafferano`, `@will_ita`, `@geopop` + `5_Competitor_Storico` con 18 colonne inclusi frequenza, formato dominante, temi e tag AI) e **3 workflow n8n coordinati**:
  - **`Modulo17_Competitor_Monitor` (`voxFcxPHsc3JVavK`, `active=False`):** `Manual` + `Schedule (Lun 08:30)` → legge i target attivi → `Business Discovery API v27.0` (ultimi 25 post pubblici con `caption` e `timestamp`) → calcola delta follower, `posts_per_day`, `posts_per_week`, `avg_hours_between_posts`, `top_format`, ER stimato → nodo **`Gemini Topic & Tag Analyzer`** (`gemini-3-flash-preview`, `jsonOutput: true`) → salva in `5_Competitor_Storico` → invia report su Telegram.
  - **`Modulo17_Competitor_Dashboard_Webhook (GET)` (`JzKJMRZOHvcsUueQ`, `active=True`):** endpoint live `GET /webhook/mod17-competitor-stats` (CORS `*`) per aggiornare `index.html`.
  - **`Modulo17_Competitor_Preview_Webhook (POST)` (`eGiftAiCx8i5qwJf`, `active=True`):** endpoint per testare nuovi competitor **solo nella sessione del browser** (senza scrivere su Sheets), protetto da **PIN lato server** (`MOD17_PREVIEW_PIN` in `x.env`), validazione regex username, **tetto massimo 10 analisi/giorno** (`Europe/Rome`) e **cache giornaliera per username**.
- **Dashboard `index.html` (0 tracker, 0 CDN, 0 segreti):** diagramma SVG in 6 passaggi (incluso Gemini AI) + 6 card esplicative, grafici Follower/ER/Frequenza, tabella comparativa, card editoriali AI con pannello espandibile degli **ultimi 10 post (titolo, estratto caption, formato, data, like e commenti)**, form di test in sessione con PIN e tabella Build vs Buy.

### Dettaglio Modulo 18 — Meta Editorial Automation Pipeline (Completato — Gennaio 2027)
- **Architettura attiva:** database Google Sheets `MarketingLab_Meta_DB` (`0_Config`, `1_Calendario` 26 colonne, `2_Metrics_Log` 23 colonne, `3_Audience_Audit` 11 colonne), repo media `chrisis76/marketinglab-media` e **5 workflow n8n coordinati**:
  - **WF #0 (`KtLggnWIUyH8ZjQ0`, `active=True`, 39 nodi):** Intake multi-formato Telegram (`PHOTO`, `VIDEO <= 20 MB`, `VIDEO_TOO_LARGE`, `URL` con conversione `/blob/` → `raw`, `TEXT`), upload GitHub Media, 3 varianti Gemini AI, pulsante **`✏️ Modifica testo/tag`** direttamente in chat e **Smart Schedule** consigliato da `3_Audience_Audit` (`⚡ Subito`, `🤖 Momenti migliori` con split FB/IG su orari diversi, `⭐ Orario unico consigliato`).
  - **WF #1 (`ydpWFk23p9vMXDdL`, `active=False`, 25 nodi):** Publisher `v27.0` (`540894953024301` + `17841476275229230`), supporto parallelo **`BOTH`**, **Reel con polling** (`FINISHED`/`ERROR`/`EXPIRED`), `IMAGE`, `LINK` (`external_link`), `TEXT`, filtro **`status = SCHEDULED` + `publish_at <= now`** e `Schedule (15 min)` in standby; **tutti gli 11 nodi HTTP/Update restano `disabled: true`** per sicurezza.
  - **WF #2 (`D5vfFLISWEM0MfDI`, `active=False`, 30 nodi):** Sola lettura `GET` su `v27.0` (`2_Metrics_Log` multi-post con scale `0–1`, metriche Reel IG e `fb_reels_total_plays` FB verificate su **`461` views reali**; `3_Audience_Audit` con `Extract Last Followers` e conversione `America/Los_Angeles` → `Europe/Rome`).
  - **WF #3 (`mqDQsHmVEbU6UpxS`, `active=False`, 8 nodi):** Report settimanale AI (`Schedule Lun 09:00` + `Manual`) con Gemini Coach e invio su Telegram (`executeOnce: true`).
  - **WF #3b (`bNeRRnCeh4YawmGi`, `active=True`, 6 nodi):** Webhook live `GET /webhook/mod18-dashboard-stats` (CORS `*`) + snapshot statico `data/mod18_dashboard.json` per alimentare `index.html` (KPI, barre stato coda, grafico SVG andamento follower IG/FB con marker post e tabella impatto post → delta).
- **Checklist implementazioni Modulo 18:**
  - [x] **WF #0 multi-formato + `✏️ Modifica testo/tag` + Smart Schedule** (con split automatico FB/IG per `🤖 Momenti migliori`).
  - [x] **WF #1 completo (`v27.0`, `BOTH`, Reel polling, `external_link`, `publish_at <= now`, `Schedule 15 min`)** in sicurezza (`active=False`, 11 nodi `disabled: true`).
  - [x] **WF #2 verificato su dati reali (`461` views)** con fix `Extract Last Followers`, `saved`/`post_clicks`, `runOnceForEachItem`, `Europe/Rome`, scale `0–1`, Reel IG e `fb_reels_total_plays`.
  - [x] **WF #3 (Report settimanale AI) + WF #3b (Webhook live) + `index.html` completa** (spiegazione semplice + diagrammi SVG con icone sistemi + cruscotto live/statico + grafico timeline follower e tabella impatto post → delta).
  - [ ] **Attivazione finale in produzione (quando pronta):** accendere lo `Schedule` su WF #2 (giornaliero) e WF #3 (lunedì 09:00) e riabilitare i nodi di pubblicazione di WF #1 solo al momento del go-live.

### Dettaglio Modulo 19 — Osservatorio Paragoni Software (Build vs Buy — Gennaio 2027)
- **Database aggiornabile (`data/software_comparisons.json`):** raccoglie la mappatura dei moduli (`Mod. 01`–`Mod. 18`) e le schede di **14 software SaaS di mercato** (inclusi **Adspirer**, **Adalysis**, **Metricool**, **Meta Business Suite**, **Buffer/Later/PostPickr**, **Sprout Social/Hootsuite**, **Manychat**, **Zapier/Make**, **Supermetrics/Funnel.io**, **Triple Whale/Hyros**, **Stape/Elevar**, **Cookiebot/Iubenda**, **HubSpot/ActiveCampaign**, **Semrush/Ahrefs**).
- **Dashboard interattiva (`index.html`, 0 tracker, 0 CDN):** KPI economici di risparmio stimato, comparatore diretto **Testa a Testa** (SaaS vs Marketing Lab), filtri per categoria/modulo/ricerca e matrice completa cliccabile Moduli 01–18.
- **Report analitico (`paragoni_software_report.md` + `DOC.md`):** approfondimento su Adspirer e Adalysis, tabella comparativa completa e procedura per aggiungere nuovi software al JSON.

### Dettaglio Modulo 15 — Pixel, CAPI, Dati Offline & POS
- **`docs/01-offline-pos-stripe-vs-shopify.md`:** unificazione della vecchia Offline Conversions API dentro la CAPI verso un unico Dataset, confronto costi/integrazione **Stripe Terminal (POS)** vs **Shopify / Shopline**, panoramica strumenti di terze parti (Stape + sGTM, Elevar, Segment, Tealium, n8n/Zapier, Triple Whale, Hyros, Cometly, LeadJourney, Dreamdata) ed esempio di payload `action_source: "physical_store"`.
- **`docs/02-pixel-dataset-capi-architettura.md`:** funzionamento tecnico di Meta Pixel e Dataset (`_fbp`, `_fbc`, Advanced Matching), architettura parallela **Pixel (browser) + CAPI (server/n8n)**, deduplicazione tramite `event_id` e `event_name` (finestra ~48 ore), vincoli privacy UE e documentazione ufficiale Google/Meta.
- **`docs/03-lab-form-n8n-simulazione.md` *(To-do di integrazione)*:** specifica pratica da applicare ai moduli già esistenti (**Mod. 06 / 10 / 11 / 12**) senza richiedere un Business Portfolio reale (mock `fbqMock` in console + normalizzazione e hash SHA-256 in n8n + verifica verso `webhook.site` o Google Sheets).

---

## Parte 2 — Stack modulare vs Software "tutto in uno"

Per imparare davvero come funziona il digital marketing moderno conviene mantenere uno **stack modulare** invece di affidarsi subito a un singolo gestionale *all-in-one*:

- **Raccolta e tracciamento:** `window.dataLayer` → **Google Tag Manager (GTM)** → **GA4** (+ Pixel / CAPI Meta).
- **Acquisizione e CRM:** form/landing page → **n8n** → CRM (es. EspoCRM) o Google Sheets.
- **Reportistica e BI:** **Looker Studio** collegato a GA4, fogli Google o esportazioni CSV.
- **Automazione e notifiche:** **n8n** + **Telegram** / email.

Comprendere come i dati fluiscono tra questi strumenti rende facile adattarsi a qualsiasi software aziendale in futuro.

---

## Parte 3 — Come testare su piattaforme reali senza rischi

Evita account falsi o "usa e getta" (spesso bloccati da Google e Meta). Usa invece questi ambienti ufficiali:

1. **Google Analytics 4 — Demo Account (gratuito, dati reali):**
   - Accesso in sola lettura a due proprietà reali (*Google Merchandise Store* e *Flood-It!*).
   - Ideale per esercitarsi su funnel, segmentazione, attribution e collegamenti a **Looker Studio**.
2. **Meta Ads — Sandbox Mode (ufficiale per API):**
   - Da *Meta for Developers* → prodotto *Marketing API* → attiva la **Sandbox Mode**.
   - Crea un account pubblicitario di test senza metodo di pagamento per provare chiamate API da **n8n** senza spendere soldi né erogare annunci.
3. **Interfacce Ads (Meta Business Suite & Google Ads):**
   - Usa il tuo account reale creando campagne **in bozza o in pausa** per prendere confidenza con strutture, pubblici, keyword e offerte.
   - Su Meta puoi testare la *Conversions API (CAPI)* tramite la scheda **Test Events** del Pixel/Dataset.

---

## Parte 4 — Roadmap progressiva per continuare ad apprendere

### Fase 1 — Analytics & Dashboard (GA4 + Looker Studio)
- [x] Attiva il **GA4 Demo Account**.
- [x] Esplora i report di *Acquisizione traffico* (sorgente/mezzo, campagne UTM) e crea una *Esplorazione funnel*.
- [x] Collega GA4 a **Looker Studio** e costruisci una dashboard con KPI principali (utenti, sessioni, conversioni, ricavi).

### Fase 2 — Tag Management & Tracking Reale (GTM + GDPR)
- [x] Crea un container gratuito su **Google Tag Manager**.
- [x] Collegalo al tuo **Marketing Lab** su GitHub Pages e usa la modalità **Preview (Tag Assistant)**.
- [x] Configura attivatori e tag per clic, invii form e lettura dei parametri `utm_*` da `window.dataLayer`.
- [x] Approfondisci la logica del **Consenso GDPR / CMP** (*Consent Mode*).
- [x] **[Mod. 15 → Consenso condiviso & Pixel Opt-in]** Creato `apps/marketing-lab/shared/consent.js` (Consent Mode v2 valido per tutto il Marketing Lab) e `modulo-15-meta-pixel/index.html` con generazione `event_id` univoco (`lead_<uuid>` / `pos_<uuid>`), caricamento opt-in del Meta Pixel reale (`1760443222373617`) solo dopo consenso marketing e lettura `_fbp` / `_fbc`.

### Fase 3 — Piattaforme Ads & Certificazioni Gratuite
- [ ] **Google Skillshop:** segui i corsi gratuiti su *Google Ads Search*, *Measurement* e *GA4*.
- [ ] **Meta Blueprint:** studia le basi di *Ads Manager*, struttura delle campagne (Campagna → Gruppo di inserzioni → Inserzione) e *Media Buying*.
- [x] Riprendi e completa i moduli teorici rimasti in attesa nel laboratorio (**02 SEO/GEO**, **03 Paid Media/UTM**, **04 Dashboard Read-Only**).

### Fase 4 — Test reale con micro-budget (opzionale)
- [ ] Lancia una piccola campagna reale (es. 20–50 € su un contenuto o progetto personale) per osservare:
  - approvazione annunci e tempi di erogazione;
  - aste, CPC, CTR e CPM reali rispetto alle simulazioni;
  - discrepanze tra i dati della piattaforma Ads e quelli di GA4;
  - fatturazione reale (IVA vs *reverse charge*).

### Fase 5 — Automazione avanzata (n8n + API reali) — **Completata (Gennaio 2027)**
- [x] Aggiungi un ramo parallelo al workflow del Modulo 09 per salvare uno storico mensile su **Google Sheets** (`Marketing Lab - Storico Mod 09`: schede `Storico` + `Riepilogo`).
- [x] Passa dal *Test URL* al **Production URL** (`/webhook/`) del Webhook n8n e verifica lo **Schedule Trigger** per report periodici automatici (`Europe/Rome`).
- [x] Leggi dati reali in n8n tramite **GA4 Data API (`getReport`)** e **Admin API** (OAuth2), unendoli ai dati economici in un unico report HTML su **Telegram**.
- [x] **[Mod. 15 → n8n Webhook `lead-meta-capi` REALE]** Creato `Modulo15_Meta_GA4_CAPI_Bridge (POST)` (`WzjQJMYQnxDWahXZ`, attivo): controllo GDPR `IF consent_marketing === true`, hash `SHA-256` pure-JS, invio reale a **Meta CAPI `v27.0`** (`Test Events`, `events_received=1`) e **Google GA4 Measurement Protocol** (`HTTP 204`), supporto `website` e `physical_store` (Stripe Terminal) e log su `6_CAPI_Log`.
- [x] **[Mod. 15 → Verifica deduplicazione reale]** Validata la checklist a 7 punti (consenso bloccato `GDPR OK`, `event_id` identico Browser/Server, `em`/`ph` SHA-256, zero segreti client-side) su eventi reali ricevuti da Meta Events Manager e GA4.

---

## Checklist rapida per la manutenzione del progetto
- Quando modifichi i dati di esempio nel codice, fai `Ctrl + F5` e clicca **Ripristina esempi** per sovrascrivere i vecchi dati rimasti in `localStorage`.
- Tieni sempre separati i workflow n8n per funzioni diverse (lead in tempo reale vs report economici periodici).
- Rimuovi eventuali righe di test dalla scheda `Storico` su Google Sheets per far calcolare a `Riepilogo` solo i dati reali.
- Conserva il Client Secret OAuth2 di Google Cloud in un gestore di password.
- Controlla occasionalmente la scheda **Executions** in n8n dopo il 1° del mese alle 09:00.