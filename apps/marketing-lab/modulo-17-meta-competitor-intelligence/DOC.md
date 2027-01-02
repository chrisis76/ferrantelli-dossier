# Modulo 17 — Meta Competitor Intelligence & Benchmark (n8n + Business Discovery API + Gemini AI)

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Monitora in modo 100% legale e silenzioso i profili Instagram Business/Creator di riferimento del tuo settore (zero scraping, zero notifiche ai competitor), calcolando ritmo di pubblicazione, engagement rate, argomenti e hashtag strategici con Gemini AI.

## Come ricrearlo passo passo (Guida Didattica)

1. Importa su Google Drive il template `MarketingLab_Meta_DB_template.xlsx` (schede `4_Competitor_Target` e `5_Competitor_Storico`) e inserisci gli `@username` da monitorare.
2. Importa in n8n i 3 workflow da `WORKFLOW_N8N.md` (Monitor settimanale + Gemini, Dashboard GET, Preview POST protetto da PIN e tetto 10/giorno).
3. Imposta il tuo PIN segreto in `x.env` e nel nodo `Validate PIN &amp; Rate Limit` di n8n.
4. Apri `index.html` per confrontare follower, ER, post/giorno, ultimi 10 post e testare nuovi profili al volo in sessione.
<!-- MKLAB:DIDACTIC:END -->

---

Sistema automatizzato di **competitor intelligence legale e passiva su Instagram** (senza scraping e senza notifiche ai profili osservati), costruito su **Meta Business Discovery API (`v27.0`)**, **n8n**, **Google Gemini AI (`gemini-3-flash-preview`)**, **Google Sheets (`MarketingLab_Meta_DB`)** e **Telegram**.

## Architettura dei 3 Workflow n8n (`Europe/Rome`)

| Workflow | ID n8n | Stato | Ruolo |
| :--- | :--- | :--- | :--- |
| **`Modulo17_Competitor_Monitor`** | `voxFcxPHsc3JVavK` | `Bozza` (`Manual` + `Schedule Lun 08:30`) | Legge `4_Competitor_Target` (`active=TRUE`) e `5_Competitor_Storico`, interroga `Business Discovery API v27.0` sugli ultimi **25 post pubblici**, calcola delta follower, frequenza (`post/giorno`, `post/settimana`, ore medie tra post), formato prevalente ed ER stimato, passa le caption a **Gemini AI** per estrarre argomenti e hashtag strategici, appende la riga su `5_Competitor_Storico` e invia il report su **Telegram**. |
| **`Modulo17_Competitor_Dashboard_Webhook (GET)`** | `JzKJMRZOHvcsUueQ` | `Active` | Endpoint live `GET /webhook/mod17-competitor-stats` (CORS `*`, sola lettura) che legge `4_Competitor_Target` e `5_Competitor_Storico` e alimenta la dashboard `index.html`. |
| **`Modulo17_Competitor_Preview_Webhook (POST)`** | `eGiftAiCx8i5qwJf` | `Active` | Endpoint protetto `POST /webhook/mod17-competitor-preview` per testare nuovi competitor **solo nella sessione del browser** (senza scrivere su Google Sheets). Protetto da **PIN lato server**, validazione regex dello username, **tetto massimo globale di 10 analisi/giorno** (reset a mezzanotte `Europe/Rome`) e **cache giornaliera per username** (0 quota scalata su ricerche ripetute o profili non trovati). |

## Database Unificato (`MarketingLab_Meta_DB` su Google Sheets)
- **`4_Competitor_Target`** (`A:D`): `username`, `category`, `active`, `notes`. Pre-popolato con 3 benchmark pubblici italiani (`@giallozafferano`, `@will_ita`, `@geopop`), liberamente sostituibili senza toccare codice.
- **`5_Competitor_Storico`** (`A:R`, 18 colonne): `snapshot_id`, `collected_at`, `username`, `name`, `followers_count`, `followers_delta`, `media_count`, `avg_likes`, `avg_comments`, `engagement_rate_est`, `top_post_likes`, `top_post_permalink`, `posts_per_day`, `posts_per_week`, `avg_hours_between_posts`, `top_format`, `topics`, `generated_tags`.

