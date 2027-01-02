# Modulo 09 — Report Costi/Ricavi, ROI & Notifiche — Workflow n8n (Guida & JSON Importabile)

> **Come importare in n8n in 30 secondi:**
> 1. Completa i prerequisiti API nella **[Guida Setup da Zero](../GUIDA_SETUP_DA_ZERO.md)** (e nella pagina interattiva **[Setup & Link Console](../setup-e-link/index.html)**).
> 2. Clicca **`📋 Copia`** sul blocco JSON qui sotto (tutti gli ID personali e le credenziali sono già stati sanitizzati con placeholder `TUO_...`).
> 3. Apri un workflow vuoto su **n8n** (`http://localhost:5678`), premi **`Ctrl + V`** sulla tela, collega le tue credenziali e sostituisci eventuali placeholder `TUO_...`.

- **[🔍 Cerca su Google guida aggiornata n8n per questo workflow](https://www.google.com/search?q=come%20creare%20workflow%20n8n%20webhook%20Google%20Sheets%20Telegram%20report%202027)**
- **[📄 Torna al DOC.md del modulo](./DOC.md)**

---

## 1. `Report-Costi-Ricavi`

**Cosa fa:** Riceve via Webhook POST il report consolidato dal Modulo 09, salva lo storico su Google Sheets e invia il riepilogo su Telegram.

**Nodi inclusi (4):** `Webhook` (webhook) → `Code in JavaScript` (code) → `Send a photo message` (telegram) → `Append row in sheet` (googleSheets)

```json
{
  "name": "Report-Costi-Ricavi",
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "report-costi-ricavi",
        "options": {
          "allowedOrigins": "*"
        }
      },
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.2,
      "position": [
        0,
        0
      ],
      "id": "1c1109bc-a7df-490d-b3cf-25383faae932",
      "name": "Webhook",
      "webhookId": "cacb769b-3603-40f6-8e9b-2c2cb1976414"
    },
    {
      "parameters": {
        "jsCode": "const payload = $input.first().json.body || $input.first().json;\n\nconst rev = payload.revenues || {};\nconst cost = payload.costs || {};\nconst kpi = payload.kpi || {};\n\nconst eur = (v) =>\n  new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(Number(v) || 0);\n\nconst margin = Number(kpi.margin_net) || 0;\nconst sign = margin >= 0 ? '🟢' : '🔴';\n\n// Didascalia sintetica sotto il grafico (limite Telegram: 1024 caratteri)\nconst caption = [\n  `📊 *Report ${payload.period || 'N/D'}*`,\n  `💰 Ricavi netti: ${eur(rev.net)}`,\n  `📉 Costi netti: ${eur(cost.total_net)} (Ads ${eur(cost.ads_net)} · Ops ${eur(cost.ops_net)})`,\n  `${sign} Margine: *${eur(margin)}* | ROI: ${kpi.roi_pct ?? '—'}% | ROAS: ${kpi.roas ?? '—'}x`,\n  `🧾 Saldo IVA: ${eur(kpi.vat_balance)} | CPL: ${kpi.cpl_net !== null ? eur(kpi.cpl_net) : '—'}`\n].join('\\n');\n\n// Configurazione grafico a barre (stile scuro coerente con il laboratorio)\nconst chartConfig = {\n  type: 'bar',\n  data: {\n    labels: ['Ricavi netti', 'Spesa Ads', 'Costi Ops', 'Costi totali', 'Margine'],\n    datasets: [{\n      label: 'Importi (€ netti)',\n      data: [\n        Number(rev.net) || 0,\n        Number(cost.ads_net) || 0,\n        Number(cost.ops_net) || 0,\n        Number(cost.total_net) || 0,\n        margin\n      ],\n      backgroundColor: [\n        '#34d399',\n        '#fbbf24',\n        '#a78bfa',\n        '#f87171',\n        margin >= 0 ? '#38bdf8' : '#ef4444'\n      ],\n      borderRadius: 6\n    }]\n  },\n  options: {\n    plugins: {\n      legend: { display: false },\n      title: {\n        display: true,\n        text: `Report Costi / Ricavi — ${payload.period || ''}`,\n        color: '#f8fafc',\n        font: { size: 18 }\n      },\n      datalabels: {\n        display: true,\n        anchor: 'end',\n        align: 'top',\n        color: '#f8fafc',\n        font: { weight: 'bold', size: 13 },\n        formatter: (v) => `${Number(v).toFixed(0)} €`\n      }\n    },\n    scales: {\n      x: { ticks: { color: '#cbd5e1' }, grid: { display: false } },\n      y: { ticks: { color: '#cbd5e1' }, grid: { color: '#334155' } }\n    }\n  }\n};\n\nconst chartUrl =\n  'https://quickchart.io/chart?width=720&height=420&backgroundColor=%230f172a&c=' +\n  encodeURIComponent(JSON.stringify(chartConfig));\n\nreturn [{ json: { caption, chartUrl } }];"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        224,
        0
      ],
      "id": "a13c8fdd-c239-477d-9dc3-2da3e75aa4bd",
      "name": "Code in JavaScript"
    },
    {
      "parameters": {
        "operation": "sendPhoto",
        "chatId": "TUO_TELEGRAM_CHAT_ID",
        "file": "={{ $json.chartUrl }}",
        "additionalFields": {
          "parse_mode": "Markdown"
        }
      },
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        448,
        0
      ],
      "id": "76fc12ed-279d-4860-bd73-791652250634",
      "name": "Send a photo message",
      "webhookId": "b1ed2c08-83a0-439b-ab49-ff58c35ef9fc",
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account 2"
        }
      }
    },
    {
      "parameters": {
        "operation": "append",
        "documentId": {
          "__rl": true,
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "Marketing Lab - Storico Mod 09",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1ydz8P0Jn3t6qNlXvhvcLw1ycUNKJm1Qv23MIS4fs1Ps/edit?usp=drivesdk"
        },
        "sheetName": {
          "__rl": true,
          "value": "gid=0",
          "mode": "list",
          "cachedResultName": "Storico",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1ydz8P0Jn3t6qNlXvhvcLw1ycUNKJm1Qv23MIS4fs1Ps/edit#gid=0"
        },
        "columns": {
          "mappingMode": "defineBelow",
          "value": {
            "data_report": "={{ $now }}",
            "ricavi_netti": "={{ $('Webhook').item.json.body.revenues.net }}",
            "costi_netti": "={{ $('Webhook').item.json.body.costs.total_net }}",
            "margine": "={{ $('Webhook').item.json.body.kpi.margin_net }}",
            "roi": "={{ $('Webhook').item.json.body.kpi.roi_pct }}",
            "roas": "={{ $('Webhook').item.json.body.kpi.roas }}",
            "saldo_iva": "={{ $('Webhook').item.json.body.kpi.vat_balance }}",
            "note": "={{ $('Webhook').item.json.body.period }}"
          },
          "matchingColumns": [],
          "schema": [
            {
              "id": "data_report",
              "displayName": "data_report",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            },
            {
              "id": "ricavi_netti",
              "displayName": "ricavi_netti",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            },
            {
              "id": "costi_netti",
              "displayName": "costi_netti",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            },
            {
              "id": "margine",
              "displayName": "margine",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            },
            {
              "id": "roi",
              "displayName": "roi",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            },
            {
              "id": "roas",
              "displayName": "roas",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            },
            {
              "id": "saldo_iva",
              "displayName": "saldo_iva",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            },
            {
              "id": "note",
              "displayName": "note",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            }
          ],
          "attemptToConvertTypes": false,
          "convertFieldsToString": false
        },
        "options": {}
      },
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        464,
        144
      ],
      "id": "dde66033-a176-4948-ba76-29f6e54721a7",
      "name": "Append row in sheet",
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    }
  ],
  "connections": {
    "Webhook": {
      "main": [
        [
          {
            "node": "Code in JavaScript",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Code in JavaScript": {
      "main": [
        [
          {
            "node": "Send a photo message",
            "type": "main",
            "index": 0
          },
          {
            "node": "Append row in sheet",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "settings": {
    "executionOrder": "v1",
    "binaryMode": "separate"
  }
}
```

---
