# Guida Generale di Preparazione — Marketing Lab (Da Zero a Operativo)

> **Scopo del documento:** spiegare a chi parte completamente da zero **quali impostazioni vanno fatte manualmente** sui siti esterni (Meta, Google, Telegram, GitHub, n8n, ngrok) per ottenere le chiavi API, e **cosa invece automatizza il Marketing Lab** una volta che le chiavi sono presenti nel file locale `x.env`.  
> **Versione interattiva con filtri e checklist:** [`setup-e-link/index.html`](./setup-e-link/index.html)

---

## Parte 1 — Cosa DEVI fare manualmente sui siti esterni (Prerequisiti obbligatori)

> **Regola OPSEC:** tutte le chiavi e i token vanno inseriti **solo** nel file locale `x.env` (escluso da `.gitignore`) e nelle credenziali criptate di **n8n**. Non committare mai segreti su GitHub né inserirli nei file HTML/JS.

### 1.1 Ecosistema Meta (Facebook & Instagram)
1. **Crea l'app sviluppatore su Meta:**
   - Console: [Meta for Developers — Le mie app](https://developers.facebook.com/apps/)
   - Crea un'app (es. *Marketing Lab*), aggiungi i prodotti **Marketing API** (per Sandbox Mod. 14) e **Instagram / Facebook Login for Business** (per Mod. 16–18).
   - Recupera in *Impostazioni app → Base*: `META_APP_ID` e `META_APP_SECRET`.
2. **Collega Pagina Facebook ↔ Instagram Creator/Business:**
   - Console: [Meta Business Suite](https://business.facebook.com/)
   - Assicurati che l'account Instagram sia **Creator** o **Business** e collegato alla Pagina Facebook.
3. **Genera il primo User Token con i permessi richiesti:**
   - Console: [Graph API Explorer](https://developers.facebook.com/tools/explorer/)
   - Seleziona la tua App, aggiungi i permessi (`pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `instagram_basic`, `instagram_content_publish`, `instagram_manage_insights`, `instagram_manage_comments`), genera il token temporaneo → salvalo in `x.env` come `META_USER_ACCESS_TOKEN`.
   - Verifica sempre scadenze e scope con [Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/).
4. **Crea il Dataset Web nel Portfolio Business (per Modulo 15 — CAPI reale a 0 €):**
   - Console: [Meta Events Manager (Gestione Eventi)](https://eventsmanager.facebook.com/events_manager2/)
   - Seleziona il tuo **Portfolio business** in alto a destra (non l'account pubblicitario personale) → **`+ Collega dati` → Web → Crea**.
   - Apri **Dataset → Impostazioni**:
     - Copia **ID del dataset** → `META_DATASET_ID`.
     - Scorri a **API Conversions → Configura integrazione diretta → Genera token d'accesso** → `META_CAPI_ACCESS_TOKEN`.
   - Apri **Testa gli eventi** → copia il codice `TESTxxxxx` → `META_TEST_EVENT_CODE`.
5. **Sandbox Marketing API (opzionale, solo per Modulo 14):**
   - Console: [Meta for Developers — Marketing API](https://developers.facebook.com/apps/) → prodotto *Marketing API → Strumenti / Sandbox* → copia `META_SANDBOX_AD_ACCOUNT_ID` e `META_SANDBOX_ACCESS_TOKEN`.

### 1.2 Ecosistema Google (GA4, GTM, Cloud, Gemini AI, Sheets)
1. **Google Analytics 4 (Moduli 01, 10, 11, 12, 15):**
   - Console: [Google Analytics 4](https://analytics.google.com/)
   - Crea una proprietà GA4 e uno **Stream Web** → copia `GA4_MEASUREMENT_ID` (`G-XXXXXXXXXX`) e `GA4_PROPERTY_ID` (ID numerico da *Impostazioni proprietà*).
   - Per il **Modulo 15 (Measurement Protocol reale):** vai in *Amministrazione → Stream di dati → il tuo Stream Web → Segreti API di Measurement Protocol → Crea* → copia in `GA4_MP_API_SECRET`.
   - Per verificare gli invii dal vivo: *Amministrazione → Visualizzazione dei dati → DebugView* e *Report → In tempo reale*.
2. **Google Tag Manager (Moduli 01, 10, 11):**
   - Console: [Google Tag Manager](https://tagmanager.google.com/) e [Tag Assistant](https://tagassistant.google.com/)
   - Crea un container Web (`GTM-XXXXXXX`) per gestire tag, attivatori `dataLayer` e Consent Mode v2.
3. **Google Cloud Console — OAuth2 & API (Moduli 09, 12, 17, 18):**
   - Console: [Google Cloud Console — API e servizi](https://console.cloud.google.com/apis/dashboard) e [Credenziali OAuth2](https://console.cloud.google.com/apis/credentials)
   - Crea un progetto gratuito, abilita **Google Analytics Data API**, **Google Analytics Admin API**, **Google Sheets API** e **Google Drive API**.
   - Crea un **ID client OAuth 2.0 (Applicazione Web)** con Redirect URI di n8n (`http://localhost:5678/rest/oauth2-credential/callback`) → copia `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET`.
4. **Google AI Studio — Gemini API (Moduli 17 e 18):**
   - Console: [Google AI Studio — API Keys](https://aistudio.google.com/apikey)
   - Genera una chiave gratuita → salvala in `x.env` come `GEMINI_API_KEY`.
5. **Google Sheets (Database unico `MarketingLab_Meta_DB`):**
   - Console: [Google Sheets](https://docs.google.com/spreadsheets/)
   - Crea un foglio vuoto chiamato `MarketingLab_Meta_DB` e copia il suo `SPREADSHEET_ID` dall'URL (tutte le schede interne `0_Config` … `6_CAPI_Log` vengono poi create automaticamente).
6. **Search Console & Looker Studio (Moduli 02, 04, 10):**
   - Console: [Google Search Console](https://search.google.com/search-console) · [Rich Results Test](https://search.google.com/test/rich-results) · [Looker Studio](https://lookerstudio.google.com/).

### 1.3 Telegram (Notifiche, Intake AI & Approvazione Inline)
1. Apri [@BotFather](https://t.me/BotFather) su Telegram → invia `/newbot` → scegli nome e username → copia il token in `TELEGRAM_BOT_TOKEN`.
2. Invia un primo messaggio al tuo nuovo bot, poi recupera il tuo `chat_id` numerico (es. con [@userinfobot](https://t.me/userinfobot) o `https://api.telegram.org/bot<TOKEN>/getUpdates`) → salvalo in `TELEGRAM_CHAT_ID`.

### 1.4 GitHub (Hosting Media per Reel/Foto & Repository Codice)
1. Crea un repository pubblico per i media dei post (es. `marketinglab-media`): [Crea nuovo repository](https://github.com/new).
2. Genera un **Fine-grained Personal Access Token** con permessi *Contents: Read and write* sul repository media: [GitHub Tokens](https://github.com/settings/tokens?type=beta) → salvalo in `GITHUB_TOKEN`.

### 1.5 n8n Locale & Infrastruttura (Docker, ngrok, Netlify)
1. Avvia **n8n** in locale (`http://localhost:5678`) tramite Docker.
2. In n8n vai in *Settings → n8n API → Create an API key* → salvala in `N8N_API_KEY` (permette agli script di creare/aggiornare workflow e credenziali automaticamente).
3. *(Opzionale, per webhook raggiungibili da sito online)*: registrati gratis su [ngrok Dashboard](https://dashboard.ngrok.com/) → recupera `NGROK_AUTHTOKEN` e il tuo dominio statico gratuito (`NGROK_DOMAIN`).
4. *(Hosting statico portfolio)*: [Netlify](https://app.netlify.com/) oppure GitHub Pages collegato al repository.

---

## Parte 2 — Cosa fa IN AUTOMATICO il Marketing Lab (una volta inserite le chiavi)

Una volta popolato `x.env` con i prerequisiti sopra, **non devi configurare manualmente quasi nulla**:

- **Token permanente Meta (`PAGE` senza scadenza):** lo script Python del Modulo 16 scambia `META_USER_ACCESS_TOKEN` + `META_APP_ID/SECRET` e ottiene automaticamente il Page Token permanente, verificando tutti i 13 scope.
- **Creazione del Database Google Sheets:** le schede `0_Config`, `1_Calendario`, `2_Metrics_Log`, `3_Audience_Audit`, `4_Competitor_Target`, `5_Competitor_Storico` e `6_CAPI_Log` (con intestazioni e dati iniziali) vengono create e popolate via CLI/API.
- **Creazione di Credenziali e Workflow n8n:** tutti i workflow (Mod. 09, 12, 14, 15, 16, 17, 18) e le relative credenziali criptate su n8n vengono creati, aggiornati e attivati via API.
- **Pipeline Editoriale & AI (Mod. 18):** invii una foto, un video o un link su Telegram → n8n carica il file su GitHub, Gemini genera 3 bozze + hashtag, tu approvi/modifichi in chat e scegli lo Smart Schedule separato FB/IG.
- **Competitor Intelligence & Tag AI (Mod. 17):** n8n legge 25 post reali per ogni competitor, calcola `post/giorno`, formato prevalente ed ER, estrae temi e hashtag con Gemini, storicizza su Sheets e offre il test al volo protetto da PIN + tetto 10/giorno + cache.
- **Server-Side Tracking Reale (Mod. 15):** consenso GDPR condiviso (`shared/consent.js`), caricamento opt-in del Pixel Meta, hash `SHA-256` lato server, invio simultaneo a Meta CAPI `v27.0` + Google GA4 Measurement Protocol + log `6_CAPI_Log`.
- **Dashboard HTML & Reportistica:** cruscotti statici/live senza tracker e riepiloghi automatici su Telegram.

---

## Parte 3 — Mappa Chiavi `x.env` → Moduli Marketing Lab

| Modulo | Chiavi `x.env` necessarie | Funziona anche solo offline/locale? |
| :--- | :--- | :--- |
| **Mod. 01 – 08, 10, 11, 19** | Nessuna (solo GTM/GA4 opzionali per test reali) | **Sì, 100%** |
| **Mod. 09** (Report Costi/Ricavi) | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `GOOGLE_CLIENT_ID/SECRET` (via n8n) | Sì (calcolatore) · n8n per invio |
| **Mod. 12** (n8n + GA4 Data API) | `GA4_PROPERTY_ID`, `GOOGLE_CLIENT_ID/SECRET`, `TELEGRAM_*`, `N8N_API_KEY` | Richiede n8n + GA4 |
| **Mod. 14** (Meta Ads Sandbox & MCP) | `META_SANDBOX_AD_ACCOUNT_ID`, `META_SANDBOX_ACCESS_TOKEN`, `TELEGRAM_*` | Sì (dashboard & simulatore) |
| **Mod. 15** (Pixel Opt-in + CAPI + GA4 MP) | `META_DATASET_ID`, `META_CAPI_ACCESS_TOKEN`, `META_TEST_EVENT_CODE`, `GA4_MEASUREMENT_ID`, `GA4_MP_API_SECRET` | Richiede n8n locale/ngrok per invio |
| **Mod. 16** (Social Publishing & Insights) | `META_APP_ID`, `META_APP_SECRET`, `META_PAGE_ID`, `META_IG_USER_ID`, `META_PAGE_ACCESS_TOKEN`, `TELEGRAM_*` | Sì (snapshot statico) · n8n per live |
| **Mod. 17** (Competitor Intelligence + AI) | `META_PAGE_ACCESS_TOKEN`, `META_IG_USER_ID`, `GEMINI_API_KEY`, `MOD17_PREVIEW_PIN`, `TELEGRAM_*`, Google Sheets | Sì (snapshot statico) · n8n per live/PIN |
| **Mod. 18** (Meta Editorial Pipeline AI) | Tutte le chiavi Meta + `GEMINI_API_KEY` + `GITHUB_TOKEN` + `TELEGRAM_*` + Google Sheets + `N8N_API_KEY` | Sì (snapshot statico) · n8n per pipeline |

---

## Parte 4 — Indice dei Workflow n8n Importabili (`WORKFLOW_N8N.md`)

Una volta inserite le chiavi in `x.env` e create le credenziali in n8n, puoi ricreare l'intero ecosistema copiando (`📋 Copia` nel lettore `doc-viewer.html`) e incollando (`Ctrl + V` in n8n) i **15 workflow JSON sanitizzati** già pronti nei singoli moduli:

- **Mod. 09 (Report Costi/Ricavi):** [`modulo-09-report-costi-ricavi/WORKFLOW_N8N.md`](./modulo-09-report-costi-ricavi/WORKFLOW_N8N.md) — 1 workflow
- **Mod. 10 (DataLayer Lead):** [`modulo-10-datalayer-lead/WORKFLOW_N8N.md`](./modulo-10-datalayer-lead/WORKFLOW_N8N.md) — 1 workflow
- **Mod. 14 (Meta Sandbox Alert):** [`modulo-14-meta-sandbox/WORKFLOW_N8N.md`](./modulo-14-meta-sandbox/WORKFLOW_N8N.md) — 1 workflow
- **Mod. 15 (Meta CAPI + GA4 MP):** [`modulo-15-meta-pixel/WORKFLOW_N8N.md`](./modulo-15-meta-pixel/WORKFLOW_N8N.md) — 1 workflow
- **Mod. 16 (Publishing & Insights):** [`modulo-16-social-publishing-analytics/WORKFLOW_N8N.md`](./modulo-16-social-publishing-analytics/WORKFLOW_N8N.md) — 3 workflow
- **Mod. 17 (Competitor IG + AI + PIN):** [`modulo-17-meta-competitor-intelligence/WORKFLOW_N8N.md`](./modulo-17-meta-competitor-intelligence/WORKFLOW_N8N.md) — 3 workflow
- **Mod. 18 (Editorial Pipeline AI):** [`modulo-18_meta_automation/WORKFLOW_N8N.md`](./modulo-18_meta_automation/WORKFLOW_N8N.md) — 5 workflow
