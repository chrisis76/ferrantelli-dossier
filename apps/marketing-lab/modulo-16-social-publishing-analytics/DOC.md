# Modulo 16 — Social Publishing & Organic Analytics (Facebook + Instagram API v27.0)

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Mostra come pubblicare un video/Reel in parallelo sulla Pagina Facebook e su Instagram Creator tramite API ufficiali Meta (con token permanente senza scadenza) e rileggere automaticamente le statistiche reali dei post.

## Come ricrearlo passo passo (Guida Didattica)

1. Collega Pagina Facebook e Instagram Creator, genera uno User Token con i permessi richiesti e convertilo in Page Token permanente con gli script Python del modulo.
2. Salva il token permanente nella credenziale criptata `Meta Page Token` su n8n.
3. Importa i 3 workflow da `WORKFLOW_N8N.md` (Pubblicazione parallela, Monitoraggio Insights, Webhook GET).
4. Apri `index.html` per verificare permessi, anteprima video e statistiche live/statiche.
<!-- MKLAB:DIDACTIC:END -->

---

Pubblicazione reale e raccolta metriche organiche per **Pagina Facebook (`Labradoors`)** e **Instagram Creator (`@ferrantellichristian`)** tramite **Meta Graph API `v27.0`**, **n8n**, script Python e dashboard web live/statica.

## Componenti Principali
- **Token permanente (`PAGE` senza scadenza):** generato e verificato con script Python dedicati (`debug_meta_tokens.py`, `get_permanent_page_token.py`) e sincronizzato nella credenziale criptata `Meta Page Token` su n8n (13 permessi attivi).
- **Workflow n8n:**
  1. `Meta_publish_trigger`: pubblicazione parallela su Instagram (Reel con polling `FINISHED`/`ERROR`/`EXPIRED`) e Facebook Pagina + conferma Telegram.
  2. `Modulo 16 - Post Stats Monitor`: lettura metriche organiche reali (like, commenti, share, views/plays) con invio report su Telegram.
  3. `Modulo 16 - Stats API Webhook (GET)`: endpoint live CORS `*` che alimenta la pagina `index.html`.
- **Dashboard Web ([`index.html`](./index.html)):** anteprima video, elenco permessi attivi sui due canali, metriche live/statiche e link a tutte le guide tecniche del modulo.

## Guide Approfondite della Cartella
- [`modulo_16_doc_md.md`](./modulo_16_doc_md.md) — Specifiche e panoramica originale del modulo.
- [`modulo_16_implementazione_reale_e_metriche.md`](./modulo_16_implementazione_reale_e_metriche.md) — Implementazione reale e metriche verificate.
- [`modulo_16_token_permessi_e_api.md`](./modulo_16_token_permessi_e_api.md) — Token permanente, permessi e debug API.
- [`modulo_16_workflow_n8n_publishing_e_insights.md`](./modulo_16_workflow_n8n_publishing_e_insights.md) — Dettaglio dei workflow n8n di pubblicazione e insights.
- [`modulo_16_checklist_di_collaudo_ed_errori.md`](./modulo_16_checklist_di_collaudo_ed_errori.md) — Checklist di collaudo e risoluzione errori comuni.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Meta for Developers — Le mie App](https://developers.facebook.com/apps/)** — Creazione app, App ID, App Secret, aggiunta prodotti Marketing API e Instagram/Facebook Login, passaggio Development/Live. *(chiavi `x.env`: `META_APP_ID`, `META_APP_SECRET`)*
- **[Graph API Explorer](https://developers.facebook.com/tools/explorer/)** — Generazione User Access Token iniziale con scelta permessi (pages_*, instagram_*) e test query Graph API v27.0. *(chiavi `x.env`: `META_USER_ACCESS_TOKEN`, `META_PAGE_ID`, `META_IG_USER_ID`)*
- **[Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/)** — Verifica scadenza token (Never/Data Access), tipo token (USER vs PAGE) e permessi effettivamente attivi. *(chiavi `x.env`: `META_PAGE_ACCESS_TOKEN`, `META_CAPI_ACCESS_TOKEN`)*
- **[Meta Business Suite / Business Settings](https://business.facebook.com/)** — Collegamento Pagina Facebook ↔ Instagram Creator/Business, gestione Portfolio Business e ruoli amministratore. *(chiavi `x.env`: `META_PAGE_ID`, `META_IG_USER_ID`)*
- **[Telegram @BotFather](https://t.me/BotFather)** — Creazione bot Telegram (/newbot) e recupero del Bot Token per report, alert e intake editoriale. *(chiavi `x.env`: `TELEGRAM_BOT_TOKEN`)*
- **[Telegram @userinfobot (Chat ID)](https://t.me/userinfobot)** — Recupero rapido del proprio chat_id numerico da autorizzare nei filtri di sicurezza dei workflow n8n. *(chiavi `x.env`: `TELEGRAM_CHAT_ID`)*
- **[GitHub — Crea Repository](https://github.com/new)** — Creazione del repository pubblico per ospitare i file media (URL raw.githubusercontent.com per Meta API).
- **[n8n Locale (Dashboard & Credenziali)](http://localhost:5678)** — Gestione workflow, esecuzioni, credenziali criptate e generazione API Key (Settings → n8n API). *(chiavi `x.env`: `N8N_API_KEY`)*
- **[ngrok Dashboard (Tunnel pubblico)](https://dashboard.ngrok.com/)** — Recupero authtoken e dominio statico gratuito per esporre in HTTPS i webhook n8n locali verso siti online. *(chiavi `x.env`: `NGROK_AUTHTOKEN`, `NGROK_DOMAIN`)*

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Pagina di controllo per pubblicazione organica FB/IG con anteprima video responsive, elenco permessi token attivi, KPI live/statici e link alle guide tecniche + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Carica lo snapshot JSON statico e, tramite pulsante dedicato, interroga il Webhook GET live di n8n (`Modulo 16 - Stats API Webhook`) che legge le metriche reali da Meta Graph API `v27.0`.
- **Perché l'abbiamo costruito così:** Mantiene il token permanente `PAGE` blindato su n8n offrendo comunque una dashboard pubblica consultabile anche quando n8n locale è spento.
- **Alternative possibili:** Usare Meta Business Suite (manuale), Metricool o Buffer.

---

## Workflow n8n Importabile (JSON Sanitizzato)

- **[Apri `WORKFLOW_N8N.md`](./WORKFLOW_N8N.md)** — Descrizione dei nodi, link di ricerca guida n8n su Google e **JSON completo pronto da copiare e incollare (`Ctrl + V`) su n8n** (0 segreti esposti).

## Altre Guide & Documenti del Modulo

- [`guida_completa_pubblicazione_automatica_meta_n8n.md`](./guida_completa_pubblicazione_automatica_meta_n8n.md)
- [`modulo_16_guida_completa_instagram_api_permessi_e_publishing.md`](./modulo_16_guida_completa_instagram_api_permessi_e_publishing.md)
