# 05 — Implementazione Reale, Script Python & Workflow n8n (Modulo 16)

> Riepilogo operativo di tutto ciò che è stato realmente configurato, verificato e attivato su **Facebook (`Labradoors`)** e **Instagram Creator (`@ferrantellichristian`)** con **Meta Graph API `v27.0`**.

---

## 1. Canali collegati e autenticazione permanente (`x.env`)

Tutti i segreti restano **esclusivamente** in `x.env` (escluso da `.gitignore`) e nelle credenziali criptate di n8n. Nessun token è presente in HTML, JSON o CSV.

- **Pagina Facebook attiva:** `Labradoors` (`META_PAGE_ID=540894953024301`, *Sport e tempo libero*)
- **Instagram Creator collegato:** `@ferrantellichristian` (`META_IG_USER_ID=17841476275229230`)
- **Token usato da entrambi i canali:** `META_PAGE_ACCESS_TOKEN` (tipo `PAGE`, flusso *Facebook Login*)
  - **Scadenza token:** **`MAI`** (ricavato da User Token *long-lived* a 60 giorni)
  - **`data_access_expires_at`:** `2027-03-29`
  - **Quota pubblicazione IG:** `0 / 100` nelle 24h (`GET /{ig_id}/content_publishing_limit`)
- **11 permessi verificati (`debug_token`):**
  - Facebook: `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `read_insights`
  - Instagram: `instagram_basic`, `instagram_content_publish`, `instagram_manage_insights`
  - Ads / Business / Profilo: `ads_management`, `ads_read`, `business_management`, `public_profile`
- *(Le altre 3 pagine di `/me/accounts` sono archiviate separatamente sotto `META_ARCHIVE_PAGE_*` in `x.env`.)*

---

## 2. Script Python del Modulo 16

Tutti eseguibili con l'ambiente `.venv` del Modulo 14 (`apps/marketing-lab/modulo-14-meta-sandbox/.venv/Scripts/python.exe`):

| Script | Cosa fa | Output |
| :--- | :--- | :--- |
| `meta_get_permanent_page_token.py` | Scambia `META_USER_ACCESS_TOKEN` in *long-lived* (60g) e ricava il `META_PAGE_ACCESS_TOKEN` permanente per Labradoors | Aggiorna `x.env` (zero print in chiaro) |
| `meta_debug_tokens.py` | Esegue `/debug_token` su User/Page/Sandbox token, verifica i 7 permessi FB/IG, quota IG e lettura Pagina FB | Solo console |
| `export_social_report.py` | Legge gli ultimi post pubblicati + Insights reali IG e FB (`v27.0`) | `data/social_report.json` |

---

## 3. I 3 workflow n8n (`http://localhost:5678`)

### A. `Meta_publish_trigger` (`qruik5By7l3FyZDN`, `active=False`)
Pubblicazione parallela di un Reel su **Instagram** e di un video su **Pagina Facebook** usando `https://chrisis76.github.io/ferrantelli-dossier/assets/video/BuonaDieta.mp4` (`200 OK`, `video/mp4`, `5.231.001 byte`).
- **Credenziale Meta:** `Meta Page Token` (`httpQueryAuth`, zero token in chiaro nel nodo `Set`).
- **Credenziale Telegram unificata:** `Telegram account` (`p9LqZQ9r2YaSgZPa`).
- **Correzioni applicate:**
  - `4a. FB Pubblica Video`: corretto nome parametro da `=file_url` a `file_url`.
  - Aggiunto `/v27.0/` a tutti gli URL HTTP (`3a`, `3c`, `3e`, `4a`).
  - `3d2. IG Errore` *(ex `3d. IG Pronto1`)*: intercetta **`ERROR` OR `EXPIRED`** ed esce verso `Stop and Error`.
  - `Stop and Error`: `errorMessage` dinamico `={{ $json.status_code }} - {{ $json.status }}`.
  - `Send a text message`: include l'ID pubblicato (`=Nuovo Reel Riuscito — ID: {{ $json.id }}`).
  - Nodi `3e. IG Pubblica Reel` e `4a. FB Pubblica Video` impostati in sicurezza su `disabled=True` fino al momento di pubblicare.

### B. `Modulo 16 - Post Stats Monitor (IG + FB)` (`6cx34zRoRsvThnMb`, `active=False`)
Monitoraggio giornaliero con invio su **Telegram** (`Telegram account`):
- Trigger: `Manual Trigger` + `Schedule (20:00 Europe/Rome)`.
- Legge IG Reel (`18131641321681417`) e FB Video (`1566724891955759`).
- Calcola *engagement rate* IG (`interazioni ÷ reach`) e totale views combinate IG + FB.

### C. `Modulo 16 - Stats API Webhook (GET)` (`Hw1UfZ8WJSVqKxpC`, `active=True`)
Endpoint live in sola lettura per la dashboard HTML (zero invii su Telegram al refresh):
- **URL:** `GET http://localhost:5678/webhook/mod16-social-stats`
- **Header CORS:** `Access-Control-Allow-Origin: *`
- Restituisce JSON con la stessa struttura di `data/social_report.json`.

---

## 4. Metriche `v27.0` verificate sui post reali

- **Instagram Reel (`18131641321681417`, `https://www.instagram.com/reel/Dhi_oCjThY8/`):**
  - Endpoint `GET /v27.0/{id}/insights?metric=views,reach,likes,comments,shares,saved,total_interactions` → **tutti e 7 funzionanti**.
  - Note: `views` include i replay e le proprie aperture; `reach` (account unici) si aggiorna con leggero ritardo.
- **Facebook Video/Reel (`1566724891955759`):**
  - Campi diretti `GET /v27.0/{id}?fields=id,views,length,permalink_url,likes.summary(true),comments.summary(true)` → **funzionanti**.
  - Su `/video_insights`: `fb_reels_total_plays` funziona; `total_video_impressions` restituisce errore `code=100` (*valid insights metric*) su `v27.0`.

---

## 5. Dashboard HTML (`index.html`) — Opzione A + Opzione B

- **Opzione A (snapshot statico, funziona su GitHub Pages):** carica automaticamente `data/social_report.json` generato da `export_social_report.py`.
- **Opzione B (live locale via n8n):** pulsante **`↻ Aggiorna da n8n (locale)`** che interroga `http://localhost:5678/webhook/mod16-social-stats`.
- **Sicurezza:** nessuna chiamata diretta dal browser a `graph.facebook.com`, nessun token nel front-end.
- **Navigazione:** collegamenti diretti a `← Marketing Lab` (`../index.html`) e `← Dossier` (`../../../index.html`), più anteprima responsive a singola schermata di `assets/video/BuonaDieta.mp4`.
