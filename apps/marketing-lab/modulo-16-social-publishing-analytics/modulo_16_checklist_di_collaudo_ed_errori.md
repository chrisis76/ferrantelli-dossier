# 03 — Checklist di Collaudo, Errori Tipici e Sicurezza (Modulo 16)

> Guida rapida per verificare i workflow di pubblicazione e diagnosticare gli errori più comuni restituiti dalla Graph API.

---

## 1. Checklist di collaudo
- [x] Pagina Facebook attiva verificata (`Labradoors`, `540894953024301`).
- [x] `META_PAGE_ACCESS_TOKEN` permanente ottenuto via `meta_get_permanent_page_token.py` (scadenza: `MAI`, salvato solo in `x.env` e credenziale n8n `Meta Page Token`).
- [x] Permessi attivi verificati con `meta_debug_tokens.py` (`pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `read_insights`, `instagram_basic`, `instagram_content_publish`, `instagram_manage_insights`).
- [x] Profilo Instagram collegato in modalità **Creator** (`@ferrantellichristian`, `17841476275229230`, quota `0/100`).
- [x] Pubblicazione reale Reel IG (`18131641321681417`) e Video/Reel FB (`1566724891955759`) verificata.
- [x] Lettura metriche IG/FB `v27.0` + export `data/social_report.json` + Webhook live n8n (`Hw1UfZ8WJSVqKxpC`) + workflow `Post Stats Monitor` (`6cx34zRoRsvThnMb`).
- [ ] Test pubblicazione programmata (`published: false` + `scheduled_publish_time`).

---

## 2. Errori tipici della Graph API e riscontri reali

| Codice / Problema | Significato comune | Cosa fare (verificato nel Mod. 16) |
| :--- | :--- | :--- |
| **190 / subcode 463** (`OAuthException`) | Sessione token scaduta (tipico dei token *short-lived* del Graph API Explorer dopo ~1–2 ore). | Scambia il token in *long-lived* e ricava il Page Token permanente con `meta_get_permanent_page_token.py`. |
| **200 / 10** (`Permissions error`) | Permessi insufficienti oppure uso di User Token al posto del Page Token. | Verifica con `meta_debug_tokens.py` che il token sia di tipo `PAGE` e includa tutti i 7 scope FB/IG. |
| **100** (`Invalid parameter`) | Campo mancante/errato, `scheduled_publish_time` fuori finestra o metrica Insights deprecata. | Su `v27.0` `total_video_impressions` su `/video_insights` non è valida: usa i campi diretti `views`, `likes.summary(true)`, `comments.summary(true)` oppure `fb_reels_total_plays`. |
| **n8n `=file_url`** | Nome del Query Parameter salvato con `=` davanti (modalità espressione). | Nei nodi HTTP Request scrivi sempre il **nome** del campo come testo fisso (`file_url`), mai `=file_url`. |
| **Instagram URL error** | Meta non riesce a scaricare media per `/media`. | Verifica con `HEAD` che l'URL sia pubblico HTTPS diretto al file (`200 OK`, `video/mp4` per Reels o `image/jpeg` per foto). |