# Modulo 14 — Meta Ads Sandbox & MCP Server

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Permette di fare pratica vera con le API pubblicitarie di Meta (creare campagne, Ad Set, esplorare il targeting e simulare budget) dentro la Sandbox ufficiale a 0 €, senza carta di credito e senza erogare annunci reali.

## Come ricrearlo passo passo (Guida Didattica)

1. Attiva il prodotto Marketing API su Meta for Developers e genera un account pubblicitario Sandbox gratuito.
2. Salva ID e token Sandbox in `x.env` e testa le chiamate con gli script Python o il server MCP (`meta_mcp_server.py`).
3. Esporta i report in `data/*.json` per alimentare `index.html`, `explore.html` e `simulator.html`.
4. Importa il workflow demo in `WORKFLOW_N8N.md` per inviare alert KPI su Telegram.
<!-- MKLAB:DIDACTIC:END -->

---

Laboratorio locale per testare le **Meta Marketing API / Graph API** su un account sandbox, gestire le campagne tramite **server MCP** (`meta-ads-sandbox`) ed esportare report statici in **JSON/CSV** visualizzabili in `index.html`.

## File principali

- `export_meta_report.py` — Estrae account info, permessi token (`/me/permissions`), campagne, ad set, ads, insights (`last_30d`), pagine e business portfolio, salvandoli in:
  - `data/meta_report.json` (report completo per la pagina HTML)
  - `data/meta_campaigns.csv` (tabella campagne pronta per Excel / Google Sheets / n8n)
- `explore_sandbox.py` — Esploratore in sola lettura / `validate_only` (zero spese, zero creazioni): mappa permessi vs capacità, verifica 9 endpoint della sandbox, interroga `/search` per esempi di targeting (`adinterest`, `adgeolocation`) ed esegue un dry-run `validate_only` di un Ad Set, salvando in `data/meta_explore.json`.
- `generate_insights_demo.py` — Simulatore opzionale che genera `data/meta_insights_demo.json` e `data/meta_insights_demo.csv` (**dati simulati**, chiaramente etichettati) con lo stesso identico schema di `AdAccount.get_insights()` (breakdown per età/genere, regioni IT, piattaforma/posizionamento e dispositivo).
- `index.html` — Dashboard di reportistica in sola lettura (privacy-by-design, 0 tracker, 0 CDN esterne) che legge `data/meta_report.json` (e mostra i breakdown simulati da `data/meta_insights_demo.json`) e collega `explore.html`.
- `explore.html` — Pagina dell'esploratore sandbox che legge `data/meta_explore.json` e permette di tornare a `index.html`.
- `simulator.html` — Calcolatore *What-If* 100% lato browser (HTML/JS puro, zero chiamate a Meta) che legge `data/meta_insights_demo.json`, confronta la combinazione selezionata con la baseline ed esporta `adset_config.json` pronto per Python / MCP.
- `meta_mcp_server.py` — Server MCP (`MCPServer("meta-ads-sandbox")`, compatibile con `mcp 2.x`) con 12 tool:
  - `list_campaigns`, `create_paused_campaign`, `set_campaign_status`
  - `list_adsets`, `create_paused_adset`, `list_ads`, `search_targeting_options`
  - `check_token_permissions`, `get_account_insights`
  - `list_connected_pages`, `get_page_posts`, `list_businesses`
- `meta_check_campaigns.py` — Verifica rapida da terminale delle campagne presenti nella sandbox.
- `create_campaign_test.py` — Creazione di una campagna di test in stato `PAUSED`.

## Credenziali e sicurezza (OPSEC)

Tutti gli script leggono le variabili dal file `x.env` nella root del repository (`META_ACCESS_TOKEN`, `META_AD_ACCOUNT_ID`, `META_APP_ID`, `META_CAMPAIGN_NAME`).

**Nessun token o segreto viene mai scritto in `data/meta_report.json`, `data/meta_campaigns.csv` o `index.html`.**

## Come aggiornare il report

```powershell
& "apps/marketing-lab/modulo-14-meta-sandbox/.venv/Scripts/python.exe" "apps/marketing-lab/modulo-14-meta-sandbox/export_meta_report.py"
```

Per visualizzare `index.html` senza blocchi CORS su `file://`, avvia un server locale dalla cartella del modulo:

```powershell
python -m http.server 8090 --directory "apps/marketing-lab/modulo-14-meta-sandbox"
```

Poi apri `http://localhost:8090/`. In alternativa puoi aprire `index.html` direttamente e caricare `data/meta_report.json` dal selettore file integrato.

## Riscontri tecnici verificati nella Sandbox

