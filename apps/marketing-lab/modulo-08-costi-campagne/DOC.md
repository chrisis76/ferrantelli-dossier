# Modulo 08 — Costi Campagne & Operativi

## Obiettivo
Registrare, classificare e analizzare i costi pubblicitari (**Meta Ads**, **Google Ads**) e operativi (**Tool / SaaS / Hosting**, **Altro**) con **scorporo automatico dell'IVA**, calcolando **CPL medio** e incidenza per categoria per preparare i dati destinati al report di bilancio del **Modulo 09**.

## File coinvolti
- `modulo-08-costi-campagne/index.html`: dashboard interattiva (stile scuro compatto coerente con il Modulo 07) con form di inserimento costi, scorporo IVA da totale lordo o calcolo diretto da imponibile, KPI automatici, barre di ripartizione per categoria, tabella storica filtrabile con esportazione JSON e persistenza in `localStorage` (`m08_costs_entries`).
- `modulo-08-costi-campagne/metriche-costi-iva.md`: appunti di studio con formule ed esempi pratici su imponibile, IVA, scorporo IVA, reverse charge, CPL medio e separazione tra spesa media e costi operativi.

## Come funziona il flusso reale (in produzione)
1. **Acquisizione delle spese:** i costi pubblicitari vengono esportati periodicamente (via API o report CSV) dalle piattaforme Ads (**Meta Ads**, **Google Ads**), mentre hosting, software e abbonamenti arrivano dalle fatture dei fornitori.
2. **Normalizzazione fiscale (Imponibile / IVA):** ogni voce viene registrata separando **imponibile netto**, **aliquota IVA (%)** e **totale lordo**, così da mantenere pulite sia le metriche di marketing (calcolate di solito sull'imponibile) sia le uscite di cassa.
3. **Abbinamento con le campagne:** il nome campagna (`label`) viene mantenuto coerente con `utm_campaign` del **Modulo 06**, così da poter collegare facilmente spese e lead generati.
4. **Consolidamento per il report:** le voci strutturate vengono passate al **Modulo 09** (o a un workflow **n8n**) per incrociarle con i ricavi del **Modulo 07** e calcolare margine, ROI, ROAS e saldo IVA.

## Cosa è simulato in questa demo
- Nessuna API pubblicitaria reale né dati contabili reali vengono collegati.
- Tutte le voci di esempio (impostate con `IVA 22%` dimostrativa), lo scorporo IVA, il calcolo del CPL medio, le barre percentuali e l'export JSON girano interamente in locale nel browser tramite `localStorage` (`m08_costs_entries`).

## Verifica pratica
1. Apri `modulo-08-costi-campagne/index.html` con Live Server e clicca **Ripristina esempi** se vedi ancora vecchi dati con IVA a `0%`.
2. Nel form verifica il funzionamento di **Modalità importo**: inserisci `122,00 €` con `Totale lordo (scorpora IVA)` e `22%` → l'anteprima deve mostrare **Imponibile `100,00 €` + IVA `22,00 €` = Totale `122,00 €`**.
3. Clicca **Compila esempio rapido** → **Aggiungi voce** e controlla che i 5 KPI in alto, le barre di ripartizione per categoria e la tabella si aggiornino subito.
4. Testa i filtri per categoria/ricerca e il pulsante **Esporta JSON** (il file scaricato include `amount_net`, `vat_rate`, `vat_amount` e `amount_gross`).