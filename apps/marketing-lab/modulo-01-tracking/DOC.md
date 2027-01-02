# Modulo 01 — Fondamenta & Tracking (GTM, GA4, Consenso)

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Questo modulo mostra come un sito web registra le azioni dei visitatori (clic, iscrizioni, pagine viste) dentro un contenitore chiamato `window.dataLayer`, rispettando il consenso privacy prima di inviare qualsiasi dato a Google Analytics.

## Come ricrearlo passo passo (Guida Didattica)

1. Crea una pagina HTML con alcuni pulsanti di test e inizializza `window.dataLayer = window.dataLayer || []`.
2. Collega il gestore di consenso condiviso (`../shared/consent.js`) per bloccare i tracker finché l'utente non accetta.
3. Scrivi una funzione JavaScript che al clic fa `dataLayer.push({ event: '...' })` e stampa l'evento a schermo.
4. Verifica gli eventi nel browser (Console/Tag Assistant) e su GA4 DebugView dopo aver dato il consenso.
<!-- MKLAB:DIDACTIC:END -->

---

## Obiettivo
Capire e dimostrare come un sito statico (HTML/JS su GitHub Pages) raccoglie eventi utente in modo ordinato, rispettando la logica del consenso (GDPR) prima di inviare dati a piattaforme esterne come **Google Analytics 4 (GA4)** o **Google Tag Manager (GTM)**.

## Architettura dei file
* `index.html`: contiene la struttura semantica della landing page pilota, un banner di consenso minimo e due elementi interattivi (un pulsante CTA demo e un link di esempio).
* `js/tracking.js`: gestisce tre funzioni chiave:
  1. Inizializza `window.dataLayer` (un array JavaScript usato da GTM come "coda" di messaggi).
  2. Salva la scelta di consenso dell'utente nel `localStorage` del browser (`consent_analytics`), simulando un consenso esplicito (*opt-in*).
  3. Registra ogni interazione (`lead_demo_click`, `download_dossier_click`) nel `dataLayer` e la stampa in Console per il debug locale.

## Come funziona il flusso (passo passo)
1. **Apertura pagina:** `dataLayer` nasce vuoto; finché l'utente non clicca **"Accetta tracking demo"**, lo stato del consenso resta `denied` (negato).
2. **Azione utente:** cliccando sui pulsanti di test, `tracking.js` chiama la funzione `trackEvent(nomeEvento, parametri)`.
3. **Invio a GTM / GA4:** l'evento finisce dentro `window.dataLayer`. Quando collegherai il tuo contenitore GTM reale (sostituendo `GTM-XXXXXXX` in `index.html`), GTM leggerà questi stessi eventi senza bisogno di riscrivere il codice HTML.

## Verifica tecnica in locale (senza account Google)
1. Apri `index.html` con **Live Server** (o nel browser).
2. Premi `F12` -> vai nella scheda **Console**.
3. Clicca **"Accetta tracking demo"**.
4. Clicca **"Richiedi Demo (CTA)"**.
5. Scrivi `window.dataLayer` nella Console e premi Invio: dovrai vedere l'oggetto evento con `event: "lead_demo_click"` e i suoi parametri.

## Prossimi collegamenti reali (facoltativi quando sei pronto)
* Creare una **Proprietà GA4** dedicata al dominio GitHub Pages.
* Creare un **Contenitore GTM** web e sostituire `GTM-XXXXXXX` in `index.html`.
* Verificare gli eventi in tempo reale con **Google Tag Assistant** (`tagassistant.google.com`).

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Google Analytics 4 (GA4)](https://analytics.google.com/)** — Proprietà GA4, Stream Web (Measurement ID & MP API Secrets), DebugView, Report in tempo reale e Property ID. *(chiavi `x.env`: `GA4_MEASUREMENT_ID`, `GA4_PROPERTY_ID`, `GA4_MP_API_SECRET`)*
- **[Google Tag Manager (GTM)](https://tagmanager.google.com/)** — Gestione container GTM, attivatori window.dataLayer, tag GA4/Pixel e configurazione Consent Mode v2.
- **[Google Tag Assistant (Preview)](https://tagassistant.google.com/)** — Debug in tempo reale di dataLayer, eventi generate_lead e segnali Consent Mode v2.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** HTML/CSS/JS puri con simulatore di eventi `window.dataLayer`, console eventi in pagina e integrazione con `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Generati in locale nel browser al click sui pulsanti demo e salvati in `window.dataLayer`; con consenso Analytics attivo, gli eventi vengono inoltrati anche a GA4 (`G-TKYCP0K4QG`).
- **Perché l'abbiamo costruito così:** Permette di capire fisicamente come nasce un evento nel `dataLayer` prima di toccare GTM o GA4, senza dipendenze esterne.
- **Alternative possibili:** Installare direttamente GTM su un sito WordPress/Next.js oppure usare uno strumento a pagamento come Segment/Tealium per il routing eventi.
