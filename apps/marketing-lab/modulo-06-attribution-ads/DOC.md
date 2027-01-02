# Modulo 06 — Attribuzione UTM, Click ID & Tracciamento Server-Side

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Spiega come non perdere mai l'origine di un contatto: quando un utente arriva da un link UTM, la pagina memorizza automaticamente sorgente e campagna e li allega al lead, così sai esattamente quale canale ha funzionato.

## Come ricrearlo passo passo (Guida Didattica)

1. Leggi i parametri `utm_*` da `window.location.search` all'apertura della pagina.
2. Salva i lead insieme ai loro UTM in `localStorage` (`marketing_lab_mod06_leads`).
3. Aggiungi l'invio opzionale via `fetch` POST al webhook n8n (`lead-demo`).
4. Collega i dati raccolti al Modulo 09 per calcolare il costo per lead reale (CPL).
<!-- MKLAB:DIDACTIC:END -->

---

## Obiettivo
Simulare e implementare il flusso completo che cattura i parametri di provenienza delle campagne pubblicitarie (`utm_*`, `gclid`, `fbclid`), li mantiene persistenti durante la navigazione (`sessionStorage`), li normalizza in **n8n** e prepara i payload **server-side** per **Meta Conversions API (CAPI)** e **Google Ads (Offline Conversions)** sui lead qualificati, senza esporre token o chiavi API lato client.

## File coinvolti
- `modulo-06-attribution-ads/index.html`: demo interattiva (basata sul Modulo 05) con lettura automatica dei parametri dall'URL (`URLSearchParams`), persistenza in `sessionStorage`, pulsanti di test rapido (Meta/Google), anteprima del payload JSON per il Webhook n8n, anteprima Meta CAPI con hash `SHA-256` reale (`Web Crypto API`) e mini-pipeline CRM in `localStorage`.
- `modulo-06-attribution-ads/workflow-n8n.json` *(consigliato come backup)*: export locale del workflow n8n aggiornato con i nodi di normalizzazione, hashing e routing condizionale verso Meta e Google Ads.

## Come funziona il flusso reale (in produzione)
1. **Atterraggio e cattura:** l'utente arriva sul sito da un link tracciato o annuncio (es. `?utm_source=meta&utm_medium=cpc&utm_campaign=lead_2026&fbclid=...` oppure `?gclid=...`). Lo script salva i parametri in `sessionStorage` (`lead_attribution`) per non perderli se l'utente naviga verso altre pagine prima di compilare il form.
2. **Acquisizione e invio al Webhook:** alla compilazione del form con consenso privacy/GDPR, lo script fonde i dati del contatto con l'oggetto `attribution` (struttura fissa) e li invia in `POST` al Webhook n8n insieme a un `event_id` univoco.
3. **Normalizzazione (`Normalizza Lead`):** subito dopo il nodo `Webhook`, un nodo `Code` (`JavaScript`) gestisce sia oggetti JSON già parsati che stringhe grezze, divide `full_name` in `first_name` / `last_name` per EspoCRM, normalizza l'email (minuscolo e senza spazi) e garantisce che tutti i campi di attribuzione siano valorizzati (evitando `undefined`).
4. **Rami paralleli di base:** da `Normalizza Lead` partono in parallelo il salvataggio su **Google Sheets**, l'invio **Email**, la creazione/aggiornamento del Lead su **EspoCRM** (con gestione duplicati `409`) e lo scoring AI (**Gemini → Code → If `score >= 7`**).
5. **Hashing SHA-256 (`Crypto`) sui lead qualificati:** dall'uscita `true` di `If (score >= 7)` partono in parallelo la notifica **Telegram** e il nodo nativo **Crypto** (`Action: Hash`, `Type: SHA256`, `Encoding: Hex`, `Property Name: email_hash`) sull'email normalizzata.
6. **Routing condizionale parallelo (`If` → Meta / Google):** in uscita dal nodo `Crypto` si diramano due nodi **`If`** indipendenti (con uscite `false` lasciate vuote per evitare errori in assenza di uno o entrambi i Click ID):
   - **`If: Ha fbclid?`** — controlla `{{ ($('Normalizza Lead').item.json.fbclid || '').trim() }}` (`is not empty`). Se `true`, passa a **`Prepara Meta CAPI`**, che costruisce `capi_payload` con `event_name: "Lead"`, `event_time` (Unix), `event_id`, `user_data.em` (`[email_hash]`), `user_data.fbc` (`fb.1.<timestamp>.<fbclid>`) e `custom_data` (`interest`, `utm_campaign`, `score`), poi al nodo **`Invia a Meta CAPI`** (`HTTP Request` verso `graph.facebook.com`).
   - **`If: Ha gclid?`** — controlla `{{ ($('Normalizza Lead').item.json.gclid || '').trim() }}` (`is not empty`). Se `true`, passa a **`Prepara Google Ads`**, che costruisce `google_ads_payload` con `gclid`, `conversionAction`, `conversionDateTime` (`yyyy-MM-dd HH:mm:ss+00:00`), `conversionValue` (`score`), `currencyCode: "EUR"` e `userIdentifiers` (`hashedEmail`).