## Pagina online (`index.html`) e Dashboard
- **Livello divulgativo:** spiegazione chiara di cosa è accessibile legalmente via API vs cosa resta privato, **diagramma SVG in 6 passaggi** con icone dei software (`Google Sheets`, `n8n`, `Meta Graph API`, `Gemini AI`, `Storico DB`, `Telegram + Dashboard`) e 6 card descrittive passo-passo.
- **Cruscotto live & statico:** caricamento automatico da `data/competitor_report.json` + pulsante `↻ Aggiorna da n8n (locale)`. Mostra KPI riepilogativi, 3 grafici a barre (Follower, Engagement Rate stimato, Frequenza `post/giorno`), tabella comparativa con link al Top Post e **card editoriali AI** con ritmo, formato dominante, orario di picco, argomenti, tag generati da Gemini e **pannello espandibile degli ultimi 10 post (titolo, estratto caption, formato, data, like e commenti)**.
- **Test Competitor al volo (Solo Sessione):** form protetto da PIN con badge `Quota oggi: X / 10` e impostazioni endpoint (default `http://localhost:5678`, configurabile con URL `ngrok` salvato solo nel `localStorage` del browser). I profili testati vivono solo in `sessionStorage`.
- **Analisi Build vs Buy:** tabella comparativa tra soluzione custom (`0 €/mese`), Meta Ad Library, SaaS mid-market e suite enterprise.

## Sicurezza & OPSEC
- **0 tracker, 0 CDN esterne, 0 segreti nel front-end:** nessun token Meta, chiave Gemini, PIN o URL ngrok personale è presente in `index.html` o nei file committati su GitHub.
- Tutti i segreti risiedono in `x.env` (escluso da `.gitignore`, inclusa la chiave `MOD17_PREVIEW_PIN`) e nelle credenziali criptate di n8n (`Meta Page Token`, `Google Sheets account`, `Google Gemini(PaLM) Api account 2`, `Telegram account`).

