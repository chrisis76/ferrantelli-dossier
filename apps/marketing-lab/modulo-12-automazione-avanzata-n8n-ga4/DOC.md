# Modulo 12 — Automazione Avanzata n8n, Google Sheets & GA4 Data API

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Unisce automaticamente i dati economici salvati su Google Sheets (Modulo 09) con il traffico reale letto da Google Analytics 4 via API, inviandoti ogni 1° del mese alle 09:00 un report completo su Telegram senza dover aprire nessuna dashboard.

## Come ricrearlo passo passo (Guida Didattica)

1. Abilita GA4 Data API e Google Sheets API in Google Cloud Console e crea le credenziali OAuth2 per n8n.
2. Crea un workflow n8n con `Schedule Trigger` (1° del mese, ore 09:00 `Europe/Rome`).
3. Aggiungi i nodi Google Sheets (leggi `Riepilogo`) + Google Analytics (`getReport` con `Execute Once`).
4. Formatta il testo in un nodo `Code` e invialo al tuo bot Telegram.
<!-- MKLAB:DIDACTIC:END -->

---

**Progetto:** Marketing Lab — Fase 5  
**Stato:** Completato (Dicembre 2026)  
**Prerequisiti:** Modulo 09 (`Report Costi-Ricavi` con Webhook e Telegram), proprietà GA4 attiva, progetto Google Cloud Console configurato.

---

## 1. Obiettivo del Modulo
Evolvere l'automazione del Modulo 09 da singolo invio istantaneo a **pipeline dati completa multi-servizio**:
1. Storicizzare automaticamente ogni invio economico su **Google Sheets**.
2. Integrare dati reali di traffico del sito tramite **Google Analytics 4 (GA4 Data API)**.
3. Aggregare e inviare un **riepilogo mensile automatico** su **Telegram** tramite **Schedule Trigger** e logica JavaScript in **n8n**.

---

## 2. Architettura del Sistema

### Componenti utilizzati
- **Frontend:** `index.html` del Modulo 09 (collegato al `Production URL` del webhook).
- **Orchestratore:** n8n (due workflow distinti e pubblicati).
- **Database / Archivio:** Google Sheets — `Marketing Lab - Storico Mod 09`.
- **Analytics:** Google Analytics 4 Data API (`getReport`) + Admin API.
- **Notifiche:** Bot Telegram (`Send Message`, `Parse Mode: HTML`).

### Flussi di lavoro
1. **Workflow 1 — `Report Costi-Ricavi Mod. 09` (Tempo reale)**
   `Webhook (POST Production URL)` → `Telegram` + `Google Sheets (Append Row su Storico)`
2. **Workflow 2 — `Riepilogo Mensile Mod. 09` (Schedulato)**
   `Schedule Trigger` → `Google Sheets (Get Row(s) su Riepilogo)` → `Google Analytics (getReport)` → `Code (JS)` → `Telegram (Send Message)`

---

## 3. Struttura dell'Archivio (Google Sheets)

- **Nome file:** `Marketing Lab - Storico Mod 09` (Google Drive)
- **Schede:**
  - **`Storico`:** registro cronologico dei singoli report inviati dal Modulo 09 (ricavi, costi, margini, IVA, ROI/ROAS, note opzionali).
  - **`Riepilogo`:** tabella aggregata tramite formule automatiche (totali ricavi/costi netti, margine totale, saldo IVA, ROI/ROAS medi, conteggio report registrati).

---

## 4. Configurazione Google Cloud & OAuth2

Su **Google Cloud Console** (stesso progetto già usato per Google Sheets):
1. **API abilitate** (*API e servizi → Libreria*):
   - `Google Analytics Data API` (estrazione report metriche GA4).
   - `Google Analytics Admin API` (elenco proprietà GA4 nei menu a tendina di n8n).
