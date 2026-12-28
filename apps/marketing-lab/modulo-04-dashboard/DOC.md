# Modulo 04 — Dashboard Read-Only & Pipeline Dati (Python + Chart.js)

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