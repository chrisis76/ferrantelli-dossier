# Modulo 04 — Dashboard Read-Only & Pipeline Dati (Python + Chart.js)

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Dimostra come pubblicare una dashboard di statistiche velocissima e in sola lettura senza database complessi: i numeri arrivano da un file JSON aggiornato periodicamente e la pagina li trasforma in KPI e grafici.

## Come ricrearlo passo passo (Guida Didattica)

1. Prepara un file `metrics_demo.json` con KPI e serie storiche pulite (zero dati sensibili).
2. Carica il JSON nella pagina via `fetch()` e popola le card KPI e i grafici client-side.
3. Aggiungi filtri o viste di confronto per periodo/canale.
4. In produzione, genera il JSON automaticamente da Python o n8n (come facciamo nei Moduli 14, 17 e 18).
<!-- MKLAB:DIDACTIC:END -->

---

## Obiettivo
Mostrare i risultati di marketing e monetizzazione come un **backend consultabile ma non modificabile** su GitHub Pages, separando la preparazione dei dati (Python) dalla visualizzazione (HTML/JS + `Chart.js`).

## File coinvolti
* `modulo-04-dashboard/generate_metrics.py`: script Python deterministico (`random.seed(42)`) che genera un dataset realistico di 30 giorni (`2026-11-21` → `2026-12-20`) per tre canali (`google_ads`, `meta_ads`, `organic_seo`) e salva `metrics_demo.json` (90 righe complessive).
* `modulo-04-dashboard/metrics_demo.json`: snapshot statico in sola lettura con i dati grezzi (`date`, `channel`, `channel_label`, `impressions`, `clicks`, `spend`, `conversions`, `revenue`), letto dal frontend.
* `modulo-04-dashboard/index.html`: dashboard interattiva con filtro per canale, KPI aggregati, due grafici `Chart.js` (trend giornaliero Spesa vs Ricavi e confronto canali Ricavi vs Spesa) e tabella riepilogativa delle ultime 15 righe filtrate.

## Come funziona il flusso dati (sicuro per GitHub Pages)
1. **Elaborazione locale:** in futuro potrai sostituire la generazione casuale controllata in `generate_metrics.py` con la lettura di CSV reali esportati da **GA4**, **Google Ads**, **Meta Ads** o **Google AdSense** (anonimizzando i dati sensibili).
2. **Esportazione statica:** Python raccoglie e salva le metriche grezze giornaliere per canale (`impressions`, `clicks`, `spend`, `conversions`, `revenue`) sovrascrivendo `metrics_demo.json`.
3. **Pubblicazione read-only e calcolo KPI:** `index.html` legge `metrics_demo.json` via `fetch()` e calcola in JavaScript i KPI aggregati (**CTR medio** e **ROAS solo Paid**) oltre alle somme di **Impression**, **Clic**, **Spesa Ads**, **Conversioni** e **Ricavi stimati**. Gli utenti esterni possono filtrare e consultare i dati senza alcun accesso al tuo account Google o ai file sorgente.

## Come eseguire lo script Python (facoltativo)
Il file `metrics_demo.json` è già pronto nella cartella. Se vuoi rigenerarlo o personalizzarlo da terminale in VS Code (dopo aver verificato che `generate_metrics.py` non contenga intestazioni Markdown nelle prime righe):
```bash
python modulo-04-dashboard/generate_metrics.py

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Google Analytics 4 (GA4)](https://analytics.google.com/)** — Proprietà GA4, Stream Web (Measurement ID & MP API Secrets), DebugView, Report in tempo reale e Property ID. *(chiavi `x.env`: `GA4_MEASUREMENT_ID`, `GA4_PROPERTY_ID`, `GA4_MP_API_SECRET`)*
- **[Google Looker Studio](https://lookerstudio.google.com/)** — Creazione dashboard BI visuali collegate a GA4 e Google Sheets.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Dashboard HTML read-only che legge dati JSON strutturati e renderizza KPI e grafici client-side + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** File statico locale `metrics_demo.json` (simulando un export da Python/API).
- **Perché l'abbiamo costruito così:** Dimostra il pattern disaccoppiato 'pipeline dati → JSON statico → dashboard leggera' a costo 0 su GitHub Pages/Netlify.
- **Alternative possibili:** Costruire la dashboard in Google Looker Studio, Power BI o Metabase collegati direttamente a GA4/BigQuery/Google Sheets.
