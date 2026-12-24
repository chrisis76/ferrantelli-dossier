# Modulo 01 — Fondamenta & Tracking (GTM, GA4, Consenso)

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
