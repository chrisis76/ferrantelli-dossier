# Modulo 09 — Report Costi e Ricavi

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