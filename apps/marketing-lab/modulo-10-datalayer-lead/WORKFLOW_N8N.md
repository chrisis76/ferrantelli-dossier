# Modulo 10 — DataLayer Lead & Integrazione n8n — Workflow n8n (Guida & JSON Importabile)

> **Come importare in n8n in 30 secondi:**
> 1. Completa i prerequisiti API nella **[Guida Setup da Zero](../GUIDA_SETUP_DA_ZERO.md)** (e nella pagina interattiva **[Setup & Link Console](../setup-e-link/index.html)**).
> 2. Clicca **`📋 Copia`** sul blocco JSON qui sotto (tutti gli ID personali e le credenziali sono già stati sanitizzati con placeholder `TUO_...`).
> 3. Apri un workflow vuoto su **n8n** (`http://localhost:5678`), premi **`Ctrl + V`** sulla tela, collega le tue credenziali e sostituisci eventuali placeholder `TUO_...`.

- **[🔍 Cerca su Google guida aggiornata n8n per questo workflow](https://www.google.com/search?q=come%20creare%20workflow%20n8n%20ricezione%20lead%20webhook%20CRM%20Google%20Sheets%202027)**
- **[📄 Torna al DOC.md del modulo](./DOC.md)**

---

## 1. `modulo10`

**Cosa fa:** Riceve i lead generati dal form/dataLayer, li normalizza e li smista verso CRM/Google Sheets e notifiche.

**Nodi inclusi (14):** `Webhook` (webhook) → `Append row in sheet` (googleSheets) → `Send an Email` (emailSend) → `HTTP Request` (httpRequest) → `Send a text message` (telegram) → `Message a model` (googleGemini) → `Code in JavaScript` (code) → `If` (if) → `Normalizza Lead` (code) → `Crypto` (crypto) → `Prepara Meta CAPI` (code) → `Prepara Google Ads` (code) → `If: Ha fbclid?` (if) → `If: Ha gclid?` (if)

```json
{
  "name": "modulo10",
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "lead-demo",
        "options": {
          "allowedOrigins": "http://127.0.0.1:5500"
        }
      },
      "id": "e768eff6-0069-499d-bbdf-47eb28928105",
      "name": "Webhook",
      "webhookId": "16a91d05-854a-49b1-b238-14b9613ff7ec",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.2,
      "position": [
        0,
        0
      ]
    },
    {
      "parameters": {
        "operation": "append",
        "documentId": {
          "__rl": true,
          "value": "https://docs.google.com/spreadsheets/d/1tHbouX8CDLsvzP_BoVhPTBH-G9cgU0HzimHgS41F6WA/edit?gid=0#gid=0",
          "mode": "url"
        },
        "sheetName": {
          "__rl": true,
          "value": "gid=0",
          "mode": "list",
          "cachedResultName": "Foglio1",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1tHbouX8CDLsvzP_BoVhPTBH-G9cgU0HzimHgS41F6WA/edit#gid=0"
        },
        "columns": {
          "mappingMode": "defineBelow",
          "value": {
            "timestamp": "={{ $json.body.timestamp }}",
            "nome": "={{ $json.body.contact.full_name }}",
            "email": "={{ $json.body.contact.email }}",
            "interesse": "={{ $json.body.interest }}",
            "sorgente": "={{ $json.body.attribution.utm_source }}",
            "stato": "={{ $json.body.crm_status }}"
          },
          "matchingColumns": [],
          "schema": [
            {
              "id": "timestamp",
              "displayName": "timestamp",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "nome",
              "displayName": "nome",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "email",
              "displayName": "email",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "interesse",
              "displayName": "interesse",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "sorgente",
              "displayName": "sorgente",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "stato",
              "displayName": "stato",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            }
          ],
          "attemptToConvertTypes": false,
          "convertFieldsToString": false
        },
        "options": {}
      },
      "id": "2046cd2c-e4bf-4fe6-a6a8-6dd25d63d025",
      "name": "Append row in sheet",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        352,
        0
      ],
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "parameters": {
        "fromEmail": "chrisis.more@gmail.com",
        "toEmail": "={{ $('Webhook').item.json.body.contact.email }}",
        "subject": "=Richiesta ricevuta: {{ $('Webhook').item.json.body.interest }}",
        "emailFormat": "text",
        "text": "=Plaintext\nCiao {{ $('Webhook').item.json.body.contact.full_name }}\n\nabbiamo registrato la tua richiesta per l'area \"{{ $('Webhook').item.json.body.interest }}\" \nTi risponderemo al più presto.",
        "options": {}
      },
      "id": "b2983df8-1e8e-4538-a899-813eac0cb5aa",
      "name": "Send an Email",
      "webhookId": "74a4a753-9032-448c-b469-46f396fd69ce",
      "type": "n8n-nodes-base.emailSend",
      "typeVersion": 2.1,
      "position": [
        576,
        0
      ],
      "credentials": {
        "smtp": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "SMTP account"
        }
      }
    },
    {
      "parameters": {
        "method": "POST",
        "url": "http://host.docker.internal:8080/api/v1/Lead",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [
            {
              "name": "X-Api-Key",
              "value": "7989a3d7851177e1035ddb587b89f84d"
            }
          ]
        },
        "sendBody": true,
        "specifyBody": "=json",
        "bodyParameters": {
          "parameters": [
            {}
          ]
        },
        "jsonBody": "={\n  \"lastName\": \"{{ $('Webhook').item.json.body.contact.full_name }}\",\n  \"emailAddress\": \"{{ $('Webhook').item.json.body.contact.email }}\",\n  \"description\": \"Interesse: {{ $('Webhook').item.json.body.interest }} | Sorgente: {{ $('Webhook').item.json.body.attribution?.utm_source || 'diretto' }}\",\n  \"status\": \"New\",\n  \"source\": \"Web Site\"\n}",
        "options": {}
      },
      "id": "86ac7188-cced-4d88-91ef-35a0bfca098f",
      "name": "HTTP Request",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.5,
      "position": [
        816,
        0
      ],
      "onError": "continueRegularOutput"
    },
    {
      "parameters": {
        "chatId": "TUO_TELEGRAM_CHAT_ID",
        "text": "=🔔 Nuovo Lead registrato!\nNome: {{ $('Webhook').item.json.body.contact.full_name }}\nEmail: {{ $('Webhook').item.json.body.contact.email }}\nInteresse: {{ $('Webhook').item.json.body.interest }}\nSorgente: {{ $('Webhook').item.json.body.attribution?.utm_source || 'diretto' }}",
        "additionalFields": {}
      },
      "id": "15ae77b6-5696-4abd-94f1-a4f7854e97e6",
      "name": "Send a text message",
      "webhookId": "d1e859f3-fcb9-4904-91fd-baed03c44535",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        720,
        192
      ],
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      }
    },
    {
      "parameters": {
        "modelId": {
          "__rl": true,
          "value": "models/gemini-3-flash-preview",
          "mode": "list",
          "cachedResultName": "Gemini 3 Flash Preview"
        },
        "messages": {
          "values": [
            {
              "content": "=Analizza questo lead in ingresso e rispondi ESCLUSIVAMENTE con un JSON valido (nessun testo extra, nessun markdown, nessun ```json).\n\nDati del lead:\n- Nome: {{ $('Webhook').item.json.body.contact.full_name }}\n- Email: {{ $('Webhook').item.json.body.contact.email }}\n- Interesse: {{ $('Webhook').item.json.body.interest }}\n- Sorgente: {{ $('Webhook').item.json.body.attribution?.utm_source || 'diretto' }}\n\nAssegna uno score da 1 a 10 sommando questi criteri:\n- Email aziendale (non gmail/hotmail/yahoo/libero): +3 punti\n- Email generica ma realistica: +1 punto\n- Email fittizia o di test (es. test@, example.com): 0 punti\n- Interesse specifico o con urgenza/progetto chiaro: +6 punti\n- Interesse generico (es. solo \"info\"): +2 punti\n- Sorgente utm_source valorizzata (non \"diretto\"): +2 punti\n- Nome e cognome completi e realistici: +1 punto\n\nFormato di risposta richiesto:\n{\"score\": 7, \"summary\": \"Breve riassunto in 1 riga\"}"
            }
          ]
        },
        "builtInTools": {},
        "options": {}
      },
      "id": "8219025c-299f-4934-ace9-6f475c6fd338",
      "name": "Message a model",
      "type": "@n8n/n8n-nodes-langchain.googleGemini",
      "typeVersion": 1.2,
      "executeOnce": false,
      "alwaysOutputData": false,
      "retryOnFail": false,
      "position": [
        16,
        192
      ],
      "credentials": {
        "googlePalmApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Gemini(PaLM) Api account 2"
        }
      }
    },
    {
      "parameters": {
        "jsCode": "const raw = $input.item.json.content?.parts?.[0]?.text\n  ?? $input.item.json.text\n  ?? $input.item.json.response\n  ?? '{}';\n\nconst cleaned = raw.replace(/```json|```/g, '').trim();\nconst parsed = JSON.parse(cleaned);\n\nreturn {\n  json: {\n    score: Number(parsed.score) || 0,\n    summary: parsed.summary || 'Nessun riassunto disponibile'\n  }\n};"
      },
      "id": "26b42875-8e59-40dd-8d33-db4925e5eeae",
      "name": "Code in JavaScript",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        304,
        192
      ]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 4
          },
          "conditions": [
            {
              "id": "beb23354-cb9e-4f60-a98a-c01e1c1efd54",
              "leftValue": "={{ $json.score }}",
              "rightValue": 7,
              "operator": {
                "type": "number",
                "operation": "gte"
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "8658bbd7-b5c2-48b3-9bf4-9b592f14acea",
      "name": "If",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.4,
      "position": [
        464,
        192
      ]
    },
    {
      "parameters": {
        "jsCode": "// Legge il body (gestisce sia oggetto JSON già parsato che stringa grezza)\nconst raw = $input.first().json.body;\nconst data = typeof raw === 'string' ? JSON.parse(raw) : (raw || {});\nconst contact = data.contact || {};\nconst attr = data.attribution || {};\n\n// Divide \"Nome Cognome\" in due campi pronti per EspoCRM\nconst fullName = (contact.full_name || '').trim();\nconst nameParts = fullName.split(/\\s+/).filter(Boolean);\nconst firstName = nameParts[0] || '';\nconst lastName = nameParts.slice(1).join(' ') || '-';\n\nreturn [\n  {\n    json: {\n      event_id: data.event_id || `lead_${Math.floor(Date.now() / 1000)}`,\n      timestamp: data.timestamp || new Date().toISOString(),\n      full_name: fullName,\n      first_name: firstName,\n      last_name: lastName,\n      email: (contact.email || '').trim().toLowerCase(),\n      interest: data.interest || '',\n      crm_status: data.crm_status || 'nuovo_lead',\n      // Attribuzione normalizzata (mai undefined)\n      utm_source: attr.utm_source || 'diretto',\n      utm_medium: attr.utm_medium || '',\n      utm_campaign: attr.utm_campaign || '',\n      utm_term: attr.utm_term || '',\n      utm_content: attr.utm_content || '',\n      gclid: attr.gclid || '',\n      fbclid: attr.fbclid || '',\n      landing_page: attr.landing_page || ''\n    }\n  }\n];"
      },
      "id": "315cdad6-c2d8-441e-a87c-35c61f74bb9f",
      "name": "Normalizza Lead",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        176,
        0
      ]
    },
    {
      "parameters": {
        "value": "={{ $('Normalizza Lead').item.json.email }}",
        "dataPropertyName": "email_hash"
      },
      "type": "n8n-nodes-base.crypto",
      "typeVersion": 2,
      "position": [
        608,
        304
      ],
      "id": "e1c8c2c6-e2dd-44b7-a560-0fd435749b2d",
      "name": "Crypto"
    },
    {
      "parameters": {
        "jsCode": "const lead = $('Normalizza Lead').item.json;\nconst emailHash = $input.first().json.email_hash;\nconst eventTimeUnix = Math.floor(Date.now() / 1000);\n\nconst userData = {\n  em: [emailHash]\n};\n\n// Aggiunge fbc solo se il lead arriva da un clic Meta (fbclid presente)\nif (lead.fbclid) {\n  userData.fbc = `fb.1.${eventTimeUnix}.${lead.fbclid}`;\n}\n\nreturn [\n  {\n    json: {\n      capi_payload: {\n        data: [\n          {\n            event_name: \"Lead\",\n            event_time: eventTimeUnix,\n            event_id: lead.event_id || `lead_${eventTimeUnix}`,\n            action_source: \"website\",\n            user_data: userData,\n            custom_data: {\n              interest: lead.interest || \"\",\n              utm_campaign: lead.utm_campaign || \"none\",\n              score: $json.score ?? null\n            }\n          }\n        ]\n      }\n    }\n  }\n];"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1104,
        176
      ],
      "id": "3cbd6218-6172-4cee-a642-bea85e2717b6",
      "name": "Prepara Meta CAPI"
    },
    {
      "parameters": {
        "jsCode": "const lead = $('Normalizza Lead').item.json;\nconst emailHash = $input.first().json.email_hash;\n\n// Formatta la data/ora nello standard richiesto da Google Ads API (yyyy-MM-dd HH:mm:ss+00:00)\nconst now = new Date();\nconst pad = (n) => String(n).padStart(2, '0');\nconst conversionDateTime = `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())} ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}+00:00`;\n\nreturn [\n  {\n    json: {\n      google_ads_payload: {\n        conversions: [\n          {\n            gclid: lead.gclid || null,\n            conversionAction: \"customers/<TUO_CUSTOMER_ID>/conversionActions/<TUO_CONVERSION_ID>\",\n            conversionDateTime,\n            conversionValue: Number($json.score || 0),\n            currencyCode: \"EUR\",\n            userIdentifiers: [\n              {\n                hashedEmail: emailHash\n              }\n            ]\n          }\n        ],\n        partialFailure: true\n      }\n    }\n  }\n];"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1072,
        384
      ],
      "id": "143df1ea-53a1-4a8f-991d-c4ea17806ccc",
      "name": "Prepara Google Ads"
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 4
          },
          "conditions": [
            {
              "id": "1532d6e4-9263-4fe7-8e79-a76c042bf96b",
              "leftValue": "={{ ($('Normalizza Lead').item.json.fbclid || '').trim() }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "exists",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.4,
      "position": [
        832,
        304
      ],
      "id": "7d982df7-0433-47ad-b56d-6b5aa745a148",
      "name": "If: Ha fbclid?"
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 4
          },
          "conditions": [
            {
              "id": "c099b857-09b4-4284-b6d0-add8afe71c3b",
              "leftValue": "={{ ($('Normalizza Lead').item.json.gclid || '').trim() }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "exists",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.4,
      "position": [
        848,
        448
      ],
      "id": "683a2b2f-bfd4-45aa-9fe4-b55ec169e74c",
      "name": "If: Ha gclid?"
    }
  ],
  "connections": {
    "Webhook": {
      "main": [
        [
          {
            "node": "Normalizza Lead",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Append row in sheet": {
      "main": [
        [
          {
            "node": "Send an Email",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send an Email": {
      "main": [
        [
          {
            "node": "HTTP Request",
            "type": "main",
            "index": 0
          },
          {
            "node": "Message a model",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Message a model": {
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
            "node": "If",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "If": {
      "main": [
        [
          {
            "node": "Send a text message",
            "type": "main",
            "index": 0
          },
          {
            "node": "Crypto",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Normalizza Lead": {
      "main": [
        [
          {
            "node": "Append row in sheet",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Crypto": {
      "main": [
        [
          {
            "node": "If: Ha fbclid?",
            "type": "main",
            "index": 0
          },
          {
            "node": "If: Ha gclid?",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "If: Ha fbclid?": {
      "main": [
        [
          {
            "node": "Prepara Meta CAPI",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "If: Ha gclid?": {
      "main": [
        [
          {
            "node": "Prepara Google Ads",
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
