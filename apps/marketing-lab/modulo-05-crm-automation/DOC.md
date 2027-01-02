# Modulo 05 — CRM, Email & Automation

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Simula il percorso completo di un potenziale cliente (lead): compila un form su una landing page, il sistema prepara un pacchetto JSON pronto per il CRM e mostra come parte una sequenza di email automatiche.

## Come ricrearlo passo passo (Guida Didattica)

1. Costruisci una landing page con form contatti validato (nome, email, interesse, consenso).
2. Trasforma i campi del form in un payload JSON pulito pronto per un webhook CRM/n8n.
3. Salva i lead di prova in `localStorage` per simulare la pipeline commerciale.
4. Collega opzionalmente il form a un webhook n8n per inviare notifiche Telegram o creare il contatto nel CRM.
<!-- MKLAB:DIDACTIC:END -->

---

## Obiettivo
Simulare il percorso che trasforma un visitatore del sito in un **contatto profilato (lead)** pronto per entrare in un **CRM/ERP** (es. Odoo, Dolibarr, Brevo) e attivare una **sequenza di email automatiche**, senza esporre chiavi API o dati reali lato client.

## File coinvolti
* `modulo-05-crm-automation/index.html`: demo interattiva con form di acquisizione lead, validazione campi, generatore di payload JSON per webhook, anteprima sequenza email e mini-registro locale (`localStorage`).

## Come funziona il flusso reale (in produzione)
1. **Acquisizione:** l'utente compila il form e concede esplicitamente il consenso al trattamento dati (GDPR).
2. **Trasporto (Webhook):** il frontend invia un oggetto JSON (`POST`) a un endpoint sicuro (es. Make, n8n, Cloudflare Worker o backend Python).
3. **Salvataggio CRM:** il workflow crea o aggiorna il contatto nel CRM assegnandogli un'etichetta (`lead_source`, `interest`, `status: nuovo`).
4. **Email Automation:** il contatto entra in una sequenza automatica (es. Giorno 0 benvenuto, Giorno 2 caso studio, Giorno 5 richiesta call).

## Cosa è simulato in questa demo
* L'invio HTTP verso un server esterno è **simulato** in locale: il payload JSON viene mostrato a schermo in tempo reale.
* I lead di prova vengono salvati solo nel browser dell'utente (`localStorage`) e possono essere esportati in JSON o eliminati con un clic.

## Verifica pratica
1. Apri `modulo-05-crm-automation/index.html` con Live Server.
2. Prova a inviare il form senza spuntare la casella privacy per verificare il blocco.
3. Compila un lead di test: osserva la creazione del payload JSON, il popolamento della tabella CRM e l'attivazione della sequenza email.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Landing page di acquisizione lead con form validato, generatore payload JSON per webhook/CRM, sequenza email simulata e mini-pipeline locale + `../shared/consent.js`.
- **Da dove arrivano i dati:** Input del form salvati in `localStorage` del browser (e pronti per essere spediti via `fetch` POST a un webhook n8n).
- **Perché l'abbiamo costruito così:** Permette di testare il flusso lead → JSON → CRM senza configurare subito server SMTP o CRM a pagamento.
- **Alternative possibili:** Collegare un form Typeform/Tally a HubSpot, ActiveCampaign o Brevo tramite Zapier/Make.
