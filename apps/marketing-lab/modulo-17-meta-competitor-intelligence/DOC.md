# Modulo 17 — Meta Competitor Intelligence & Benchmark (n8n + Business Discovery API + Gemini AI)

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
