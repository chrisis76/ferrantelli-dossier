# Modulo 15 — Meta Pixel Opt-in, Conversions API v27.0 & GA4 Measurement Protocol

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

È il ponte reale tra il tuo sito (o un POS in negozio) e i server di Meta e Google: genera un codice univoco `event_id`, rispetta il consenso GDPR condiviso, cifra email e telefono in `SHA-256` su n8n e invia l'evento in tempo reale a Meta CAPI v27.0 e Google GA4.

## Come ricrearlo passo passo (Guida Didattica)

1. Crea il Dataset Web nel Portfolio Business su Meta Events Manager (`META_DATASET_ID`, `META_CAPI_ACCESS_TOKEN`, `META_TEST_EVENT_CODE`) e il segreto GA4 Measurement Protocol (`GA4_MP_API_SECRET`).
2. Importa su Google Drive il template `MarketingLab_Meta_DB_template.xlsx` (scheda `6_CAPI_Log`).
3. Importa in n8n il workflow `Modulo15_Meta_GA4_CAPI_Bridge` da `WORKFLOW_N8N.md` e collega le 2 credenziali criptate.
4. Apri `index.html`, testa prima con consenso negato (blocco GDPR) e poi con consenso attivo verificando la deduplicazione su Meta Testa gli eventi e GA4 DebugView.
<!-- MKLAB:DIDACTIC:END -->

---

Sistema reale di **tracking parallelo Browser + Server (0 €)** costruito su **consenso GDPR condiviso (`shared/consent.js`)**, **Meta Pixel opt-in**, **Meta Conversions API `v27.0` (`Test Events`)**, **Google GA4 Measurement Protocol (`mp/collect`)**, **n8n** e **Google Sheets (`MarketingLab_Meta_DB` → `6_CAPI_Log`)**.

## Architettura Live

| Componente | Riferimento | Ruolo |
| :--- | :--- | :--- |
| **Gestore Consenso Condiviso** | `apps/marketing-lab/shared/consent.js` | Banner/pillola **Consent Mode v2** valido per tutta l'app `apps/marketing-lab/` (`localStorage` `mklab_consent_v1`). Blocca tutti i tracker di default (0 cookie) e carica il vero Meta Pixel (`1760443222373617`) **solo** dopo esplicito consenso marketing. |
| **Workflow n8n Duale** | **`Modulo15_Meta_GA4_CAPI_Bridge (POST)`** (ID `WzjQJMYQnxDWahXZ`, `Active`, `Europe/Rome`) | Esposto su `POST /webhook/lead-meta-capi` (CORS `*`). Blocca l'invio se `consent_marketing !== true`; altrimenti normalizza email/telefono, calcola hash **`SHA-256`** pure-JS, invia a **Meta CAPI `v27.0`** (`/{META_DATASET_ID}/events` con `test_event_code`) e **Google GA4 MP** (`mp/collect`), salva il log in `6_CAPI_Log` e restituisce il payload hashato al browser per la verifica di deduplicazione `event_id`. |
| **Log Audit su Sheets** | `MarketingLab_Meta_DB` → **`6_CAPI_Log`** | Archivia timestamp, `event_id`, `event_name`, `action_source` (`website` o `physical_store`), hash `em_sha256` / `ph_sha256`, valore, esito Meta (`events_received`, `fbtrace_id`) ed esito GA4 (`HTTP 204`). |
| **Pagina Interattiva** | [`index.html`](./index.html) | Diagramma SVG parallelo, stato live dei 4 segnali Consent Mode v2, simulatore 2 modalità (*Form Web `Lead`* e *POS Stripe Terminal `Purchase`*), verifica live di deduplicazione `event_id` e checklist automatica a 7 punti. |

## Sicurezza & OPSEC
- **Zero token nel browser:** `META_CAPI_ACCESS_TOKEN` (`Meta CAPI Token (Mod15)`) e `GA4_MP_API_SECRET` (`GA4 MP Secret (Mod15)`) risiedono esclusivamente in `x.env` (escluso da `.gitignore`) e nelle credenziali criptate di n8n.
- Email e telefono non vengono mai inviati in chiaro a Meta: sono normalizzati e hashati in **`SHA-256`** lato server dentro n8n.