## Cosa è simulato in questa demo
- La persistenza dei parametri `utm_*`, `gclid` e `fbclid` in `sessionStorage`, la normalizzazione in `Normalizza Lead`, il calcolo dell'hash `SHA-256` nel nodo `Crypto`, il routing condizionale dei due nodi `If` e la generazione dei payload `capi_payload` e `google_ads_payload` avvengono **realmente**.
- L'invio HTTP finale verso **Meta Conversions API** (`Invia a Meta CAPI` lasciato disattivato) e verso **Google Ads API** resta **simulato/predisposto**, in attesa di collegare credenziali reali o ambienti sandbox (`Pixel ID`, `Access Token`, `test_event_code` per Meta; `Customer ID` e `Conversion Action` per Google Ads).

## Verifica pratica
1. Apri `modulo-06-attribution-ads/index.html` con Live Server (oppure arrivaci dai link tracciati nell'`index.html` principale) e verifica in `F12` → **Application** → **Session Storage** la chiave `lead_attribution`.
2. **Test Meta:** clicca **Simula arrivo da Meta Ads** e invia un lead verso n8n. Verifica che, con `score >= 7`, **`Crypto`** generi `email_hash` (64 caratteri), **`If: Ha fbclid?`** vada su `true` eseguendo **`Prepara Meta CAPI`** (con `em` valorizzato e `fbc` corretto) e **`If: Ha gclid?`** resti su `false` senza errori.
3. **Test Google:** clicca **Simula arrivo da Google Ads** e invia un lead. Verifica che **`If: Ha gclid?`** vada su `true` eseguendo **`Prepara Google Ads`** con `gclid` e `hashedEmail`, mentre **`If: Ha fbclid?`** resti su `false`.
4. **Test organico:** azzera `sessionStorage` e invia un lead senza Click ID: entrambi i nodi `If` devono risultare `false` senza generare errori, lasciando funzionanti Sheets, Email, EspoCRM e Telegram.
5. Verifica che l'hash `SHA-256` mostrato in `user_data.em` su n8n coincida con quello visualizzato nel riquadro 3 di `modulo-06-attribution-ads/index.html`.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Form lead con cattura automatica dei parametri `utm_*` dalla URL, salvataggio in `localStorage` (`marketing_lab_mod06_leads`) e predisposizione invio a n8n (`lead-demo`) + `../shared/consent.js`.
- **Da dove arrivano i dati:** Query string della pagina (`window.location.search`) + dati del form salvati in `localStorage` e opzionalmente inviati al webhook n8n.
- **Perché l'abbiamo costruito così:** Mostra come conservare l'attribuzione di marketing (sorgente/campagna) fino al momento della conversione e consolidarla poi nel Modulo 09.
- **Alternative possibili:** Usare script di attribuzione dedicati come Attributer, Hyros o Triple Whale, oppure CRM con tracciamento UTM nativo (HubSpot).