2. **Credenziali OAuth2** (*API e servizi → Credenziali*):
   - Riutilizzato lo stesso **Client ID** OAuth 2.0 esistente.
   - Generato un **nuovo Client Secret** aggiuntivo sullo stesso client (senza invalidare il vecchio secret, mantenendo operativa la connessione Google Sheets).
3. **Credenziale in n8n:**
   - Tipo: `Google Analytics OAuth2 API`.
   - Autorizzazione completata tramite `Sign in with Google`.

---

## 5. Dettaglio Nodi — Workflow `Riepilogo Mensile Mod. 09`

### 5.1 `Schedule Trigger`
- **Trigger Interval:** `Months`
- **Months Between Triggers:** `1`
- **Trigger at Day of Month:** `1`
- **Trigger at Hour:** `9` *(formato 24h)*
- **Trigger at Minute:** `0` *(numero intero 0–59)*
- **Workflow Settings → Timezone:** `Europe/Rome`

### 5.2 `Google Sheets`
- **Resource:** `Sheet Within Document`
- **Operation:** `Get Row(s)`
- **Document:** `Marketing Lab - Storico Mod 09`
- **Sheet:** `Riepilogo`

### 5.3 `Google Analytics` (`getReport`)
- **Resource:** `Report`
- **Operation:** `Get` (`getReport`)
- **Property:** proprietà GA4 *Marketing Lab*
- **Date Range:** `Last 30 Days`
- **Metrics:** `sessions`, `activeUsers`, `eventCount`
- **Dimensions:** *(vuoto, per ottenere i totali aggregati del mese)*
- **Settings → `Execute Once`:** `ON` *(fondamentale per interrogare GA4 una sola volta indipendentemente dal numero di righe lette da Google Sheets)*

### 5.4 `Code` (JavaScript)
- **Modalità:** `Run Once for All Items`
- **Nota sui riferimenti:** i nomi dentro `$('...')` devono coincidere esattamente (maiuscole/spazi inclusi) con i titoli dei nodi presenti sul canvas di n8n.

```javascript
// 1. Dati economici dal nodo Google Sheets (Riepilogo)
const sheetItems = $('Google Sheets').all();
const righeSheet = [];

for (const item of sheetItems) {
  const values = Object.values(item.json).filter(
    v => v !== null && v !== undefined && String(v).trim() !== ''
  );
  if (values.length >= 2) {
    const label = values[values.length - 2];
    const value = values[values.length - 1];
    righeSheet.push(`• <b>${label}:</b>${value}`);
  }
}

// 2. Dati traffico dal nodo Google Analytics (GA4)
const gaItems = $('Google Analytics').all();
let sessions = 0;
let activeUsers = 0;
let eventCount = 0;

for (const item of gaItems) {
  sessions += Number(item.json.sessions || 0);
  activeUsers += Number(item.json.activeUsers || 0);
  eventCount += Number(item.json.eventCount || 0);
}

const dataOggi = $now.toFormat('dd/MM/yyyy');
const messaggio = [
  `📊 <b>Riepilogo Mensile Marketing Lab (Mod. 09)</b>`,
  `📅 Aggiornato al: ${dataOggi}`,
  ``,
  `<b>Dati Economici (Storico Mod. 09)</b>`,
  ...righeSheet,
  ``,
  `<b>Traffico Sito — Ultimi 30 giorni (GA4)</b>`,
  `• <b>Utenti attivi:</b> ${activeUsers}`, `• <b>Sessioni:</b> ${sessions}`,
  `• <b>Eventi totali:</b> ${eventCount}`
].join('\n');

return [{ json: { messaggio } }];
```

### 5.5 `Telegram`
- **Resource:** `Message`
- **Operation:** `Send Message`
- **Text:** `{{ $json.messaggio }}`
- **Additional Fields → Parse Mode:** `HTML`

---

## 6. Test Eseguiti e Troubleshooting

