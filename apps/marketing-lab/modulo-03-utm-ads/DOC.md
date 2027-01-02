# Modulo 03 — Paid Media, UTM & Calcolatori (CPC, CPA, ROAS)

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Due strumenti pratici in una pagina: un generatore di link tracciati (parametri UTM) per sapere da quale post o campagna arriva ogni clic, e un calcolatore per simulare budget, costo per clic (CPC), costo per contatto (CPA) e ritorno economico (ROAS).

## Come ricrearlo passo passo (Guida Didattica)

1. Crea un form HTML con URL di destinazione e campi `utm_source`, `utm_medium`, `utm_campaign`.
2. Usa l'API nativa `URLSearchParams` in JavaScript per comporre e copiare il link tracciato senza errori.
3. Aggiungi un secondo form per calcolare CPC, CPA, CTR e ROAS di pareggio a partire da budget e conversioni stimate.
4. Usa i link UTM generati nei post social o nelle campagne e verifica le sorgenti su GA4.
<!-- MKLAB:DIDACTIC:END -->

---

## Obiettivo
Collegare la spesa pubblicitaria (**Google Ads, Meta Ads, LinkedIn Ads, Email**) alla misurazione precisa su GA4 tramite **parametri UTM** e simulare la sostenibilità economica di una campagna prima di investire budget reale.

## File coinvolti
* `modulo-03-utm-ads/index.html`: micro-app in HTML/CSS/JavaScript puro contenente l'**UTM Builder** e il **Calcolatore di Budget, CPA e ROAS di break-even**.

## Come funzionano i parametri UTM
I parametri UTM sono etichette aggiunte alla fine di un URL (dopo `?`). Non cambiano la pagina visualizzata dall'utente, ma permettono a **GA4** di attribuire esattamente ogni visita e conversione alla sorgente giusta:
* `utm_source` *(obbligatorio)*: da dove arriva il clic (es. `google`, `meta`, `linkedin`, `newsletter`).
* `utm_medium` *(obbligatorio)*: il canale o tipo di traffico (es. `cpc`, `paid_social`, `email`, `qr`).
* `utm_campaign` *(obbligatorio)*: il nome della campagna (es. `lancio_autunno_2026`).
* `utm_content` *(opzionale)*: la variante creativa o il pulsante testato (es. `banner_a`, `cta_header`).
* `utm_term` *(opzionale)*: la parola chiave o il pubblico target (es. `consulenza_ai`).

**Regola operativa:** usa sempre minuscole e trattini bassi (`_`) senza spazi o accenti, per evitare che GA4 divida i dati in righe duplicate (es. `Meta` vs `meta`).

## Formule del Calcolatore Paid Media
* **Clic stimati** = `Budget / CPC`
* **Conversioni stimate** = `Clic × (Tasso di conversione % / 100)`
* **CPA (Costo per acquisizione)** = `Budget / Conversioni`
* **Ricavo stimato** = `Conversioni × Valore medio ordine (AOV)`
* **ROAS (Return on Ad Spend)** = `Ricavo / Budget`
* **ROAS di Break-even** = `100 / Margine %` (es. con margine del 40%, il ROAS minimo per andare in pari è `2.5x`).
* **Utile / Perdita stimata** = `(Ricavo × Margine % / 100) - Budget`

## Verifica pratica
1. Apri `modulo-03-utm-ads/index.html` con Live Server.
2. Compila un link di esempio nell'UTM Builder (es. `source: meta`, `medium: paid_social`, `campaign: demo_test`) e controlla che spazi e maiuscole vengano normalizzati in automatico.
3. Prova a modificare `CPC` o `Margine %` nel calcolatore per vedere quando la campagna passa da **In perdita** a **Sostenibile**.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Generatore interattivo di URL con parametri `utm_*` (`URLSearchParams`) e calcolatore live di budget, CPC, CPA e ROAS di break-even in JavaScript puro + `../shared/consent.js`.
- **Da dove arrivano i dati:** Input inseriti dall'utente nel browser, calcolati istantaneamente in memoria senza chiamate di rete.
- **Perché l'abbiamo costruito così:** Strumento istantaneo, zero latenza, funzionante offline per progettare campagne prima di spendere budget.
- **Alternative possibili:** Usare il Campaign URL Builder di Google + fogli Excel/Google Sheets condivisi o piattaforme Paid Media come Adalysis/Adspirer.
