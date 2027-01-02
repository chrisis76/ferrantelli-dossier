# Modulo 14 — Meta Ads Insights & Alert (Sandbox Demo) — Workflow n8n (Guida & JSON Importabile)

> **Come importare in n8n in 30 secondi:**
> 1. Completa i prerequisiti API nella **[Guida Setup da Zero](../GUIDA_SETUP_DA_ZERO.md)** (e nella pagina interattiva **[Setup & Link Console](../setup-e-link/index.html)**).
> 2. Clicca **`📋 Copia`** sul blocco JSON qui sotto (tutti gli ID personali e le credenziali sono già stati sanitizzati con placeholder `TUO_...`).
> 3. Apri un workflow vuoto su **n8n** (`http://localhost:5678`), premi **`Ctrl + V`** sulla tela, collega le tue credenziali e sostituisci eventuali placeholder `TUO_...`.

- **[🔍 Cerca su Google guida aggiornata n8n per questo workflow](https://www.google.com/search?q=come%20creare%20workflow%20n8n%20alert%20KPI%20Meta%20Ads%20Telegram%202027)**
- **[📄 Torna al DOC.md del modulo](./DOC.md)**

---

## 1. `Modulo 14 - Meta Ads Insights & Alert (Sandbox Demo)`

**Cosa fa:** Carica i dati insights demo della Sandbox Meta, confronta le variazioni rispetto allo storico e invia un alert formattato su Telegram.

**Nodi inclusi (5):** `Manual Trigger` (manualTrigger) → `Load Meta Insights Demo` (code) → `Compare vs History & Build Alert` (code) → `Send Telegram Report` (telegram) → `Sticky Note` (stickyNote)

```json
{
  "name": "Modulo 14 - Meta Ads Insights & Alert (Sandbox Demo)",
  "nodes": [
    {
      "id": "manual-trigger-1",
      "name": "Manual Trigger",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [
        160,
        300
      ],
      "parameters": {}
    },
    {
      "id": "code-load-demo",
      "name": "Load Meta Insights Demo",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        380,
        300
      ],
      "parameters": {
        "jsCode": "// Snapshot dimostrativo + ultimi 3 mesi storici simulati (baseline di confronto)\n// In produzione: sostituisci con HTTP Request -> Meta Graph API + lettura Google Sheets / CSV\nconst payload = {\r\n  \"meta\": {\r\n    \"title\": \"Insights Dimostrativi Simulati (schema Meta Ads API)\",\r\n    \"simulated\": true,\r\n    \"disclaimer\": \"DATI FINTI / SIMULATI: la sandbox Meta Ads non eroga traffico reale. Lo schema JSON rispetta esattamente quello restituito da AdAccount.get_insights().\",\r\n    \"generated_by\": \"generate_insights_demo.py\",\r\n    \"currency\": \"EUR\",\r\n    \"date_start\": \"2026-11-28\",\r\n    \"date_stop\": \"2026-12-27\",\r\n    \"campaign_id\": \"120330000273357411\",\r\n    \"adset_id\": \"120330000273357811\"\r\n  },\r\n  \"totals\": {\r\n    \"impressions\": 14529,\r\n    \"reach\": 9918,\r\n    \"clicks\": 331,\r\n    \"spend\": 148.03,\r\n    \"ctr\": 2.28,\r\n    \"cpc\": 0.45,\r\n    \"cpm\": 10.19\r\n  },\r\n  \"breakdowns\": {\r\n    \"by_age_gender\": [\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"18-24\",\r\n        \"gender\": \"female\",\r\n        \"impressions\": \"1450\",\r\n        \"reach\": \"1117\",\r\n        \"clicks\": \"26\",\r\n        \"spend\": \"11.25\",\r\n        \"ctr\": \"1.79\",\r\n        \"cpc\": \"0.43\",\r\n        \"cpm\": \"7.76\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"18-24\",\r\n        \"gender\": \"male\",\r\n        \"impressions\": \"2026\",\r\n        \"reach\": \"1470\",\r\n        \"clicks\": \"31\",\r\n        \"spend\": \"13.01\",\r\n        \"ctr\": \"1.53\",\r\n        \"cpc\": \"0.42\",\r\n        \"cpm\": \"6.42\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"25-34\",\r\n        \"gender\": \"female\",\r\n        \"impressions\": \"1794\",\r\n        \"reach\": \"1335\",\r\n        \"clicks\": \"49\",\r\n        \"spend\": \"23.24\",\r\n        \"ctr\": \"2.73\",\r\n        \"cpc\": \"0.47\",\r\n        \"cpm\": \"12.95\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"25-34\",\r\n        \"gender\": \"male\",\r\n        \"impressions\": \"2149\",\r\n        \"reach\": \"1455\",\r\n        \"clicks\": \"51\",\r\n        \"spend\": \"25.35\",\r\n        \"ctr\": \"2.37\",\r\n        \"cpc\": \"0.50\",\r\n        \"cpm\": \"11.80\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"35-44\",\r\n        \"gender\": \"female\",\r\n        \"impressions\": \"1217\",\r\n        \"reach\": \"784\",\r\n        \"clicks\": \"38\",\r\n        \"spend\": \"20.19\",\r\n        \"ctr\": \"3.12\",\r\n        \"cpc\": \"0.53\",\r\n        \"cpm\": \"16.59\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"35-44\",\r\n        \"gender\": \"male\",\r\n        \"impressions\": \"1593\",\r\n        \"reach\": \"1154\",\r\n        \"clicks\": \"45\",\r\n        \"spend\": \"21.17\",\r\n        \"ctr\": \"2.82\",\r\n        \"cpc\": \"0.47\",\r\n        \"cpm\": \"13.29\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"45-54\",\r\n        \"gender\": \"female\",\r\n        \"impressions\": \"840\",\r\n        \"reach\": \"548\",\r\n        \"clicks\": \"18\",\r\n        \"spend\": \"9.87\",\r\n        \"ctr\": \"2.14\",\r\n        \"cpc\": \"0.55\",\r\n        \"cpm\": \"11.75\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"45-54\",\r\n        \"gender\": \"male\",\r\n        \"impressions\": \"915\",\r\n        \"reach\": \"632\",\r\n        \"clicks\": \"19\",\r\n        \"spend\": \"11.30\",\r\n        \"ctr\": \"2.08\",\r\n        \"cpc\": \"0.59\",\r\n        \"cpm\": \"12.35\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"55-64\",\r\n        \"gender\": \"female\",\r\n        \"impressions\": \"407\",\r\n        \"reach\": \"260\",\r\n        \"clicks\": \"8\",\r\n        \"spend\": \"5.34\",\r\n        \"ctr\": \"1.97\",\r\n        \"cpc\": \"0.67\",\r\n        \"cpm\": \"13.12\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"age\": \"55-64\",\r\n        \"gender\": \"male\",\r\n        \"impressions\": \"509\",\r\n        \"reach\": \"323\",\r\n        \"clicks\": \"9\",\r\n        \"spend\": \"5.32\",\r\n        \"ctr\": \"1.77\",\r\n        \"cpc\": \"0.59\",\r\n        \"cpm\": \"10.45\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      }\r\n    ],\r\n    \"by_region\": [\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Lombardia\",\r\n        \"impressions\": \"3521\",\r\n        \"reach\": \"2438\",\r\n        \"clicks\": \"85\",\r\n        \"spend\": \"38.16\",\r\n        \"ctr\": \"2.41\",\r\n        \"cpc\": \"0.45\",\r\n        \"cpm\": \"10.84\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Lazio\",\r\n        \"impressions\": \"1631\",\r\n        \"reach\": \"1038\",\r\n        \"clicks\": \"44\",\r\n        \"spend\": \"21.49\",\r\n        \"ctr\": \"2.70\",\r\n        \"cpc\": \"0.49\",\r\n        \"cpm\": \"13.18\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Veneto\",\r\n        \"impressions\": \"1910\",\r\n        \"reach\": \"1193\",\r\n        \"clicks\": \"38\",\r\n        \"spend\": \"17.34\",\r\n        \"ctr\": \"1.99\",\r\n        \"cpc\": \"0.46\",\r\n        \"cpm\": \"9.08\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Emilia-Romagna\",\r\n        \"impressions\": \"1589\",\r\n        \"reach\": \"1009\",\r\n        \"clicks\": \"32\",\r\n        \"spend\": \"15.58\",\r\n        \"ctr\": \"2.01\",\r\n        \"cpc\": \"0.49\",\r\n        \"cpm\": \"9.80\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Piemonte\",\r\n        \"impressions\": \"1044\",\r\n        \"reach\": \"723\",\r\n        \"clicks\": \"27\",\r\n        \"spend\": \"13.46\",\r\n        \"ctr\": \"2.59\",\r\n        \"cpc\": \"0.50\",\r\n        \"cpm\": \"12.89\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Toscana\",\r\n        \"impressions\": \"1027\",\r\n        \"reach\": \"652\",\r\n        \"clicks\": \"24\",\r\n        \"spend\": \"11.97\",\r\n        \"ctr\": \"2.34\",\r\n        \"cpc\": \"0.50\",\r\n        \"cpm\": \"11.66\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Campania\",\r\n        \"impressions\": \"1030\",\r\n        \"reach\": \"793\",\r\n        \"clicks\": \"22\",\r\n        \"spend\": \"11.95\",\r\n        \"ctr\": \"2.14\",\r\n        \"cpc\": \"0.54\",\r\n        \"cpm\": \"11.60\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Sicilia\",\r\n        \"impressions\": \"783\",\r\n        \"reach\": \"557\",\r\n        \"clicks\": \"16\",\r\n        \"spend\": \"8.38\",\r\n        \"ctr\": \"2.04\",\r\n        \"cpc\": \"0.52\",\r\n        \"cpm\": \"10.70\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Puglia\",\r\n        \"impressions\": \"499\",\r\n        \"reach\": \"343\",\r\n        \"clicks\": \"13\",\r\n        \"spend\": \"6.92\",\r\n        \"ctr\": \"2.61\",\r\n        \"cpc\": \"0.53\",\r\n        \"cpm\": \"13.87\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"country\": \"IT\",\r\n        \"region\": \"Liguria\",\r\n        \"impressions\": \"445\",\r\n        \"reach\": \"295\",\r\n        \"clicks\": \"11\",\r\n        \"spend\": \"5.85\",\r\n        \"ctr\": \"2.47\",\r\n        \"cpc\": \"0.53\",\r\n        \"cpm\": \"13.15\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      }\r\n    ],\r\n    \"by_platform\": [\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"publisher_platform\": \"instagram\",\r\n        \"platform_position\": \"feed\",\r\n        \"impressions\": \"3508\",\r\n        \"reach\": \"2438\",\r\n        \"clicks\": \"87\",\r\n        \"spend\": \"41.00\",\r\n        \"ctr\": \"2.48\",\r\n        \"cpc\": \"0.47\",\r\n        \"cpm\": \"11.69\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"publisher_platform\": \"instagram\",\r\n        \"platform_position\": \"instagram_stories\",\r\n        \"impressions\": \"3857\",\r\n        \"reach\": \"2584\",\r\n        \"clicks\": \"84\",\r\n        \"spend\": \"32.03\",\r\n        \"ctr\": \"2.18\",\r\n        \"cpc\": \"0.38\",\r\n        \"cpm\": \"8.30\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"publisher_platform\": \"instagram\",\r\n        \"platform_position\": \"instagram_reels\",\r\n        \"impressions\": \"1984\",\r\n        \"reach\": \"1527\",\r\n        \"clicks\": \"59\",\r\n        \"spend\": \"22.22\",\r\n        \"ctr\": \"2.97\",\r\n        \"cpc\": \"0.38\",\r\n        \"cpm\": \"11.20\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"publisher_platform\": \"facebook\",\r\n        \"platform_position\": \"feed\",\r\n        \"impressions\": \"3453\",\r\n        \"reach\": \"2222\",\r\n        \"clicks\": \"70\",\r\n        \"spend\": \"35.39\",\r\n        \"ctr\": \"2.03\",\r\n        \"cpc\": \"0.51\",\r\n        \"cpm\": \"10.25\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"publisher_platform\": \"facebook\",\r\n        \"platform_position\": \"facebook_reels\",\r\n        \"impressions\": \"1144\",\r\n        \"reach\": \"758\",\r\n        \"clicks\": \"22\",\r\n        \"spend\": \"11.57\",\r\n        \"ctr\": \"1.92\",\r\n        \"cpc\": \"0.53\",\r\n        \"cpm\": \"10.11\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"publisher_platform\": \"facebook\",\r\n        \"platform_position\": \"marketplace\",\r\n        \"impressions\": \"583\",\r\n        \"reach\": \"389\",\r\n        \"clicks\": \"9\",\r\n        \"spend\": \"5.82\",\r\n        \"ctr\": \"1.54\",\r\n        \"cpc\": \"0.65\",\r\n        \"cpm\": \"9.98\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      }\r\n    ],\r\n    \"by_device\": [\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"impression_device\": \"iphone\",\r\n        \"impressions\": \"6067\",\r\n        \"reach\": \"4340\",\r\n        \"clicks\": \"137\",\r\n        \"spend\": \"68.07\",\r\n        \"ctr\": \"2.26\",\r\n        \"cpc\": \"0.50\",\r\n        \"cpm\": \"11.22\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"impression_device\": \"android_smartphone\",\r\n        \"impressions\": \"5850\",\r\n        \"reach\": \"4415\",\r\n        \"clicks\": \"148\",\r\n        \"spend\": \"72.66\",\r\n        \"ctr\": \"2.53\",\r\n        \"cpc\": \"0.49\",\r\n        \"cpm\": \"12.42\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"impression_device\": \"desktop\",\r\n        \"impressions\": \"970\",\r\n        \"reach\": \"686\",\r\n        \"clicks\": \"22\",\r\n        \"spend\": \"11.81\",\r\n        \"ctr\": \"2.27\",\r\n        \"cpc\": \"0.54\",\r\n        \"cpm\": \"12.18\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      },\r\n      {\r\n        \"campaign_id\": \"120330000273357411\",\r\n        \"campaign_name\": \"My Quickstart Campaign\",\r\n        \"adset_id\": \"120330000273357811\",\r\n        \"adset_name\": \"MLab Sandbox AdSet IT (PAUSED)\",\r\n        \"impression_device\": \"ipad\",\r\n        \"impressions\": \"270\",\r\n        \"reach\": \"194\",\r\n        \"clicks\": \"6\",\r\n        \"spend\": \"3.10\",\r\n        \"ctr\": \"2.22\",\r\n        \"cpc\": \"0.52\",\r\n        \"cpm\": \"11.48\",\r\n        \"date_start\": \"2026-11-28\",\r\n        \"date_stop\": \"2026-12-27\"\r\n      }\r\n    ]\r\n  }\r\n};\nconst previousPeriod = {\n  period_label: '2026-11 (Simulato)',\n  impressions: 13890,\n  clicks: 304,\n  spend_eur: 149.20,\n  ctr_pct: 2.19,\n  cpc_eur: 0.49\n};\nreturn [{ json: { ...payload, previous_period: previousPeriod } }];"
      }
    },
    {
      "id": "code-analyze",
      "name": "Compare vs History & Build Alert",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        620,
        300
      ],
      "parameters": {
        "jsCode": "const data = $input.first().json;\nconst totals = data.totals || {};\nconst prev = data.previous_period || {};\nconst b = data.breakdowns || {};\n\nfunction bestWorst(rows, labelFn) {\n  if (!rows || !rows.length) return { best: '—', worst: '—' };\n  const sorted = [...rows].sort((a, b) => parseFloat(a.cpc) - parseFloat(b.cpc));\n  const top = sorted[0];\n  const low = sorted[sorted.length - 1];\n  return {\n    best: `${labelFn(top)} (CPC ${top.cpc}€, CTR ${top.ctr}%)`,\n    worst: `${labelFn(low)} (CPC ${low.cpc}€, CTR ${low.ctr}%)`,\n  };\n}\n\nconst currCpc = parseFloat(totals.cpc || 0);\nconst prevCpc = parseFloat(prev.cpc_eur || currCpc);\nconst currCtr = parseFloat(totals.ctr || 0);\nconst prevCtr = parseFloat(prev.ctr_pct || currCtr);\nconst currClicks = parseInt(totals.clicks || 0, 10);\nconst currSpend = parseFloat(totals.spend || 0);\n\nconst deltaCpc = +(currCpc - prevCpc).toFixed(2);\nconst deltaCtr = +(currCtr - prevCtr).toFixed(2);\nconst savings = +((prevCpc - currCpc) * currClicks).toFixed(2);\nconst extraClicks = (currCpc > 0 && prevCpc > 0)\n  ? Math.round((currSpend / currCpc) - (currSpend / prevCpc))\n  : 0;\n\nconst plat = bestWorst(b.by_platform, r => `${r.publisher_platform} / ${r.platform_position}`);\nconst age = bestWorst(b.by_age_gender, r => `${r.age} (${r.gender})`);\nconst reg = bestWorst(b.by_region, r => r.region);\n\nconst savingsLine = savings >= 0\n  ? `Risparmio stimato (a parità di click): +${savings.toFixed(2)} €`\n  : `Maggior costo stimato (a parità di click): ${Math.abs(savings).toFixed(2)} €`;\n\nconst msg = [\n  '📊 Report Meta Ads — Modulo 14 (DATI SIMULATI)',\n  `Periodo: ${data.meta?.date_start} → ${data.meta?.date_stop}`,\n  `Confronto con: ${prev.period_label || 'N/A'}`,\n  '',\n  `• Impression: ${totals.impressions} | Click: ${currClicks} | Spesa: ${currSpend.toFixed(2)} €`,\n  `• CTR: ${currCtr.toFixed(2)}% (${deltaCtr >= 0 ? '+' : ''}${deltaCtr.toFixed(2)} pp) | CPC: ${currCpc.toFixed(2)} € (${deltaCpc >= 0 ? '+' : ''}${deltaCpc.toFixed(2)} €)`,\n  `• ${savingsLine}`,\n  `• Click extra stimati (stesso budget): ${extraClicks >= 0 ? '+' : ''}${extraClicks}`,\n  '',\n  `🏆 Top posizionamento: ${plat.best}`,\n  `🐢 Peggiore: ${plat.worst}`,\n  `🏆 Top fascia età: ${age.best}`,\n  `🏆 Top regione: ${reg.best}`,\n].join('\\n');\n\nreturn [{\n  json: {\n    simulated: true,\n    totals,\n    previous_period: prev,\n    delta_cpc: deltaCpc,\n    delta_ctr: deltaCtr,\n    savings_same_clicks_eur: savings,\n    extra_clicks_same_budget: extraClicks,\n    telegram_message: msg,\n  }\n}];"
      }
    },
    {
      "id": "telegram-send-1",
      "name": "Send Telegram Report",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        880,
        300
      ],
      "parameters": {
        "text": "={{ $json.telegram_message }}",
        "chatId": "TUO_TELEGRAM_CHAT_ID",
        "additionalFields": {
          "appendAttribution": false
        }
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account 2"
        }
      },
      "webhookId": "31d0b654-5d9e-470f-b855-a4a4f3b935a0"
    },
    {
      "id": "sticky-note-1",
      "name": "Sticky Note",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        380,
        480
      ],
      "parameters": {
        "content": "## Nota ambiente\nn8n gira in Docker (\n8n_locale), quindi lo storico su CSV locale viene gestito da history_report_telegram.py sul PC host.\nQui trovi lo stesso calcolo di confronto vs periodo precedente collegato direttamente al bot **Telegram account 2** (MarketRep_bot).",
        "width": 480,
        "height": 150
      }
    }
  ],
  "connections": {
    "Manual Trigger": {
      "main": [
        [
          {
            "node": "Load Meta Insights Demo",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Load Meta Insights Demo": {
      "main": [
        [
          {
            "node": "Compare vs History & Build Alert",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Compare vs History & Build Alert": {
      "main": [
        [
          {
            "node": "Send Telegram Report",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "settings": {
    "executionOrder": "v1"
  }
}
```

---
