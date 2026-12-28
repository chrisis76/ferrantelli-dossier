# Modulo 10 — Tracking Lead via `dataLayer.push`, GTM e GA4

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