## Guide e Documentazione della Cartella
- [`modulo_17_doc_md.md`](./modulo_17_doc_md.md) — Specifiche formative, obiettivi e piano di attuazione completato.
- [`modulo_17_competitor_analysis_instagram_facebook_api.md`](./modulo_17_competitor_analysis_instagram_facebook_api.md) — Guida tecnica API Competitor (Instagram Business Discovery vs Facebook).
- [`modulo_17_mappa_build_vs_buy.md`](./modulo_17_mappa_build_vs_buy.md) — Mappa decisionale Build vs Buy e confronto tool di mercato.
- [`modulo_17_piano_studio_blueprint_e_skillshop.md`](./modulo_17_piano_studio_blueprint_e_skillshop.md) — Percorso di studio parallelo Meta Blueprint & Google Skillshop.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Meta for Developers — Le mie App](https://developers.facebook.com/apps/)** — Creazione app, App ID, App Secret, aggiunta prodotti Marketing API e Instagram/Facebook Login, passaggio Development/Live. *(chiavi `x.env`: `META_APP_ID`, `META_APP_SECRET`)*
- **[Graph API Explorer](https://developers.facebook.com/tools/explorer/)** — Generazione User Access Token iniziale con scelta permessi (pages_*, instagram_*) e test query Graph API v27.0. *(chiavi `x.env`: `META_USER_ACCESS_TOKEN`, `META_PAGE_ID`, `META_IG_USER_ID`)*
- **[Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/)** — Verifica scadenza token (Never/Data Access), tipo token (USER vs PAGE) e permessi effettivamente attivi. *(chiavi `x.env`: `META_PAGE_ACCESS_TOKEN`, `META_CAPI_ACCESS_TOKEN`)*
- **[Meta Business Suite / Business Settings](https://business.facebook.com/)** — Collegamento Pagina Facebook ↔ Instagram Creator/Business, gestione Portfolio Business e ruoli amministratore. *(chiavi `x.env`: `META_PAGE_ID`, `META_IG_USER_ID`)*
- **[Meta Ad Library (Libreria Inserzioni)](https://www.facebook.com/ads/library/)** — Ispezione pubblica e gratuita delle inserzioni attive dei competitor su Facebook e Instagram.
- **[Meta Blueprint (Corsi ufficiali)](https://www.facebook.com/business/learn)** — Percorso di studio gratuito ufficiale su Meta Ads, aste, Learning Phase e attribuzione.
- **[Google Cloud Console — Credenziali & API](https://console.cloud.google.com/apis/credentials)** — Creazione OAuth2 Client ID/Secret per n8n e abilitazione GA4 Data API, Admin API, Google Sheets API e Drive API. *(chiavi `x.env`: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`)*
- **[Google AI Studio — Chiavi Gemini API](https://aistudio.google.com/apikey)** — Creazione chiave API Gemini (usata per bozze editoriali Mod. 18, report settimanale AI e analisi temi/tag competitor Mod. 17). *(chiavi `x.env`: `GEMINI_API_KEY`)*
- **[Google Sheets (Database Marketing Lab)](https://docs.google.com/spreadsheets/)** — Gestione dei fogli MarketingLab_Meta_DB (0_Config … 6_CAPI_Log) e Marketing Lab - Storico Mod 09.
- **[Google Skillshop (Corsi ufficiali)](https://skillshop.withgoogle.com/)** — Certificazioni gratuite ufficiali su Google Ads Search, Measurement e Google Analytics 4.
- **[Telegram @BotFather](https://t.me/BotFather)** — Creazione bot Telegram (/newbot) e recupero del Bot Token per report, alert e intake editoriale. *(chiavi `x.env`: `TELEGRAM_BOT_TOKEN`)*
- **[Telegram @userinfobot (Chat ID)](https://t.me/userinfobot)** — Recupero rapido del proprio chat_id numerico da autorizzare nei filtri di sicurezza dei workflow n8n. *(chiavi `x.env`: `TELEGRAM_CHAT_ID`)*
- **[n8n Locale (Dashboard & Credenziali)](http://localhost:5678)** — Gestione workflow, esecuzioni, credenziali criptate e generazione API Key (Settings → n8n API). *(chiavi `x.env`: `N8N_API_KEY`)*
- **[ngrok Dashboard (Tunnel pubblico)](https://dashboard.ngrok.com/)** — Recupero authtoken e dominio statico gratuito per esporre in HTTPS i webhook n8n locali verso siti online. *(chiavi `x.env`: `NGROK_AUTHTOKEN`, `NGROK_DOMAIN`)*

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Dashboard benchmark con diagramma SVG a 6 passaggi (incluso Gemini AI), 3 grafici a barre (Follower, ER, Frequenza `post/giorno`), tabella comparativa, card editoriali AI con ultimi 10 post espandibili, form di test in sessione protetto da PIN e tabella Build vs Buy + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Snapshot statico `data/competitor_report.json` + Webhook GET live n8n (`mod17-competitor-stats` da `MarketingLab_Meta_DB`) + Webhook POST protetto da PIN/cache/tetto 10 al giorno (`mod17-competitor-preview`) che interroga Business Discovery API `v27.0` e Gemini AI.
- **Perché l'abbiamo costruito così:** Consente benchmark reali e test al volo in sessione senza sporcare Google Sheets, senza scraping e senza mai esporre token o PIN nel browser.
- **Alternative possibili:** Usare Metricool (piani a pagamento per più competitor), Fanpage Karma, Sprout Social o Brandwatch.

---

## Workflow n8n Importabile (JSON Sanitizzato)

- **[Apri `WORKFLOW_N8N.md`](./WORKFLOW_N8N.md)** — Descrizione dei nodi, link di ricerca guida n8n su Google e **JSON completo pronto da copiare e incollare (`Ctrl + V`) su n8n** (0 segreti esposti).
