# Modulo 16 — Social Publishing & Organic Analytics (Facebook + Instagram API + n8n + MCP)

## Obiettivo
Gestire in autonomia la **pubblicazione automatica** su **Pagine Facebook** e **account Instagram professionali** (Creator o Business) e leggere le **metriche organiche** senza dover aprire Meta Business Suite, replicando via codice ciò che fanno strumenti come Buffer o Metricool.

## Posizione nel Marketing Lab
Questo modulo estende il lavoro fatto nel **Modulo 14 (`modulo-14-meta-sandbox`)** riutilizzando la stessa app Meta for Developers, n8n, Google Sheets, Telegram e `meta_mcp_server.py`, passando dalla **Marketing API (Ads)** alle API organiche: **Pages API (Facebook)** e **Instagram Graph API (Content Publishing + Insights)**.

---

## Cosa studiare (prima di toccare n8n)
1. **Token e permessi Meta (Facebook & Instagram):**
   * Differenza tra *User Access Token*, **Page Access Token** (`GET /me/accounts`), *System User Token* e **Instagram User Access Token**.
   * Permessi chiave **Facebook:** `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `read_insights` (e `publish_video` per i video).
   * Permessi chiave **Instagram:** `instagram_basic`, `instagram_content_publish`, `instagram_manage_insights` (o le varianti `instagram_business_*` con Instagram Login).
2. **Pages API (Facebook):**
   * Endpoint `/{PAGE_ID}/feed` (testo e link) e `/{PAGE_ID}/photos` (immagini tramite URL pubblico).
   * Programmazione post con `published: false` e `scheduled_publish_time` (timestamp Unix in secondi).
3. **Instagram Graph API (Content Publishing & Insights):**
   * Due modalità di login ufficiali: **Instagram API with Instagram Login** (senza Pagina FB) vs **Instagram API with Facebook Login** (classica, ideale per gestire FB + IG insieme).
   * Requisito: account **Creator** o **Business** (gratuiti, ma necessariamente pubblici).
   * Flusso obbligatorio a **2 passaggi**: `POST /{ig-id}/media` (creazione contenitore) → `POST /{ig-id}/media_publish` (pubblicazione).
   * Limiti: max 100 post / 24h in finestra mobile, immagini solo JPEG su URL pubblico.
4. **Limiti privacy sugli Insights:**
   * Differenza tra dati numerici aggregati accessibili (`reactions`/`likes`, `comments`, `shares`, `impressions`/`views`, `reach`, `saved`, `clicks`) e dati non accessibili (identità di chi visualizza senza interagire).

---

## Piano di attuazione pratica (4 step)
1. **Step 1 — Setup account di test (costo zero):**
   * Creare una **Pagina Facebook di prova** (anche non pubblicata/bozza).
   * Passare un profilo Instagram secondario (o il proprio) ad account **Creator** gratuito e recuperare `IG_USER_ID`.
   * Generare nel *Graph API Explorer* (o tramite Instagram Login) i token con i permessi di lettura e scrittura per FB e IG.
2. **Step 2 — Pubblicazione da n8n (`Social Publish Demo`):**
   * Trigger manuale o lettura di una riga `"pronto"` da un **Google Sheet** usato come calendario editoriale.
   * **Ramo Facebook:** chiamata `POST` a `https://graph.facebook.com/v27.0/{PAGE_ID}/feed`.
   * **Ramo Instagram:** chiamata a 2 step `POST /{IG_USER_ID}/media` → `POST /{IG_USER_ID}/media_publish`.
   * Salvataggio degli ID restituiti (`post_id` / `ig_media_id`) sul foglio Google e aggiornamento stato a `"pubblicato"`.
3. **Step 3 — Lettura metriche e report Telegram (`Post Stats Monitor`):**
   * `Schedule Trigger` giornaliero (es. ore 20:00 `Europe/Rome`) che legge gli ID degli ultimi 7 giorni.
   * Chiamate `GET` su metriche di engagement e `/insights` sia per Facebook sia per Instagram.
   * Invio riepilogo HTML unificato su **Telegram** (stesso pattern dei Moduli 12 e 14).
4. **Step 4 — Estensione server MCP (`meta_mcp_server.py`):**
   * Aggiungere i nuovi tool Python ai 12 esistenti del Modulo 14:
     * `publish_page_post(page_id, message, link, scheduled_time)`
     * `get_page_post_stats(post_id)`
     * `publish_ig_post(ig_user_id, image_url, caption)` *(estensione opzionale)*

---

## Struttura della documentazione del Modulo 16
* [`modulo_16_token_permessi_e_api.md`](modulo_16_token_permessi_e_api.md) — Panoramica su token, scope, differenze Facebook vs Instagram e limiti API.
* [`modulo_16_workflow_n8n_publishing_e_insights.md`](modulo_16_workflow_n8n_publishing_e_insights.md) — Schemi pratici dei workflow n8n (`POST` pubblicazione, `GET` metriche e Telegram).
* [`modulo_16_checklist_di_collaudo_ed_errori.md`](modulo_16_checklist_di_collaudo_ed_errori.md) — Checklist di collaudo, errori tipici (`190`, `200/10`, `100`) e regole di sicurezza.
* [`modulo_16_guida_completa_instagram_api_permessi_e_publishing.md`](modulo_16_guida_completa_instagram_api_permessi_e_publishing.md) — Guida completa dedicata a **Instagram API** (Instagram Login vs Facebook Login, setup, permessi, Reels/Caroselli/Storie e Insights).
* [`modulo_16_implementazione_reale_e_metriche.md`](modulo_16_implementazione_reale_e_metriche.md) — **Implementazione reale verificata:** token permanente (`Labradoors` + `@ferrantellichristian`), script Python, i 3 workflow n8n (`qruik5By7l3FyZDN`, `6cx34zRoRsvThnMb`, `Hw1UfZ8WJSVqKxpC`), metriche `v27.0` e dashboard Opzione A + B.