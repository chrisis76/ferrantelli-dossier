# Modulo 07 — Monetizzazione & AdSense

## Obiettivo
Simulare e confrontare le principali metriche di monetizzazione display (**CTR**, **CPC**, **eCPM** e **RPM pagina**) con **scorporo automatico dell'IVA**, calcolando tutte le rese sull'**imponibile netto** e preparando gli snapshot per il report di bilancio del **Modulo 09**.

## File coinvolti
- `modulo-07-monetizzazione-adsense/index.html`: calcolatore interattivo (stile scuro compatto) con **scorporo IVA** da totale lordo o calcolo diretto da imponibile, KPI calcolati sul netto (**CTR**, **CPC**, **eCPM**, **RPM pagina**) e tabella di confronto con colonne **Imponibile**, **IVA** e **Totale** salvata in `localStorage` (`m07_adsense_snapshots`).
- `modulo-07-monetizzazione-adsense/metriche-adsense.md`: appunti teorici su formule e differenze tra **CTR**, **CPC**, **CPM/eCPM** e **RPM pagina**, più promemoria su **`ads.txt`** e consenso **GDPR / CMP**.

## Come funziona il flusso reale (in produzione)
1. **Erogazione e raccolta dati:** su un sito pubblico gli annunci vengono erogati dopo l'autorizzazione tramite `ads.txt` e la gestione del consenso **GDPR / CMP** per gli utenti europei; la piattaforma registra visualizzazioni di pagina, impression annunci, clic validi e ricavi stimati.
2. **Normalizzazione fiscale (Imponibile / IVA):** i ricavi vengono separati tra **imponibile netto**, **aliquota IVA (%)** e **totale lordo** in base alla propria posizione fiscale e al tipo di fatturazione, così da mantenere pulite le metriche di rendimento.
3. **Valutazione delle rese:** le performance di pagine e posizionamenti vengono confrontate tramite **RPM pagina** (resa per 1.000 visite) ed **eCPM** (resa per 1.000 impression).
4. **Consolidamento per il report:** gli snapshot salvati vengono letti dal **Modulo 09** (o inviati a **n8n**) per essere incrociati con i costi del **Modulo 08** e calcolare margine, ROI, ROAS e saldo IVA.

## Cosa è simulato in questa demo
- Nessuno script Google AdSense reale, nessun file `ads.txt` e nessun banner CMP/GDPR attivo vengono caricati.
- Tutte le cifre e le aliquote IVA (impostate di default al **22%**) sono simulate ed elaborate interamente in locale nel browser tramite `localStorage` (`m07_adsense_snapshots`).

## Verifica pratica
1. Apri `modulo-07-monetizzazione-adsense/index.html` con Live Server (ricarica con `Ctrl + F5` e clicca **Ripristina esempi** se presenti vecchi snapshot senza IVA).
2. Seleziona **Scenario: Articolo SEO (2 banner)** con modalità `Totale lordo (scorpora IVA)` e `22%`: controlla che l'anteprima mostri **Imponibile `5,00 €` + IVA (22%) `1,10 €` = Totale `6,10 €`** e che i KPI restituiscano **CTR `1,00%`**, **CPC `0,25 €`**, **eCPM `2,50 €`** e **RPM pagina `5,00 €`**.
3. Prova a cambiare **Modalità importo** su `Imponibile (aggiungi IVA)` per verificare il calcolo inverso.
4. Aggiungi uno snapshot personalizzato e controlla che compaia in cima alla tabella con le colonne **Imponibile**, **IVA**, **Totale** e il badge **`Top RPM`** sulla riga più redditizia.