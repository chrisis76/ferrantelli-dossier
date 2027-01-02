# Modulo 18 — Meta Editorial Automation Pipeline (n8n + AI + Sheets)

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
