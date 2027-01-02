# Modulo 09 — Report Costi e Ricavi

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

È il cruscotto economico centrale: unisce automaticamente i lead (Mod. 06), i ricavi (Mod. 07) e i costi (Mod. 08), calcola Margine netto, ROI, ROAS e Saldo IVA, e con un clic invia il report su Google Sheets e Telegram tramite n8n.

## Come ricrearlo passo passo (Guida Didattica)

1. Leggi in JavaScript i dati salvati in `localStorage` dai Moduli 06, 07 e 08.
2. Calcola Margine netto, ROI%, ROAS e Saldo IVA (IVA ricavi − IVA costi).
3. Importa su n8n il workflow in `WORKFLOW_N8N.md` e crea il foglio `Marketing Lab - Storico Mod 09` dal template `.xlsx`.
4. Collega il pulsante di invio al Webhook n8n Production per archiviare su Sheets e ricevere il riepilogo su Telegram.
<!-- MKLAB:DIDACTIC:END -->

---

## Obiettivo
Consolidare in un unico report operativo i **costi delle campagne pubblicitarie** (Modulo 08) e i **ricavi di monetizzazione** (Modulo 07), calcolando e interpretando margine operativo, saldo netto/lordo e ritorno economico su snapshot anonimizzati per valutare la sostenibilità complessiva del progetto.

## File coinvolti
- `modulo-09-report-costi-ricavi/index.html`: dashboard interattiva per la consultazione del report economico, il confronto tra costi sostenuti e ricavi generati e l'analisi dei margini.
- `modulo-09-report-costi-ricavi/n8n_report_mod09_2026-12.json`: snapshot del report elaborato con n8n (`2026-12`) utilizzato come base dati demo.
- `modulo-09-report-costi-ricavi/metriche-adsense.md`: riferimento teorico ereditato dal Modulo 07 su Impression, Clic, CTR, CPC, CPM, eCPM, RPM pagina, `ads.txt` e CMP GDPR *(da eliminare se duplicato di `../modulo-07-monetizzazione-adsense/metriche-monetizzazione-adsense.md`, oppure da rinominare in `riferimento-metriche-adsense-mod07.md`)*.
- **Collegamenti ai moduli sorgente:**
  - Lato ricavi: `../modulo-07-monetizzazione-adsense/DOC.md` e `../modulo-07-monetizzazione-adsense/metriche-monetizzazione-adsense.md`
  - Lato costi e IVA: `../modulo-08-costi-campagne/DOC.md` e `../modulo-08-costi-campagne/metriche-costi-iva.md`

## Come funziona il flusso reale (in produzione)
1. **Raccolta costi:** si acquisiscono periodicamente le spese pubblicitarie dalle piattaforme Ads (esportazioni CSV/API), separando imponibile, eventuale IVA e costi accessori per campagna o canale.
2. **Raccolta ricavi:** si aggregano i ricavi generati dalla monetizzazione display (es. Google AdSense) e da eventuali altri canali attivi nello stesso periodo temporale.
3. **Normalizzazione e consolidamento:** un workflow automatizzato (es. **n8n**) allinea date, valute e criteri di calcolo (lordo vs netto) producendo un report strutturato (JSON/CSV) pronto per la consultazione.
4. **Analisi e decisioni operative:** si confrontano ricavi totali, costi totali, margine operativo e principali indicatori di efficienza per capire quali canali o contenuti conviene scalare, ottimizzare o sospendere.

## Cosa è simulato in questa demo
- Nessun account pubblicitario reale, fattura o dato finanziario reale viene collegato o trasmesso.
- I dati visualizzati nel report provengono dallo snapshot statico `n8n_report_mod09_2026-12.json` oppure da valori di test elaborati localmente nel browser.
- Il workflow di generazione e aggiornamento automatico tramite **n8n** (`http://localhost:5678`) opera esclusivamente in ambiente locale; sulle versioni online (**Netlify** e **GitHub Pages**) la pagina resta consultabile come report statico basato sullo snapshot JSON.

