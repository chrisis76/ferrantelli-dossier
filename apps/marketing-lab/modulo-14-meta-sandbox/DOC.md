# Modulo 14 — Meta Ads Sandbox & MCP Server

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
