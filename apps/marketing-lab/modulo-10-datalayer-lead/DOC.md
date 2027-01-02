# Modulo 10 — Tracking Lead via `dataLayer.push`, GTM e GA4

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Mostra come collegare un vero form contatti a Google Tag Manager e Google Analytics 4 usando l'evento standard `generate_lead`, così ogni richiesta ricevuta diventa una conversione misurabile.

## Come ricrearlo passo passo (Guida Didattica)

1. Crea un form lead che al submit esegue `dataLayer.push({ event: 'generate_lead', ... })`.
2. In Google Tag Manager crea un attivatore Evento personalizzato su `generate_lead`.
3. Collega l'attivatore a un tag Evento GA4 e verifica in Google Tag Assistant (Preview).
4. Opzionalmente collega il form al workflow n8n in `WORKFLOW_N8N.md` per inviare i dati al CRM.
<!-- MKLAB:DIDACTIC:END -->

---

## Stato del modulo
- **Stato:** Completato e pubblicato (testato in locale e verificato in Tag Assistant + GA4 DebugView)
- **Data ultimo aggiornamento:** Dicembre 2026
- **Contenitore GTM:** `GTM-PJKKCC4V`

## Posizione e URL di pubblicazione
- **Percorso locale:** `ferrantelli-dossier/apps/marketing-lab/modulo-10-datalayer-lead/`
- **Netlify (produzione):** `https://ferrantelli-dossier.netlify.app/apps/marketing-lab/modulo-10-datalayer-lead/`
- **GitHub Pages (produzione):** `https://chrisis76.github.io/ferrantelli-dossier/apps/marketing-lab/modulo-10-datalayer-lead/`

## Architettura del flusso
1. **Frontend (`index.html`):** alla validazione del form (con consenso privacy attivo), la funzione `pushGenerateLeadToDataLayer(payload)` invia l'evento `generate_lead` al `dataLayer` insieme ai parametri tecnici non personali.
2. **Google Tag Manager (`GTM-PJKKCC4V`):**
   - **Attivatore:** `Evento - Generate Lead` (tipo: *Evento personalizzato*, nome evento: `generate_lead`, regex disattivata).
   - **Variabili di livello dati (Versione 2):**
     - `DLV - form_id` → `form_id`
     - `DLV - lead_interest` → `lead_interest`
     - `DLV - utm_source` → `utm_source`
     - `DLV - modulo_provenienza` → `modulo_provenienza`
   - **Tag:** `GA4 - Event - Generate Lead` (tipo: *Google Analytics: evento GA4*, nome evento: `generate_lead`, collegato a `Evento - Generate Lead`).
3. **Google Analytics 4 (proprietà Marketing Lab):**
   - Ricezione verificata in **DebugView** e pubblicazione attiva tramite **Invia → Pubblica**.
   - Dimensioni personalizzate (ambito *Evento*) registrate per i report standard ed Esplorazioni (attive sui nuovi dati entro 24–48 ore).

## Gestione locale vs online (n8n e EspoCRM)
- **Locale:** n8n (`http://localhost:5678`) e EspoCRM (`http://localhost:8080`) girano solo in ambiente locale.
- **Online (Netlify / GitHub Pages):** per testare il tracciamento GTM/GA4 senza errori di rete verso `localhost`, selezionare la modalità **Solo simulazione locale** nel form.

## Privacy e GDPR
- Nessun dato personale (nome, cognome, email) viene inviato a GTM/GA4.
- GA4 riceve solo metadati tecnici dell'evento (`form_id`, `lead_interest`, `utm_source`, `modulo_provenienza`).
- I dati personali del form sono destinati esclusivamente al backend/automazione (n8n → EspoCRM) in ambiente abilitato.

## Note operative per il debug
- Su **Live Server** avviato dalla root di `ferrantelli-dossier/`, collegare Tag Assistant usando l'URL completo `/apps/marketing-lab/modulo-10-datalayer-lead/index.html` (e non `/index.html`, che apre la home priva dello snippet GTM).

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Google Analytics 4 (GA4)](https://analytics.google.com/)** — Proprietà GA4, Stream Web (Measurement ID & MP API Secrets), DebugView, Report in tempo reale e Property ID. *(chiavi `x.env`: `GA4_MEASUREMENT_ID`, `GA4_PROPERTY_ID`, `GA4_MP_API_SECRET`)*
- **[Google Tag Manager (GTM)](https://tagmanager.google.com/)** — Gestione container GTM, attivatori window.dataLayer, tag GA4/Pixel e configurazione Consent Mode v2.
- **[Google Tag Assistant (Preview)](https://tagassistant.google.com/)** — Debug in tempo reale di dataLayer, eventi generate_lead e segnali Consent Mode v2.
- **[Google Looker Studio](https://lookerstudio.google.com/)** — Creazione dashboard BI visuali collegate a GA4 e Google Sheets.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Simulatore form lead con push strutturato dell'evento `generate_lead` in `window.dataLayer`, ispettore JSON live e guida pratica GTM→GA4 + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Eventi generati dal form e spinti in `window.dataLayer` (pronti per essere intercettati da Google Tag Manager / Tag Assistant).
- **Perché l'abbiamo costruito così:** Standardizza il nome evento (`generate_lead`) e i parametri secondo la tassonomia ufficiale GA4.
- **Alternative possibili:** Configurare direttamente i tag di conversione dentro GTM su un CMS reale o tramite plugin dedicati (es. GTM4WP).

---

## Workflow n8n Importabile (JSON Sanitizzato)

- **[Apri `WORKFLOW_N8N.md`](./WORKFLOW_N8N.md)** — Descrizione dei nodi, link di ricerca guida n8n su Google e **JSON completo pronto da copiare e incollare (`Ctrl + V`) su n8n** (0 segreti esposti).