| Problema riscontrato | Causa | Soluzione applicata |
| :--- | :--- | :--- |
| `Failed to fetch` dal Modulo 09 | Refuso nel protocollo dell'URL webhook (`http://` con una `h` in più) | Corretto l'URL in `index.html` con il `Production URL` esatto (`/webhook/`). |
| `Referenced node doesn't exist` nel nodo `Code` | Il nome predefinito del nodo sul canvas non coincideva con `'Google Sheets'` / `'Google Analytics'` | Allineati i nomi nei riferimenti `$('...')` ai titoli effettivi dei nodi sul canvas. |
| Client Secret non recuperabile in n8n | n8n maschera e cripta i secret già salvati | Generato un nuovo Client Secret sullo stesso client OAuth in Google Cloud Console. |
| Avvio schedulato con ~1 min di scarto | Fisiologico disallineamento orologio/scheduler | Comportamento atteso; confermato avvio automatico in scheda `Executions`. |

**Esito test end-to-end:**
- [x] Invio dal Modulo 09 via `Production URL` registrato correttamente su `Storico`.
- [x] Nodo `Google Analytics (getReport)` autenticato e funzionante.
- [x] Messaggio combinato (dati economici + metriche GA4) recapitato correttamente su Telegram.
- [x] Esecuzione automatica tramite `Schedule Trigger` verificata in background.

---

## 7. Checklist di Manutenzione
- [ ] Rimuovere eventuali righe di test nella scheda `Storico` su Google Sheets.
- [ ] Salvare il nuovo Client Secret OAuth2 in un gestore di password.
- [ ] Controllare periodicamente la scheda `Executions` in n8n dopo il 1° del mese alle 09:00.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Google Analytics 4 (GA4)](https://analytics.google.com/)** — Proprietà GA4, Stream Web (Measurement ID & MP API Secrets), DebugView, Report in tempo reale e Property ID. *(chiavi `x.env`: `GA4_MEASUREMENT_ID`, `GA4_PROPERTY_ID`, `GA4_MP_API_SECRET`)*
- **[Google Cloud Console — Credenziali & API](https://console.cloud.google.com/apis/credentials)** — Creazione OAuth2 Client ID/Secret per n8n e abilitazione GA4 Data API, Admin API, Google Sheets API e Drive API. *(chiavi `x.env`: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`)*
- **[Google Sheets (Database Marketing Lab)](https://docs.google.com/spreadsheets/)** — Gestione dei fogli MarketingLab_Meta_DB (0_Config … 6_CAPI_Log) e Marketing Lab - Storico Mod 09.
- **[Telegram @BotFather](https://t.me/BotFather)** — Creazione bot Telegram (/newbot) e recupero del Bot Token per report, alert e intake editoriale. *(chiavi `x.env`: `TELEGRAM_BOT_TOKEN`)*
- **[Telegram @userinfobot (Chat ID)](https://t.me/userinfobot)** — Recupero rapido del proprio chat_id numerico da autorizzare nei filtri di sicurezza dei workflow n8n. *(chiavi `x.env`: `TELEGRAM_CHAT_ID`)*
- **[n8n Locale (Dashboard & Credenziali)](http://localhost:5678)** — Gestione workflow, esecuzioni, credenziali criptate e generazione API Key (Settings → n8n API). *(chiavi `x.env`: `N8N_API_KEY`)*

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Pagina copertina e guida operativa del flusso schedulato mensile n8n + GA4 Data API (`getReport`) + Google Sheets + Telegram + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** I dati reali vivono nel workflow n8n `Riepilogo Mensile Mod. 09` (schedulato il 1° del mese alle 09:00 `Europe/Rome`) che interroga GA4 Data API via OAuth2 e Google Sheets.
- **Perché l'abbiamo costruito così:** Azzerare il lavoro manuale di reportistica mensile ricevendo su Telegram traffico GA4 + margini economici in un unico messaggio.
- **Alternative possibili:** Usare report PDF schedulati di Looker Studio, Supermetrics o Zapier/Make (a pagamento oltre le soglie free).
