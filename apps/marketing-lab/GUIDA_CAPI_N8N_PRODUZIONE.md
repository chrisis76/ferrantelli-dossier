# Promemoria: Pixel, CAPI, Google Server-Side & n8n in Produzione

Raccolta pratica dei concetti discussi durante il **Modulo 14** che riguardano il passaggio da un ambiente sandbox/simulato a una gestione reale delle campagne pubblicitarie (senza duplicare ciò che è già in `modulo-14-meta-sandbox/DOC.md`).

---

## 1. Differenza pratica tra Pixel, CAPI e Marketing API

- **Meta Pixel (sul tuo sito esterno):** un sensore collegato via codice o ID (es. tramite Google Tag Manager o plugin CMS) a *qualsiasi* sito esterno (non solo negozi dentro Meta). Non va nei banner pubblicitari: si attiva quando l'utente clicca l'annuncio, atterra sul sito e — **solo previo consenso GDPR** — compila un form, guarda una pagina o acquista.
- **Meta Conversions API — CAPI (dietro le quinte / server-side):** manda lo stesso segnale del Pixel direttamente dal tuo server o CRM a Meta, così non si perde se l'utente usa ad-blocker o blocca i cookie.
- **Marketing API (lato piattaforma Ads):** il "telecomando" usato da script Python, n8n o MCP per creare/mettere in pausa campagne e Ad Set, scaricare `Insights` e inviare alert automatici senza aprire Ads Manager.

---

## 2. Il parallelo di Google rispetto a Meta CAPI

| Funzione | Mondo **Meta** | Mondo **Google** |
| :--- | :--- | :--- |
| Sensore sul sito (browser) | Meta Pixel | **Google Tag (`gtag.js`)** / GTM web |
| Invio eventi lato server (generale) | Conversions API (CAPI) | **Server-Side Google Tag Manager (sGTM)** |
| Invio diretto dal server/CRM ad Analytics | Conversions API (CAPI) | **GA4 Measurement Protocol** |
| Collegare lead/vendite reali all'annuncio | Conversions API (CRM / offline) | **Google Ads Enhanced Conversions** & **Offline Conversion Import** |

- **Server-Side GTM (sGTM):** è l'equivalente più diretto. Riceve gli eventi dal sito in un contenitore sul tuo server e li smista sia a Google (GA4 / Google Ads) sia a Meta (CAPI) da un unico punto.
- **GA4 Measurement Protocol:** permette di inviare eventi direttamente da Python, n8n o CRM a GA4 senza passare dal browser.
- **Enhanced Conversions / Offline Import:** abbina le conversioni anche tra dispositivi diversi o dopo giorni (es. da CRM), usando dati criptati/hashati e previo consenso.

---

## 3. Come dividere i ruoli nello stack reale

| Strumento | Ruolo consigliato |
| :--- | :--- |
| **Sito web (GTM + Consent Mode + Pixel/Tag)** | Raccoglie gli eventi e le conversioni rispettando il consenso GDPR |
| **Google Sheets / Excel / Supabase** | Storico metriche Ads (`impressions`, `clicks`, `spend`, `CTR`, `CPC`, breakdown) + confronti col periodo precedente e calcolo risparmio |
| **EspoCRM** | Scheda **Campagna** (anagrafica e ID Meta) + **Lead** + **Opportunità** (ritorno commerciale reale; non nasce per serie storiche giornaliere di CPC/CPM) |
| **n8n** | Orchestratore: legge gli Insights → confronta con lo storico → aggiorna Sheets/DB → manda alert/report su Telegram |

---

## 4. Template e pattern n8n utili in produzione (`n8n.io/workflows`)

1. **Reporting giornaliero e storico:** *Meta Ads to Google Sheets (Daily & Historical Sync)* — Schedule giornaliero, calcolo KPI (`ROAS`, `CPC`, `CTR`, `CPL`, `CPA`), append su Sheets.
2. **Alert automatici su soglie:** *Facebook/Meta Ads Performance Monitoring* (es. template `2436`) — avvisa su Telegram (`MarketRep_bot`) o Slack quando CPC/CTR/ROAS escono dalle soglie.
3. **Webhook account Meta:** *Receive Meta Ads Ad Account Webhooks* (es. template `2311`) — intercetta *creative fatigue* e avvisi di policy in tempo reale.
4. **Analisi con AI (Gemini):** *AI-Driven Meta Ads Reporting* (es. template `2371`) — passa gli Insights a Gemini per individuare anomalie e suggerire riallocazioni budget.
5. **Creazione campagne da spreadsheet:** *Create/Launch Facebook Ads from Google Sheets* — legge parametri/copy da righe strutturate e prepara campagne/Ad Set via Graph API.
6. **Lead Ads → CRM:** *Log & Qualify Meta Lead Ads* — cattura lead dai moduli Meta, filtra duplicati/test, assegna uno score AI e invia i lead qualificati al CRM (es. **EspoCRM**).

---

## 5. Checklist per il passaggio da Sandbox a Produzione

- [ ] Passare l'app Meta in **Live / Public mode** (necessario per creare `AdCreative` via `object_story_spec`).
- [ ] Aggiungere al token gli scope mancanti in base ai bisogni (`ads_read`, `pages_show_list`, `business_management`).
- [ ] Sostituire i dati simulati con `AdAccount.get_insights()` aggiungendo i `breakdowns`:
  - `["age", "gender"]` per demografia;
  - `["country"]` / `["region"]` per area geografica *(per privacy Meta non espone di norma la singola città puntuale)*;
  - `["publisher_platform", "platform_position"]` per posizionamento;
  - `["impression_device"]` per dispositivo.
- [ ] In n8n (Docker), sostituire il nodo snapshot statico con **HTTP Request** (Meta Graph API) e lo storico con **Google Sheets** (o Supabase), oppure inviare i dati dal CSV host tramite Webhook.
- [ ] Collegare **Meta Pixel / CAPI** (o **sGTM + Enhanced Conversions**) sul sito rispettando il consenso GDPR (**Modulo 11**), così da ottimizzare per **Lead/Conversioni** invece che solo per click.
- [ ] Collegare i **Lead reali** al modulo `Campaign` di **EspoCRM** per misurare il ritorno commerciale effettivo.