1. **Stato attuale verificato (tutto in `PAUSED`, zero spese):**
   - **Campagna:** `120330000273357411` (`My Quickstart Campaign`, `OUTCOME_TRAFFIC`)
   - **Ad Set:** `120330000273357811` (`MLab Sandbox AdSet IT (PAUSED)`, `5,00 EUR`/giorno teorici)
   - **Endpoint accessibili:** `8/9` (`businesses` bloccato per permesso `business_management` mancante).
   - **Targeting `/search`:** funzionante sia per `adinterest` sia per `adgeolocation`.

2. **Requisito EU Digital Services Act (DSA — `error_subcode 3858081`):**
   - Con targeting sull'Italia (`IT`), Meta richiede esplicitamente i campi `dsa_beneficiary` e `dsa_payor` nella creazione/validazione (`validate_only`) dell'Ad Set. Una volta inclusi, il dry-run passa correttamente (`True`).

3. **Limite *Development Mode* su `AdCreative` (`error_subcode 1885183`):**
   - La creazione di una nuova `AdCreative` via `object_story_spec` collegata a una Pagina reale richiede che l'app Meta sia in modalità **Live / Public**.
   - Per sicurezza del laboratorio, l'app viene lasciata intenzionalmente in **Development Mode** (nessuna pubblicazione, nessuna revisione Meta necessaria).

## Automazione periodica (opzionale)

Puoi schedulare `export_meta_report.py` in uno di questi modi:
- **Antigravity:** usando il comando `/schedule` per rigenerare il report a intervalli regolari.
- **Windows Task Scheduler:** eseguendo `.venv\Scripts\python.exe export_meta_report.py` nella cartella del modulo.
- **n8n / Modulo 12:** leggendo `data/meta_campaigns.csv` o `data/meta_report.json` per inviare riepiloghi su Google Sheets / Telegram.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Meta for Developers — Le mie App](https://developers.facebook.com/apps/)** — Creazione app, App ID, App Secret, aggiunta prodotti Marketing API e Instagram/Facebook Login, passaggio Development/Live. *(chiavi `x.env`: `META_APP_ID`, `META_APP_SECRET`)*
- **[Graph API Explorer](https://developers.facebook.com/tools/explorer/)** — Generazione User Access Token iniziale con scelta permessi (pages_*, instagram_*) e test query Graph API v27.0. *(chiavi `x.env`: `META_USER_ACCESS_TOKEN`, `META_PAGE_ID`, `META_IG_USER_ID`)*
- **[Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/)** — Verifica scadenza token (Never/Data Access), tipo token (USER vs PAGE) e permessi effettivamente attivi. *(chiavi `x.env`: `META_PAGE_ACCESS_TOKEN`, `META_CAPI_ACCESS_TOKEN`)*
- **[Meta Blueprint (Corsi ufficiali)](https://www.facebook.com/business/learn)** — Percorso di studio gratuito ufficiale su Meta Ads, aste, Learning Phase e attribuzione.
- **[Telegram @BotFather](https://t.me/BotFather)** — Creazione bot Telegram (/newbot) e recupero del Bot Token per report, alert e intake editoriale. *(chiavi `x.env`: `TELEGRAM_BOT_TOKEN`)*
- **[Telegram @userinfobot (Chat ID)](https://t.me/userinfobot)** — Recupero rapido del proprio chat_id numerico da autorizzare nei filtri di sicurezza dei workflow n8n. *(chiavi `x.env`: `TELEGRAM_CHAT_ID`)*
- **[n8n Locale (Dashboard & Credenziali)](http://localhost:5678)** — Gestione workflow, esecuzioni, credenziali criptate e generazione API Key (Settings → n8n API). *(chiavi `x.env`: `N8N_API_KEY`)*

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Suite multi-pagina (`index.html`, `explore.html`, `simulator.html`) in HTML/CSS/JS puri per esplorare la Meta Marketing API Sandbox, visualizzare report JSON/CSV e simulare budget What-If + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** File statici `data/meta_report.json`, `data/meta_explore.json` e `data/meta_insights_demo.json` generati dagli script Python locali e dal server MCP (`meta_mcp_server.py`).
- **Perché l'abbiamo costruito così:** Permette di testare chiamate reali alla Marketing API e regole UE (DSA) senza spendere 1 € né esporre token nel browser.
- **Alternative possibili:** Usare direttamente Meta Ads Manager in bozza oppure tool MCP/PPC a pagamento come Adspirer o Adalysis.

---

## Workflow n8n Importabile (JSON Sanitizzato)

- **[Apri `WORKFLOW_N8N.md`](./WORKFLOW_N8N.md)** — Descrizione dei nodi, link di ricerca guida n8n su Google e **JSON completo pronto da copiare e incollare (`Ctrl + V`) su n8n** (0 segreti esposti).
