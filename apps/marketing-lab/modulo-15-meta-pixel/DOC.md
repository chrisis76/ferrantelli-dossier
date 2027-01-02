# Modulo 15 — Meta Pixel Opt-in, Conversions API v27.0 & GA4 Measurement Protocol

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
