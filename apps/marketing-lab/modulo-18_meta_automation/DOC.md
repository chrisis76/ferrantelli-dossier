# Modulo 18 — Meta Editorial Automation Pipeline (n8n + AI + Sheets)

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Un assistente editoriale completo dentro Telegram: mandi una foto, un video, un link o un'idea, Gemini genera 3 bozze con hashtag, tu scegli una proposta oppure premi `✏️ Modifica testo/tag` per scrivere i tuoi valori in chat, imposti lo Smart Schedule (orari migliori separati per FB e IG) e il sistema traccia automaticamente i risultati.

## Come ricrearlo passo passo (Guida Didattica)

1. Importa su Google Drive `MarketingLab_Meta_DB_template.xlsx` (schede `0_Config`, `1_Calendario`, `2_Metrics_Log`, `3_Audience_Audit`) e crea un repo GitHub pubblico per i media.
2. Configura in n8n le credenziali criptate (Telegram, Google Sheets, Gemini AI, GitHub, Meta Page Token).
3. Importa i 5 workflow da `WORKFLOW_N8N.md` (WF #0 Intake AI, WF #1 Publisher protetto, WF #2 Analytics, WF #3 Weekly Coach, WF #3b Webhook Dashboard).
4. Invia una foto al bot Telegram per testare le 3 bozze, la modifica manuale in chat e lo Smart Schedule prima di abilitare la pubblicazione reale.
<!-- MKLAB:DIDACTIC:END -->

---

Sistema editoriale end-to-end **human-in-the-loop** per la gestione completa di contenuti su **Facebook** e **Instagram**, costruito su **n8n**, **Google Gemini**, **Telegram**, **GitHub Media (`chrisis76/marketinglab-media`)**, **Google Sheets (`MarketingLab_Meta_DB`)** e **Meta Graph API (`v27.0`)**.

## Architettura dei 5 Workflow n8n

| Workflow | ID n8n | Stato | Ruolo |
| :--- | :--- | :--- | :--- |
| **`Modulo18_Meta_Intake_AI_Telegram`** (WF #0) | `KtLggnWIUyH8ZjQ0` | `Active` (39 nodi) | Intake multi-formato da Telegram (`PHOTO`, `VIDEO <= 20 MB`, `VIDEO_TOO_LARGE`, `URL` con conversione `/blob/` → `raw`, `TEXT`), upload media su GitHub, 3 varianti Gemini AI, pulsante **`✏️ Modifica testo/tag`** in chat e **Smart Schedule** consigliato da `3_Audience_Audit` (`⚡ Subito`, `🤖 Momenti migliori` con split FB/IG, `⭐ Orario unico consigliato`). |
| **`Modulo18_Meta_Publisher_Auto`** (WF #1) | `ydpWFk23p9vMXDdL` | `Bozza` (25 nodi) | Legge le righe `SCHEDULED` con `publish_at <= now` (`Schedule 15 min` + `Manual`), supporta `BOTH` parallelo, `VIDEO/REEL` (con polling `FINISHED`/`ERROR`/`EXPIRED`), `IMAGE`, `LINK` (`external_link`) e `TEXT` su `v27.0`. Tutti gli 11 nodi HTTP/Update sono **`disabled: true`** per sicurezza. |
| **`Modulo18_Meta_Analytics_Sync`** (WF #2) | `D5vfFLISWEM0MfDI` | `Bozza` (30 nodi) | Sola lettura (`GET`) in 2 rami paralleli: metriche post multi-riga in `2_Metrics_Log` (23 colonne, scale `0–1`, metriche Reel IG e `fb_reels_total_plays` FB verificate su **`461` views**) e audit audience IG/FB in `3_Audience_Audit` (11 colonne, `Extract Last Followers`, conversione `America/Los_Angeles` → `Europe/Rome`). |
| **`Modulo18_Meta_Weekly_AI_Report`** (WF #3) | `mqDQsHmVEbU6UpxS` | `Bozza` (8 nodi) | Report settimanale AI (`Schedule Lun 09:00` + `Manual`): legge `1_Calendario`, `2_Metrics_Log` e `3_Audience_Audit` (`executeOnce: true`), chiede a Gemini 3 azioni operative e invia il riepilogo su Telegram. |
| **`Modulo18_Dashboard_Stats_Webhook (GET)`** (WF #3b) | `bNeRRnCeh4YawmGi` | `Active` (6 nodi) | Endpoint live `GET /webhook/mod18-dashboard-stats` (CORS `*`, zero invii Telegram) che alimenta il cruscotto di `index.html` e genera lo snapshot statico `data/mod18_dashboard.json`. |

## Pagina online (`index.html`) e Dashboard
- **Livello divulgativo:** spiegazione in parole semplici, 3 benefici concreti e diagramma SVG in 4 passaggi con icone dei software usati (`Telegram`, `n8n`, `Gemini`, `GitHub`, `Google Sheets`, `Facebook`, `Instagram`).
- **Cruscotto live & statico:** 6 KPI, barre di stato della coda editoriale, schede audience, **grafico SVG andamento follower nel tempo** con marker `📌` dei post pubblicati, tabella **Impatto Post → Delta Follower** e dettaglio per singolo post (`data/mod18_dashboard.json` + pulsante `↻ Aggiorna da n8n (locale)`).
- **Livello tecnico:** diagramma SVG dei 3 moduli + Hub centrale, schede dei workflow, schema `MarketingLab_Meta_DB`, matrice multi-formato e link a tutta la documentazione `.md`.

## Sicurezza & OPSEC
- Nessun token, API key o credenziale è presente nel front-end o nei file committati su Git.
- Tutti i segreti risiedono in `x.env` (escluso da `.gitignore`) e nelle credenziali criptate di n8n (`Telegram account`, `Google Sheets account`, `Google Gemini(PaLM) Api account 2`, `Meta Page Token`, `GitHub account (chrisis76)`).

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Meta for Developers — Le mie App](https://developers.facebook.com/apps/)** — Creazione app, App ID, App Secret, aggiunta prodotti Marketing API e Instagram/Facebook Login, passaggio Development/Live. *(chiavi `x.env`: `META_APP_ID`, `META_APP_SECRET`)*
- **[Graph API Explorer](https://developers.facebook.com/tools/explorer/)** — Generazione User Access Token iniziale con scelta permessi (pages_*, instagram_*) e test query Graph API v27.0. *(chiavi `x.env`: `META_USER_ACCESS_TOKEN`, `META_PAGE_ID`, `META_IG_USER_ID`)*
- **[Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/)** — Verifica scadenza token (Never/Data Access), tipo token (USER vs PAGE) e permessi effettivamente attivi. *(chiavi `x.env`: `META_PAGE_ACCESS_TOKEN`, `META_CAPI_ACCESS_TOKEN`)*
- **[Meta Business Suite / Business Settings](https://business.facebook.com/)** — Collegamento Pagina Facebook ↔ Instagram Creator/Business, gestione Portfolio Business e ruoli amministratore. *(chiavi `x.env`: `META_PAGE_ID`, `META_IG_USER_ID`)*
- **[Google Cloud Console — Credenziali & API](https://console.cloud.google.com/apis/credentials)** — Creazione OAuth2 Client ID/Secret per n8n e abilitazione GA4 Data API, Admin API, Google Sheets API e Drive API. *(chiavi `x.env`: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`)*
- **[Google AI Studio — Chiavi Gemini API](https://aistudio.google.com/apikey)** — Creazione chiave API Gemini (usata per bozze editoriali Mod. 18, report settimanale AI e analisi temi/tag competitor Mod. 17). *(chiavi `x.env`: `GEMINI_API_KEY`)*
- **[Google Sheets (Database Marketing Lab)](https://docs.google.com/spreadsheets/)** — Gestione dei fogli MarketingLab_Meta_DB (0_Config … 6_CAPI_Log) e Marketing Lab - Storico Mod 09.
- **[Telegram @BotFather](https://t.me/BotFather)** — Creazione bot Telegram (/newbot) e recupero del Bot Token per report, alert e intake editoriale. *(chiavi `x.env`: `TELEGRAM_BOT_TOKEN`)*
- **[Telegram @userinfobot (Chat ID)](https://t.me/userinfobot)** — Recupero rapido del proprio chat_id numerico da autorizzare nei filtri di sicurezza dei workflow n8n. *(chiavi `x.env`: `TELEGRAM_CHAT_ID`)*
- **[GitHub Fine-grained Tokens (PAT)](https://github.com/settings/tokens?type=beta)** — Creazione token con permessi Contents Read/Write per caricare foto e video dal bot Telegram sul repo media. *(chiavi `x.env`: `GITHUB_TOKEN`)*
- **[GitHub — Crea Repository](https://github.com/new)** — Creazione del repository pubblico per ospitare i file media (URL raw.githubusercontent.com per Meta API).
- **[n8n Locale (Dashboard & Credenziali)](http://localhost:5678)** — Gestione workflow, esecuzioni, credenziali criptate e generazione API Key (Settings → n8n API). *(chiavi `x.env`: `N8N_API_KEY`)*
- **[ngrok Dashboard (Tunnel pubblico)](https://dashboard.ngrok.com/)** — Recupero authtoken e dominio statico gratuito per esporre in HTTPS i webhook n8n locali verso siti online. *(chiavi `x.env`: `NGROK_AUTHTOKEN`, `NGROK_DOMAIN`)*

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Cruscotto editoriale a doppio livello (divulgativo + tecnico) con diagrammi SVG con icone dei software, KPI coda editoriale, grafico SVG andamento follower IG/FB con marker post, tabella impatto post → delta e documentazione dei 5 workflow n8n + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Snapshot statico `data/mod18_dashboard.json` + Webhook GET live n8n (`mod18-dashboard-stats`) che legge `1_Calendario`, `2_Metrics_Log` e `3_Audience_Audit` da `MarketingLab_Meta_DB`.
- **Perché l'abbiamo costruito così:** Unisce intake Telegram, Gemini AI, GitHub Media e Smart Schedule FB/IG in un unico pannello leggibile anche da non tecnici, a 0 €/mese.
- **Alternative possibili:** Combinare Zapier/Make + Metricool/Later + ChatGPT/Jasper + Looker Studio (costo stimato 80–200 €/mese).

---

## Workflow n8n Importabile (JSON Sanitizzato)

- **[Apri `WORKFLOW_N8N.md`](./WORKFLOW_N8N.md)** — Descrizione dei nodi, link di ricerca guida n8n su Google e **JSON completo pronto da copiare e incollare (`Ctrl + V`) su n8n** (0 segreti esposti).

## Altre Guide & Documenti del Modulo

- [`wf0_guida_tecnica.md`](./wf0_guida_tecnica.md)
- [`wf0_note_troubleshooting_e_prompt.md`](./wf0_note_troubleshooting_e_prompt.md)
- [`wf1_guida_passo_passo.md`](./wf1_guida_passo_passo.md)
- [`wf2_guida_passo_passo.md`](./wf2_guida_passo_passo.md)
- [`wf2_prompt_per_antigravity.md`](./wf2_prompt_per_antigravity.md)