## Guide della Cartella
- [`01-offline-pos-stripe-vs-shopify.md`](./01-offline-pos-stripe-vs-shopify.md) — Unificazione Offline Conversions API dentro CAPI (`physical_store`), confronto Stripe Terminal vs Shopify.
- [`02-pixel-dataset-capi-architettura.md`](./02-pixel-dataset-capi-architettura.md) — Funzionamento di Pixel, Dataset, `_fbp`/`_fbc`, Advanced Matching e deduplicazione `event_id`.
- [`03-lab-form-n8n-simulazione.md`](./03-lab-form-n8n-simulazione.md) — Specifica tecnica del laboratorio Form → n8n → CAPI e checklist di validazione.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/)** — Verifica scadenza token (Never/Data Access), tipo token (USER vs PAGE) e permessi effettivamente attivi. *(chiavi `x.env`: `META_PAGE_ACCESS_TOKEN`, `META_CAPI_ACCESS_TOKEN`)*
- **[Meta Events Manager (Gestione Eventi)](https://eventsmanager.facebook.com/events_manager2/)** — Creazione Dataset Web nel Portfolio Business, recupero ID Dataset, generazione Token CAPI e scheda Testa gli eventi (deduplicazione). *(chiavi `x.env`: `META_DATASET_ID`, `META_CAPI_ACCESS_TOKEN`, `META_TEST_EVENT_CODE`)*
- **[Meta Business Suite / Business Settings](https://business.facebook.com/)** — Collegamento Pagina Facebook ↔ Instagram Creator/Business, gestione Portfolio Business e ruoli amministratore. *(chiavi `x.env`: `META_PAGE_ID`, `META_IG_USER_ID`)*
- **[Google Analytics 4 (GA4)](https://analytics.google.com/)** — Proprietà GA4, Stream Web (Measurement ID & MP API Secrets), DebugView, Report in tempo reale e Property ID. *(chiavi `x.env`: `GA4_MEASUREMENT_ID`, `GA4_PROPERTY_ID`, `GA4_MP_API_SECRET`)*
- **[Google Sheets (Database Marketing Lab)](https://docs.google.com/spreadsheets/)** — Gestione dei fogli MarketingLab_Meta_DB (0_Config … 6_CAPI_Log) e Marketing Lab - Storico Mod 09.
- **[n8n Locale (Dashboard & Credenziali)](http://localhost:5678)** — Gestione workflow, esecuzioni, credenziali criptate e generazione API Key (Settings → n8n API). *(chiavi `x.env`: `N8N_API_KEY`)*
- **[ngrok Dashboard (Tunnel pubblico)](https://dashboard.ngrok.com/)** — Recupero authtoken e dominio statico gratuito per esporre in HTTPS i webhook n8n locali verso siti online. *(chiavi `x.env`: `NGROK_AUTHTOKEN`, `NGROK_DOMAIN`)*

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Dashboard interattiva con diagramma SVG parallelo, monitor live dei 4 segnali di consenso (`../shared/consent.js`), simulatore 2 modalità (`website` Lead / `physical_store` POS Stripe), verifica deduplicazione `event_id`, checklist 7 punti e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Strada 1: caricamento opt-in del vero Meta Pixel (`1760443222373617`) solo dopo consenso marketing. Strada 2: `fetch` POST (`text/plain` senza preflight) al workflow n8n `Modulo15_Meta_GA4_CAPI_Bridge` che esegue hash `SHA-256` e invia a Meta CAPI `v27.0` + Google GA4 MP + Google Sheets (`6_CAPI_Log`).
- **Perché l'abbiamo costruito così:** Permette di testare la deduplicazione reale Browser+Server a 0 € mantenendo 0 token nel client e rispetto rigoroso del GDPR.
- **Alternative possibili:** Usare Server-Side Google Tag Manager (sGTM) ospitato su Stape.io/Google Cloud oppure connettori nativi Shopify/Elevar.

---

## Workflow n8n Importabile (JSON Sanitizzato)

- **[Apri `WORKFLOW_N8N.md`](./WORKFLOW_N8N.md)** — Descrizione dei nodi, link di ricerca guida n8n su Google e **JSON completo pronto da copiare e incollare (`Ctrl + V`) su n8n** (0 segreti esposti).
