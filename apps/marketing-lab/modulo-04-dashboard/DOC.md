# Modulo 04 — Dashboard Read-Only & Pipeline Dati (Python + Chart.js)

## Obiettivo
Mostrare i risultati di marketing e monetizzazione come un **backend consultabile ma non modificabile** su GitHub Pages, separando la preparazione dei dati (Python) dalla visualizzazione (HTML/JS + `Chart.js`).

## File coinvolti
* `modulo-04-dashboard/generate_metrics.py`: script Python deterministico che genera un dataset realistico di 30 giorni per tre canali (`google_ads`, `meta_ads`, `organic_seo`) e salva `metrics_demo.json`.
* `modulo-04-dashboard/metrics_demo.json`: snapshot dei dati in sola lettura letto dal frontend.
* `modulo-04-dashboard/index.html`: dashboard interattiva con filtro per canale, KPI aggregati, grafici e tabella riepilogativa.

## Come funziona il flusso dati (sicuro per GitHub Pages)
1. **Elaborazione locale:** in futuro potrai sostituire la generazione casuale controllata in `generate_metrics.py` con la lettura di CSV reali esportati da **GA4**, **Google Ads**, **Meta Ads** o **Google AdSense** (anonimizzando i dati sensibili).
2. **Esportazione statica:** Python calcola **CTR, CPC, CPA e ROAS** e sovrascrive `metrics_demo.json`.
3. **Pubblicazione read-only:** `index.html` legge `metrics_demo.json` via `fetch()`. Gli utenti esterni possono filtrare e consultare i KPI senza alcun accesso al tuo account Google o ai file sorgente.

## Come eseguire lo script Python (facoltativo)
Il file `metrics_demo.json` è già pronto nella cartella. Se vuoi rigenerarlo o personalizzarlo da terminale in VS Code:
```bash
python modulo-04-dashboard/generate_metrics.py