## Verifica pratica
1. Apri `apps/marketing-lab/modulo-09-report-costi-ricavi/index.html` con Live Server (oppure accedi alla versione pubblicata su `/apps/marketing-lab/modulo-09-report-costi-ricavi/`).
2. Verifica che il report carichi correttamente i dati dallo snapshot `n8n_report_mod09_2026-12.json` e confronta le voci di **costo** e **ricavo**.
3. Controlla la coerenza delle definizioni teoriche aprendo i file collegati del **Modulo 07** (ricavi AdSense) e del **Modulo 08** (costi e IVA).
4. Decidi se rimuovere il duplicato `metriche-adsense.md` dentro `modulo-09-report-costi-ricavi/` oppure rinominarlo in `riferimento-metriche-adsense-mod07.md` così da mantenere pulita la struttura della cartella.

---

## Aggiornamento — Passaggio a Produzione & Estensione Fase 5

- **Webhook definitivo:** l'URL in `index.html` è stato aggiornato al **Production URL** (`/webhook/`, non `/webhook-test/`) con il workflow in stato **Published**.
- **Nota fix:** risolto errore `Failed to fetch` causato da un refuso nel protocollo (`http://` con una `h` in più).
- **Estensione successiva:** lo storico automatico su Google Sheets (`Marketing Lab - Storico Mod 09`), il riepilogo mensile schedulato su Telegram e l'integrazione con **Google Analytics 4 Data API** (`getReport`) sono documentati nel **[Modulo 12 — Automazione Avanzata n8n, Google Sheets & GA4 Data API](../12-automazione-avanzata-n8n-ga4/DOC.md)**.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Google Cloud Console — Credenziali & API](https://console.cloud.google.com/apis/credentials)** — Creazione OAuth2 Client ID/Secret per n8n e abilitazione GA4 Data API, Admin API, Google Sheets API e Drive API. *(chiavi `x.env`: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`)*
- **[Google Sheets (Database Marketing Lab)](https://docs.google.com/spreadsheets/)** — Gestione dei fogli MarketingLab_Meta_DB (0_Config … 6_CAPI_Log) e Marketing Lab - Storico Mod 09.
- **[Telegram @BotFather](https://t.me/BotFather)** — Creazione bot Telegram (/newbot) e recupero del Bot Token per report, alert e intake editoriale. *(chiavi `x.env`: `TELEGRAM_BOT_TOKEN`)*
- **[Telegram @userinfobot (Chat ID)](https://t.me/userinfobot)** — Recupero rapido del proprio chat_id numerico da autorizzare nei filtri di sicurezza dei workflow n8n. *(chiavi `x.env`: `TELEGRAM_CHAT_ID`)*
- **[n8n Locale (Dashboard & Credenziali)](http://localhost:5678)** — Gestione workflow, esecuzioni, credenziali criptate e generazione API Key (Settings → n8n API). *(chiavi `x.env`: `N8N_API_KEY`)*

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Cruscotto di consolidamento che legge i `localStorage` dei Moduli 06/07/08, calcola Margine, ROI, ROAS e Saldo IVA e invia il report via `fetch` POST al Webhook n8n + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Aggregazione locale dai Moduli 06–08 → invio al Webhook n8n Production (`/webhook/`) che archivia su Google Sheets (`Marketing Lab - Storico Mod 09`) e notifica su Telegram.
- **Perché l'abbiamo costruito così:** Offre una 'fonte di verità' economica neutrale (indipendente dai pannelli Meta/Google) con storicizzazione automatica a 0 €/mese.
- **Alternative possibili:** Usare Triple Whale/Looker Studio + Supermetrics o un gestionale BI/ERP aziendale.

---

## Workflow n8n Importabile (JSON Sanitizzato)

- **[Apri `WORKFLOW_N8N.md`](./WORKFLOW_N8N.md)** — Descrizione dei nodi, link di ricerca guida n8n su Google e **JSON completo pronto da copiare e incollare (`Ctrl + V`) su n8n** (0 segreti esposti).
