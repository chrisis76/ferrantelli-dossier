# Modulo 18 — Meta Editorial Automation Pipeline (5 Workflow) — Workflow n8n (Guida & JSON Importabile)

> **Come importare in n8n in 30 secondi:**
> 1. Completa i prerequisiti API nella **[Guida Setup da Zero](../GUIDA_SETUP_DA_ZERO.md)** (e nella pagina interattiva **[Setup & Link Console](../setup-e-link/index.html)**).
> 2. Clicca **`📋 Copia`** sul blocco JSON qui sotto (tutti gli ID personali e le credenziali sono già stati sanitizzati con placeholder `TUO_...`).
> 3. Apri un workflow vuoto su **n8n** (`http://localhost:5678`), premi **`Ctrl + V`** sulla tela, collega le tue credenziali e sostituisci eventuali placeholder `TUO_...`.

- **[🔍 Cerca su Google guida aggiornata n8n per questo workflow](https://www.google.com/search?q=come%20creare%20workflow%20n8n%20Telegram%20bot%20Gemini%20AI%20Google%20Sheets%20pubblicazione%20Instagram%20Facebook%202027)**
- **[📄 Torna al DOC.md del modulo](./DOC.md)**

---

## 1. `Modulo18_Meta_Intake_AI_Telegram`

**Cosa fa:** WF #0 Intake AI multi-formato da Telegram (foto, video <= 20 MB, URL, testo): carica media su GitHub, genera 3 bozze Gemini AI, gestisce modifica testo/tag in chat e Smart Schedule FB/IG.

**Nodi inclusi (39):** `Telegram Trigger` (telegramTrigger) → `If` (if) → `Switch` (switch) → `Update row in sheet` (googleSheets) → `Answer Query a callback` (telegram) → `Send a text message1` (telegram) → `Lookup row in sheet` (googleSheets) → `Get 0_Config` (googleSheets) → `Parse Config` (code) → `Classify Telegram Input` (code) → `Route Input Type` (switch) → `Telegram Video Too Large` (telegram) → `Get a file` (telegram) → `GitHub Upload Media` (github) → `Attach GitHub Raw URL` (code) → `Message a model` (googleGemini) → `Parse Gemini JSON` (code) → `Append row in sheet` (googleSheets) → `Send a text message` (telegram) → `Get Editing Post` (googleSheets) → `Is Editing Mode` (if) → `Apply Manual Edit` (code) → `Save Manual Edit` (googleSheets) → `Route Callback Action` (switch) → `Set Status EDITING` (googleSheets) → `Answer Edit Callback` (telegram) → `Send Edit Instructions` (telegram) → `Answer Approve Callback` (telegram) → `Get Audience Audit` (googleSheets) → `Build Smart Schedule Options` (code) → `Send Schedule Prompt` (telegram) → `Get Audit For Schedule` (googleSheets) → `Build Schedule Updates` (code) → `Update Scheduled Row` (googleSheets) → `Has Companion IG Row` (if) → `Append Companion IG Row` (googleSheets) → `Answer Schedule Callback` (telegram) → `Send Schedule Confirm` (telegram) → `Update Reject Row` (googleSheets)

```json
{
  "name": "Modulo18_Meta_Intake_AI_Telegram",
  "nodes": [
    {
      "id": "c8ac92f2-d582-415d-bf87-88012ed5177d",
      "name": "Telegram Trigger",
      "webhookId": "b5a1833c-b6f7-498b-ad92-7be5948f5df2",
      "type": "n8n-nodes-base.telegramTrigger",
      "typeVersion": 1.5,
      "position": [
        0,
        0
      ],
      "parameters": {
        "updates": [
          "message",
          "callback_query"
        ],
        "additionalFields": {}
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      }
    },
    {
      "id": "a6fd7cc9-e1bb-440a-8110-0ef35fe2fee3",
      "name": "If",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.4,
      "position": [
        160,
        0
      ],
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
              "id": "c21ac745-3005-436d-a3a4-115b19cd5a32",
              "leftValue": "={{ $('Telegram Trigger').item.json.message?.chat?.id || $('Telegram Trigger').item.json.callback_query?.message?.chat?.id }}",
              "rightValue": "TUO_TELEGRAM_CHAT_ID",
              "operator": {
                "type": "number",
                "operation": "equals"
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      }
    },
    {
      "id": "01263501-ad91-4503-aac1-1b434ad77608",
      "name": "Switch",
      "type": "n8n-nodes-base.switch",
      "typeVersion": 3.5,
      "position": [
        384,
        -96
      ],
      "parameters": {
        "rules": {
          "values": [
            {
              "conditions": {
                "options": {
                  "caseSensitive": true,
                  "leftValue": "",
                  "typeValidation": "strict",
                  "version": 4
                },
                "conditions": [
                  {
                    "leftValue": "={{ Boolean($json.message) }}",
                    "rightValue": "",
                    "operator": {
                      "type": "boolean",
                      "operation": "true",
                      "singleValue": true
                    },
                    "id": "124dc1ed-ec52-4466-aaa0-e8bcd25a1dd1"
                  }
                ],
                "combinator": "and"
              },
              "renameOutput": true,
              "outputKey": "Messaggio"
            },
            {
              "conditions": {
                "options": {
                  "caseSensitive": true,
                  "leftValue": "",
                  "typeValidation": "strict",
                  "version": 4
                },
                "conditions": [
                  {
                    "id": "5e5bb3b3-3b58-46d1-a30e-b628bece105a",
                    "leftValue": "={{ Boolean($json.callback_query) }}",
                    "rightValue": "",
                    "operator": {
                      "type": "boolean",
                      "operation": "true",
                      "singleValue": true
                    }
                  }
                ],
                "combinator": "and"
              },
              "renameOutput": true,
              "outputKey": "Pulsante"
            }
          ]
        },
        "options": {}
      }
    },
    {
      "id": "c52002b4-7999-4e43-859e-6d58dd60fc28",
      "name": "Update row in sheet",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        784,
        48
      ],
      "parameters": {
        "operation": "update",
        "documentId": {
          "__rl": true,
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk"
        },
        "sheetName": {
          "__rl": true,
          "value": 1,
          "mode": "list",
          "cachedResultName": "1_Calendario",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1"
        },
        "columns": {
          "mappingMode": "defineBelow",
          "value": {
            "post_id": "={{ $('Telegram Trigger').item.json.callback_query.data.split('|')[1] }}",
            "caption_final": "={{ (() => { const action = $('Telegram Trigger').item.json.callback_query.data.split('|')[0]; const row = $('Lookup row in sheet').item.json; if (action === 'APPROVE_1') return row.caption_opt_1 || ''; if (action === 'APPROVE_2') return row.caption_opt_2 || ''; if (action === 'APPROVE_3') return row.caption_opt_3 || ''; return ''; })() }}",
            "status": "={{ $('Telegram Trigger').item.json.callback_query.data.startsWith('APPROVE') ? 'APPROVED' : 'REJECTED' }}"
          },
          "matchingColumns": [
            "post_id"
          ],
          "schema": [
            {
              "id": "post_id",
              "displayName": "post_id",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true,
              "removed": false
            },
            {
              "id": "created_at",
              "displayName": "created_at",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "status",
              "displayName": "status",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "channel",
              "displayName": "channel",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "format",
              "displayName": "format",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "publish_at",
              "displayName": "publish_at",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "media_urls",
              "displayName": "media_urls",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "duration_sec",
              "displayName": "duration_sec",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "caption_opt_1",
              "displayName": "caption_opt_1",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "caption_opt_2",
              "displayName": "caption_opt_2",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "caption_opt_3",
              "displayName": "caption_opt_3",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "caption_final",
              "displayName": "caption_final",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "pillar",
              "displayName": "pillar",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "hook_type",
              "displayName": "hook_type",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "cta",
              "displayName": "cta",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "tags",
              "displayName": "tags",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "campaign",
              "displayName": "campaign",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "ig_creation_id",
              "displayName": "ig_creation_id",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "ig_media_id",
              "displayName": "ig_media_id",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "ig_permalink",
              "displayName": "ig_permalink",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "fb_post_id",
              "displayName": "fb_post_id",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "fb_video_id",
              "displayName": "fb_video_id",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "fb_permalink",
              "displayName": "fb_permalink",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "error_message",
              "displayName": "error_message",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "notes",
              "displayName": "notes",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "string",
              "canBeUsedToMatch": true
            },
            {
              "id": "row_number",
              "displayName": "row_number",
              "required": false,
              "defaultMatch": false,
              "display": true,
              "type": "number",
              "canBeUsedToMatch": true,
              "readOnly": true,
              "removed": true
            }
          ],
          "attemptToConvertTypes": false,
          "convertFieldsToString": false
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "e67b8c9e-a436-4733-a1bc-0b24b23ad516",
      "name": "Answer Query a callback",
      "webhookId": "3ed59316-fe51-43c1-b15a-5898a62a9c93",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1008,
        48
      ],
      "parameters": {
        "resource": "callback",
        "queryId": "={{ $('Telegram Trigger').item.json.callback_query.id }}",
        "additionalFields": {
          "text": "Fatto!"
        }
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      }
    },
    {
      "id": "27ef5005-9cd4-409e-940b-aedd0bef6faf",
      "name": "Send a text message1",
      "webhookId": "8eead71c-35fd-4be0-a70d-81c8be89d6c6",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1232,
        48
      ],
      "parameters": {
        "chatId": "={{ $('Telegram Trigger').item.json.callback_query.message.chat.id }}",
        "text": "=❌ {{ $('Telegram Trigger').item.json.callback_query.data.split('|')[1] }} scartato (status: REJECTED).",
        "additionalFields": {}
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      }
    },
    {
      "id": "104c1f29-f953-4e38-a8ea-2c82681b7ef4",
      "name": "Lookup row in sheet",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        560,
        48
      ],
      "parameters": {
        "operation": "read",
        "sheetName": {
          "mode": "list",
          "cachedResultName": "1_Calendario",
          "__rl": true,
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "value": 1
        },
        "filtersUI": {
          "values": [
            {
              "lookupColumn": "post_id",
              "lookupValue": "={{ $('Telegram Trigger').item.json.callback_query.data.split('|')[1] }}"
            }
          ]
        },
        "documentId": {
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "__rl": true,
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "15a07cf4-e1b8-4c05-8d44-9ad0b6be9584",
      "name": "Get 0_Config",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        600,
        -180
      ],
      "parameters": {
        "operation": "read",
        "options": {},
        "sheetName": {
          "mode": "name",
          "value": "0_Config",
          "__rl": true
        },
        "documentId": {
          "cachedResultName": "MarketingLab_Meta_DB",
          "mode": "list",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "__rl": true
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "ee789c55-0d9c-4eb6-a65d-766f11a01395",
      "name": "Parse Config",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        800,
        -180
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const rows = $input.all().map(i => i.json || {});\nconst cfg = {};\nfor (const r of rows) {\n  const k = String(r.key ?? r.chiave ?? r.Key ?? r.param ?? r.parameter ?? Object.values(r)[0] ?? '').trim();\n  const v = r.value ?? r.valore ?? r.Value ?? Object.values(r)[1] ?? '';\n  if (k) cfg[k] = String(v).trim();\n}\nreturn [{\n  json: {\n    github_owner: cfg.github_owner || 'TUO_GITHUB_USERNAME',\n    github_repo: cfg.github_repo || 'marketinglab-media',\n    github_branch: cfg.github_branch || 'main',\n    github_media_folder: cfg.github_media_folder || 'media',\n    brand_tone: cfg.brand_tone || 'professionale ma diretto e ironico quanto basta',\n    max_hashtags: cfg.max_hashtags || '8',\n    allowed_pillars: cfg.allowed_pillars || 'educazione,intrattenimento,dietro-le-quinte,promozione',\n    allowed_hooks: cfg.allowed_hooks || 'domanda,curiosita,ironia,dato-sorprendente,problema-soluzione',\n    allowed_ctas: cfg.allowed_ctas || 'commenta,salva,condividi,clicca-link,scrivici',\n  }\n}];"
      }
    },
    {
      "id": "9a5edb3f-46bb-436e-8a63-8dd00219838e",
      "name": "Classify Telegram Input",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1000,
        -180
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const msg = $('Telegram Trigger').first().json.message || {};\nconst postId = `POST_${msg.message_id}`;\nconst createdAt = $now.setZone('Europe/Rome').toISO();\n\nlet inputType = 'TEXT';\nlet format = 'TEXT';\nlet channel = 'FB';\nlet fileId = '';\nlet ext = '';\nlet durationSec = '';\nlet mediaUrls = '';\nlet externalLink = '';\nlet userText = '';\n\nconst MAX_TG_BYTES = 20 * 1024 * 1024;\n\nif (Array.isArray(msg.photo) && msg.photo.length > 0) {\n  const largest = msg.photo[msg.photo.length - 1];\n  inputType = 'PHOTO';\n  format = 'IMAGE';\n  channel = 'BOTH';\n  fileId = largest.file_id || '';\n  ext = 'jpg';\n  userText = msg.caption || '';\n} else if (msg.video) {\n  if ((msg.video.file_size || 0) > MAX_TG_BYTES) {\n    inputType = 'VIDEO_TOO_LARGE';\n    format = 'REEL';\n    channel = 'BOTH';\n    durationSec = msg.video.duration || '';\n    userText = msg.caption || '';\n  } else {\n    inputType = 'VIDEO';\n    format = 'REEL';\n    channel = 'BOTH';\n    fileId = msg.video.file_id || '';\n    ext = 'mp4';\n    durationSec = msg.video.duration || '';\n    userText = msg.caption || '';\n  }\n} else {\n  const rawText = msg.text || msg.caption || '';\n  const urlMatch = rawText.match(/https?:\\/\\/\\S+/i);\n  if (urlMatch) {\n    inputType = 'URL';\n    let foundUrl = urlMatch[0].replace(/[),.;]+$/, '');\n    let convertedUrl = foundUrl;\n    if (/^https?:\\/\\/github\\.com\\/[^/]+\\/[^/]+\\/blob\\//i.test(foundUrl)) {\n      convertedUrl = foundUrl\n        .replace(/^https?:\\/\\/github\\.com\\//i, 'https://raw.githubusercontent.com/')\n        .replace('/blob/', '/');\n    }\n    const cleanPath = convertedUrl.split('?')[0].split('#')[0].toLowerCase();\n    if (/\\.(jpg|jpeg|png|webp)$/.test(cleanPath)) {\n      format = 'IMAGE';\n      channel = 'BOTH';\n      mediaUrls = convertedUrl;\n      externalLink = '';\n    } else if (/\\.(mp4|mov)$/.test(cleanPath)) {\n      format = 'REEL';\n      channel = 'BOTH';\n      mediaUrls = convertedUrl;\n      externalLink = '';\n    } else {\n      format = 'LINK';\n      channel = 'FB';\n      mediaUrls = '';\n      externalLink = foundUrl;\n    }\n    userText = rawText;\n  } else {\n    inputType = 'TEXT';\n    format = 'TEXT';\n    channel = 'FB';\n    userText = rawText;\n  }\n}\n\nreturn [{\n  json: {\n    post_id: postId,\n    created_at: createdAt,\n    input_type: inputType,\n    format,\n    channel,\n    file_id: fileId,\n    ext,\n    duration_sec: durationSec,\n    media_urls: mediaUrls,\n    external_link: externalLink,\n    user_text: userText,\n  }\n}];"
      }
    },
    {
      "id": "612a974e-9f3d-4fdc-a91f-c88e29b8cc99",
      "name": "Route Input Type",
      "type": "n8n-nodes-base.switch",
      "typeVersion": 3.2,
      "position": [
        1220,
        -180
      ],
      "parameters": {
        "options": {},
        "rules": {
          "values": [
            {
              "outputKey": "VIDEO_TOO_LARGE",
              "renameOutput": true,
              "conditions": {
                "conditions": [
                  {
                    "id": "260de6ad-1b15-4026-8e66-644806f0211d",
                    "rightValue": "VIDEO_TOO_LARGE",
                    "leftValue": "={{ $json.input_type }}",
                    "operator": {
                      "operation": "equals",
                      "type": "string"
                    }
                  }
                ],
                "options": {
                  "typeValidation": "strict",
                  "caseSensitive": true,
                  "version": 2,
                  "leftValue": ""
                },
                "combinator": "and"
              }
            },
            {
              "outputKey": "MEDIA",
              "renameOutput": true,
              "conditions": {
                "conditions": [
                  {
                    "id": "4bda8954-a898-4212-b206-ba7e538526e6",
                    "rightValue": "PHOTO",
                    "leftValue": "={{ $json.input_type }}",
                    "operator": {
                      "operation": "equals",
                      "type": "string"
                    }
                  },
                  {
                    "id": "34943a60-02ef-4eb6-934b-7c9edb6ccadd",
                    "rightValue": "VIDEO",
                    "leftValue": "={{ $json.input_type }}",
                    "operator": {
                      "operation": "equals",
                      "type": "string"
                    }
                  }
                ],
                "options": {
                  "typeValidation": "strict",
                  "caseSensitive": true,
                  "version": 2,
                  "leftValue": ""
                },
                "combinator": "or"
              }
            },
            {
              "outputKey": "TEXT_OR_URL",
              "renameOutput": true,
              "conditions": {
                "conditions": [
                  {
                    "id": "89349ca8-2127-42d1-8ec8-0be7999b2a75",
                    "rightValue": "URL",
                    "leftValue": "={{ $json.input_type }}",
                    "operator": {
                      "operation": "equals",
                      "type": "string"
                    }
                  },
                  {
                    "id": "f85eea00-f326-45ef-b5cc-eaaf4b0f6247",
                    "rightValue": "TEXT",
                    "leftValue": "={{ $json.input_type }}",
                    "operator": {
                      "operation": "equals",
                      "type": "string"
                    }
                  }
                ],
                "options": {
                  "typeValidation": "strict",
                  "caseSensitive": true,
                  "version": 2,
                  "leftValue": ""
                },
                "combinator": "or"
              }
            }
          ]
        }
      }
    },
    {
      "id": "d29a54c9-2384-4eec-9db0-e9e782dd42c0",
      "name": "Telegram Video Too Large",
      "webhookId": "6d4171ec-c8af-4441-b5ac-0a97d9e643f4",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1480,
        -380
      ],
      "parameters": {
        "chatId": "={{ $('Telegram Trigger').first().json.message.chat.id }}",
        "text": "⚠️ Il video supera il limite di 20 MB delle API del bot Telegram.\nCaricalo manualmente nella repository GitHub TUO_GITHUB_USERNAME/marketinglab-media e poi incolla il link qui in chat!",
        "additionalFields": {
          "appendAttribution": false
        }
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      }
    },
    {
      "id": "f86c0bb6-48d8-45d8-aab7-5efb9d2e91fa",
      "name": "Get a file",
      "webhookId": "88158411-9cd3-440a-b108-5d2e9bd0c781",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1480,
        -180
      ],
      "parameters": {
        "download": true,
        "resource": "file",
        "fileId": "={{ $json.file_id }}"
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      }
    },
    {
      "id": "f9c7bd69-f2be-4a31-979b-f762e01d8171",
      "name": "GitHub Upload Media",
      "webhookId": "2bb46ebb-abd4-48ad-9e95-b3a41ecd0b98",
      "type": "n8n-nodes-base.github",
      "typeVersion": 1.1,
      "position": [
        1680,
        -180
      ],
      "parameters": {
        "resource": "file",
        "owner": {
          "mode": "name",
          "value": "={{ $('Parse Config').first().json.github_owner }}",
          "__rl": true
        },
        "binaryData": true,
        "filePath": "={{ $('Parse Config').first().json.github_media_folder }}/{{ $('Classify Telegram Input').first().json.post_id }}_{{ Date.now() }}.{{ $('Classify Telegram Input').first().json.ext }}",
        "operation": "create",
        "binaryPropertyName": "data",
        "repository": {
          "mode": "name",
          "value": "={{ $('Parse Config').first().json.github_repo }}",
          "__rl": true
        },
        "commitMessage": "=Upload media {{ $('Classify Telegram Input').first().json.post_id }}"
      },
      "credentials": {
        "githubApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "GitHub account (TUO_GITHUB_USERNAME)"
        }
      }
    },
    {
      "id": "810a6b2d-3b1b-45bc-b822-c671236745c6",
      "name": "Attach GitHub Raw URL",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1870,
        -180
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const cfg = $('Parse Config').first().json || {};\nconst base = $('Classify Telegram Input').first().json || {};\nconst ghResp = $input.first().json || {};\nconst savedPath = ghResp.content?.path || ghResp.path || '';\nconst rawUrl = savedPath\n  ? `https://raw.githubusercontent.com/${cfg.github_owner}/${cfg.github_repo}/${cfg.github_branch}/${savedPath}`\n  : '';\nreturn [{\n  json: {\n    ...base,\n    media_urls: rawUrl,\n  }\n}];"
      }
    },
    {
      "id": "73c04c83-440e-4b2b-b9bb-dbcd1e8459d3",
      "name": "Message a model",
      "type": "@n8n/n8n-nodes-langchain.googleGemini",
      "typeVersion": 1.2,
      "position": [
        2060,
        -180
      ],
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
              "content": "=Sei un social media manager esperto per Instagram e Facebook.\nData e ora corrente (Europe/Rome): {{ $now.setZone('Europe/Rome').toFormat('yyyy-MM-dd HH:mm') }}.\nTono del brand: {{ $('Parse Config').first().json.brand_tone }}\nMassimo hashtag: {{ $('Parse Config').first().json.max_hashtags }}\nPillar consentiti: {{ $('Parse Config').first().json.allowed_pillars }}\nHook consentiti: {{ $('Parse Config').first().json.allowed_hooks }}\nCTA consentite: {{ $('Parse Config').first().json.allowed_ctas }}\n\nFormato post rilevato: {{ $('Classify Telegram Input').first().json.format }}\nCanale previsto: {{ $('Classify Telegram Input').first().json.channel }}\nEventuale link esterno: {{ $('Classify Telegram Input').first().json.external_link || 'nessuno' }}\nTesto/didascalia ricevuti dall'utente: {{ $('Classify Telegram Input').first().json.user_text || '(vuoto: solo foto o video allegato — genera comunque 3 caption brevi, coinvolgenti e coerenti con il tono del brand, pronte da rifinire)' }}\n\nRispondi SOLO con JSON valido (senza markdown fence né testo extra) con queste chiavi esatte:\n- \"title\": titolo breve interno per identificare il post\n- \"caption_opt_1\": variante 1 (diretta e breve)\n- \"caption_opt_2\": variante 2 (ironica / narrativa)\n- \"caption_opt_3\": variante 3 (interattiva con domanda finale)\n- \"tags\": stringa di hashtag pertinenti separati da spazio (max {{ $('Parse Config').first().json.max_hashtags }})\n- \"pillar\": uno tra i pillar consentiti\n- \"hook_type\": uno tra gli hook consentiti\n- \"cta\": una tra le CTA consentite\n\nAdatta le 3 varianti al formato (se format = LINK invita al clic sul link)."
            }
          ]
        },
        "jsonOutput": true,
        "builtInTools": {},
        "options": {}
      },
      "credentials": {
        "googlePalmApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Gemini(PaLM) Api account 2"
        }
      }
    },
    {
      "id": "5e6f04bd-6c8c-4636-b6ec-53cf19f49805",
      "name": "Parse Gemini JSON",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2280,
        -180
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const base = $('Classify Telegram Input').first().json || {};\nlet mediaUrls = base.media_urls || '';\ntry {\n  const attached = $('Attach GitHub Raw URL').first().json;\n  if (attached && attached.media_urls) mediaUrls = attached.media_urls;\n} catch {}\n\nconst rawText = $('Message a model').first().json?.content?.parts?.[0]?.text || '{}';\nconst cleaned = String(rawText).replace(/```json\\s*/gi, '').replace(/```\\s*/g, '').trim();\nlet ai = {};\ntry {\n  ai = JSON.parse(cleaned);\n} catch {\n  ai = {\n    title: 'Bozza senza titolo',\n    caption_opt_1: cleaned,\n    caption_opt_2: '',\n    caption_opt_3: '',\n    tags: '',\n    pillar: '',\n    hook_type: '',\n    cta: '',\n  };\n}\n\nconst title = ai.title || ai.titolo || '';\nconst tags = ai.tags || ai.hashtag || '';\n\nreturn [{\n  json: {\n    post_id: base.post_id,\n    created_at: base.created_at,\n    status: 'DRAFT',\n    channel: base.channel,\n    format: base.format,\n    media_urls: mediaUrls,\n    duration_sec: base.duration_sec,\n    external_link: base.external_link,\n    title,\n    caption_opt_1: ai.caption_opt_1 || '',\n    caption_opt_2: ai.caption_opt_2 || '',\n    caption_opt_3: ai.caption_opt_3 || '',\n    pillar: ai.pillar || '',\n    hook_type: ai.hook_type || '',\n    cta: ai.cta || '',\n    tags,\n    notes: `Titolo: ${title} | Input: ${base.user_text || '(solo media)'}`,\n  }\n}];"
      }
    },
    {
      "id": "b420b04d-aa42-4c3f-8bb1-48c498d28567",
      "name": "Append row in sheet",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        2500,
        -180
      ],
      "parameters": {
        "operation": "append",
        "options": {},
        "columns": {
          "schema": [
            {
              "id": "post_id",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": true,
              "display": true,
              "removed": false,
              "displayName": "post_id",
              "required": false
            },
            {
              "id": "created_at",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "created_at",
              "required": false
            },
            {
              "id": "status",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "status",
              "required": false
            },
            {
              "id": "channel",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "channel",
              "required": false
            },
            {
              "id": "format",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "format",
              "required": false
            },
            {
              "id": "media_urls",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "media_urls",
              "required": false
            },
            {
              "id": "duration_sec",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "duration_sec",
              "required": false
            },
            {
              "id": "external_link",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "external_link",
              "required": false
            },
            {
              "id": "caption_opt_1",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "caption_opt_1",
              "required": false
            },
            {
              "id": "caption_opt_2",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "caption_opt_2",
              "required": false
            },
            {
              "id": "caption_opt_3",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "caption_opt_3",
              "required": false
            },
            {
              "id": "pillar",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "pillar",
              "required": false
            },
            {
              "id": "hook_type",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "hook_type",
              "required": false
            },
            {
              "id": "cta",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "cta",
              "required": false
            },
            {
              "id": "tags",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "tags",
              "required": false
            },
            {
              "id": "notes",
              "type": "string",
              "canBeUsedToMatch": true,
              "defaultMatch": false,
              "display": true,
              "removed": false,
              "displayName": "notes",
              "required": false
            }
          ],
          "value": {
            "media_urls": "={{ $json.media_urls }}",
            "created_at": "={{ $json.created_at }}",
            "external_link": "={{ $json.external_link }}",
            "hook_type": "={{ $json.hook_type }}",
            "channel": "={{ $json.channel }}",
            "tags": "={{ $json.tags }}",
            "caption_opt_1": "={{ $json.caption_opt_1 }}",
            "post_id": "={{ $json.post_id }}",
            "caption_opt_3": "={{ $json.caption_opt_3 }}",
            "caption_opt_2": "={{ $json.caption_opt_2 }}",
            "notes": "={{ $json.notes }}",
            "format": "={{ $json.format }}",
            "duration_sec": "={{ $json.duration_sec }}",
            "cta": "={{ $json.cta }}",
            "pillar": "={{ $json.pillar }}",
            "status": "DRAFT"
          },
          "attemptToConvertTypes": false,
          "convertFieldsToString": false,
          "matchingColumns": [],
          "mappingMode": "defineBelow"
        },
        "sheetName": {
          "cachedResultName": "1_Calendario",
          "mode": "list",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "value": 1,
          "__rl": true
        },
        "documentId": {
          "cachedResultName": "MarketingLab_Meta_DB",
          "mode": "list",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "__rl": true
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "22540289-a043-4ae0-9d45-206cfbb2631a",
      "name": "Send a text message",
      "webhookId": "d814cc5f-7615-4cba-aca4-2143004f17aa",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        2740,
        -180
      ],
      "parameters": {
        "chatId": "={{ $('Telegram Trigger').item.json.message.chat.id }}",
        "text": "=📝 Nuova bozza salvata!\nID: {{ $json.post_id }}\nTitolo: {{ $json.title }}\nFormato: {{ $json.format }} | Canale: {{ $json.channel }}{{ $json.media_urls ? '\\nMedia: ' + $json.media_urls : '' }}{{ $json.external_link ? '\\nLink: ' + $json.external_link : '' }}\n\n1️⃣ {{ $json.caption_opt_1 }}\n\n2️⃣ {{ $json.caption_opt_2 }}\n\n3️⃣ {{ $json.caption_opt_3 }}\n\n{{ $json.tags }}\nClassificazione: {{ $json.pillar }} | {{ $json.hook_type }} | {{ $json.cta }}",
        "replyMarkup": "inlineKeyboard",
        "inlineKeyboard": {
          "rows": [
            {
              "row": {
                "buttons": [
                  {
                    "additionalFields": {
                      "callback_data": "=APPROVE_1|POST_{{ $('Telegram Trigger').item.json.message.message_id }}"
                    },
                    "text": "1️⃣ Scegli 1"
                  },
                  {
                    "additionalFields": {
                      "callback_data": "=APPROVE_2|POST_{{ $('Telegram Trigger').item.json.message.message_id }}"
                    },
                    "text": "2️⃣ Scegli 2"
                  },
                  {
                    "additionalFields": {
                      "callback_data": "=APPROVE_3|POST_{{ $('Telegram Trigger').item.json.message.message_id }}"
                    },
                    "text": "3️⃣ Scegli 3"
                  }
                ]
              }
            },
            {
              "row": {
                "buttons": [
                  {
                    "additionalFields": {
                      "callback_data": "=EDIT|POST_{{ $('Telegram Trigger').item.json.message.message_id }}"
                    },
                    "text": "✏️ Modifica testo/tag"
                  },
                  {
                    "additionalFields": {
                      "callback_data": "=REJECT|POST_{{ $('Telegram Trigger').item.json.message.message_id }}"
                    },
                    "text": "❌ Scarta"
                  }
                ]
              }
            }
          ]
        },
        "additionalFields": {}
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      }
    },
    {
      "id": "50672671-a968-47c9-b198-b7636c00a85d",
      "name": "Get Editing Post",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "alwaysOutputData": true,
      "position": [
        480,
        -300
      ],
      "parameters": {
        "operation": "read",
        "filtersUI": {
          "values": [
            {
              "lookupValue": "EDITING",
              "lookupColumn": "status"
            }
          ]
        },
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "__rl": true
        },
        "sheetName": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "value": 1,
          "mode": "list",
          "cachedResultName": "1_Calendario",
          "__rl": true
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "c445b9a2-f0f6-4406-aabd-1ef30e8769ee",
      "name": "Is Editing Mode",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        680,
        -300
      ],
      "parameters": {
        "options": {},
        "conditions": {
          "conditions": [
            {
              "id": "e849f003-b3dc-43f8-9f11-f365ee2eba51",
              "operator": {
                "operation": "notEmpty",
                "singleValue": true,
                "type": "string"
              },
              "leftValue": "={{ $json.post_id }}",
              "rightValue": ""
            },
            {
              "id": "cb6ce6d3-4fac-4a00-bb4f-b750442271d8",
              "operator": {
                "operation": "notEmpty",
                "singleValue": true,
                "type": "string"
              },
              "leftValue": "={{ $('Telegram Trigger').first().json.message?.text }}",
              "rightValue": ""
            }
          ],
          "options": {
            "leftValue": "",
            "typeValidation": "loose",
            "caseSensitive": true,
            "version": 2
          },
          "combinator": "and"
        }
      }
    },
    {
      "id": "94b44fb3-c948-4d72-9103-918c4171c0ad",
      "name": "Apply Manual Edit",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        900,
        -420
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const editingRow = $('Get Editing Post').first().json || {};\nconst raw = String($('Telegram Trigger').first().json.message?.text || '').trim();\nconst lines = raw.split(/\\r?\\n/).map(l => l.trim()).filter(Boolean);\nlet newTags = editingRow.tags || '';\nlet newCaption = raw;\nif (lines.length > 1 && lines[lines.length - 1].startsWith('#')) {\n  newTags = lines.pop();\n  newCaption = lines.join('\\n').trim();\n}\nreturn [{\n  json: {\n    post_id: editingRow.post_id,\n    channel: editingRow.channel || 'FB',\n    caption_final: newCaption,\n    tags: newTags,\n    status: 'APPROVED',\n    chat_id: $('Telegram Trigger').first().json.message?.chat?.id,\n  }\n}];"
      }
    },
    {
      "id": "6c12d329-0988-4905-b458-94a5c134486e",
      "name": "Save Manual Edit",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        1120,
        -420
      ],
      "parameters": {
        "operation": "update",
        "columns": {
          "attemptToConvertTypes": false,
          "convertFieldsToString": false,
          "mappingMode": "defineBelow",
          "schema": [
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": true,
              "id": "post_id",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "post_id"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "caption_final",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "caption_final"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "tags",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "tags"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "status",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "status"
            }
          ],
          "value": {
            "post_id": "={{ $json.post_id }}",
            "tags": "={{ $json.tags }}",
            "caption_final": "={{ $json.caption_final }}",
            "status": "APPROVED"
          },
          "matchingColumns": [
            "post_id"
          ]
        },
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "__rl": true
        },
        "sheetName": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "value": 1,
          "mode": "list",
          "cachedResultName": "1_Calendario",
          "__rl": true
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "17582571-3bfe-4d61-b307-c9fc12be9d4c",
      "name": "Route Callback Action",
      "type": "n8n-nodes-base.switch",
      "typeVersion": 3.2,
      "position": [
        760,
        140
      ],
      "parameters": {
        "options": {},
        "rules": {
          "values": [
            {
              "conditions": {
                "conditions": [
                  {
                    "id": "559c6328-7d7b-4704-9c6a-92498c2e8f46",
                    "operator": {
                      "operation": "startsWith",
                      "type": "string"
                    },
                    "leftValue": "={{ $('Telegram Trigger').first().json.callback_query.data }}",
                    "rightValue": "APPROVE_"
                  }
                ],
                "options": {
                  "leftValue": "",
                  "typeValidation": "loose",
                  "caseSensitive": true,
                  "version": 2
                },
                "combinator": "and"
              },
              "renameOutput": true,
              "outputKey": "APPROVE"
            },
            {
              "conditions": {
                "conditions": [
                  {
                    "id": "2ab4a1bf-8a5d-41df-a6b6-6e42dba69ea6",
                    "operator": {
                      "operation": "startsWith",
                      "type": "string"
                    },
                    "leftValue": "={{ $('Telegram Trigger').first().json.callback_query.data }}",
                    "rightValue": "EDIT|"
                  }
                ],
                "options": {
                  "leftValue": "",
                  "typeValidation": "loose",
                  "caseSensitive": true,
                  "version": 2
                },
                "combinator": "and"
              },
              "renameOutput": true,
              "outputKey": "EDIT"
            },
            {
              "conditions": {
                "conditions": [
                  {
                    "id": "8b8b2737-3cae-4830-be38-0ac153a50403",
                    "operator": {
                      "operation": "startsWith",
                      "type": "string"
                    },
                    "leftValue": "={{ $('Telegram Trigger').first().json.callback_query.data }}",
                    "rightValue": "REJECT|"
                  }
                ],
                "options": {
                  "leftValue": "",
                  "typeValidation": "loose",
                  "caseSensitive": true,
                  "version": 2
                },
                "combinator": "and"
              },
              "renameOutput": true,
              "outputKey": "REJECT"
            },
            {
              "conditions": {
                "conditions": [
                  {
                    "id": "1a38ed82-1a1e-465b-ae10-52592b558649",
                    "operator": {
                      "operation": "startsWith",
                      "type": "string"
                    },
                    "leftValue": "={{ $('Telegram Trigger').first().json.callback_query.data }}",
                    "rightValue": "SCHED_"
                  }
                ],
                "options": {
                  "leftValue": "",
                  "typeValidation": "loose",
                  "caseSensitive": true,
                  "version": 2
                },
                "combinator": "and"
              },
              "renameOutput": true,
              "outputKey": "SCHED"
            }
          ]
        }
      }
    },
    {
      "id": "f1b08865-e05c-4606-b7e7-65ae7bd152fb",
      "name": "Set Status EDITING",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        1000,
        260
      ],
      "parameters": {
        "operation": "update",
        "columns": {
          "attemptToConvertTypes": false,
          "convertFieldsToString": false,
          "mappingMode": "defineBelow",
          "schema": [
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": true,
              "id": "post_id",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "post_id"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "status",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "status"
            }
          ],
          "value": {
            "status": "EDITING",
            "post_id": "={{ $('Telegram Trigger').first().json.callback_query.data.split('|')[1] }}"
          },
          "matchingColumns": [
            "post_id"
          ]
        },
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "__rl": true
        },
        "sheetName": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "value": 1,
          "mode": "list",
          "cachedResultName": "1_Calendario",
          "__rl": true
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "0c5ce08d-e74b-48e2-bec6-40eea0227041",
      "name": "Answer Edit Callback",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1220,
        260
      ],
      "parameters": {
        "queryId": "={{ $('Telegram Trigger').first().json.callback_query.id }}",
        "resource": "callback",
        "additionalFields": {
          "text": "Modalità modifica attiva"
        }
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      },
      "webhookId": "6262afd9-dfb6-4324-bedd-3dfb7409a51d"
    },
    {
      "id": "01b60252-ada1-4cb8-8dc5-1a2f5177ad99",
      "name": "Send Edit Instructions",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1440,
        260
      ],
      "parameters": {
        "additionalFields": {
          "appendAttribution": false
        },
        "chatId": "={{ $('Telegram Trigger').first().json.callback_query.message.chat.id }}",
        "text": "=✏️ Modifica manuale per {{ $('Telegram Trigger').first().json.callback_query.data.split('|')[1] }}.\n\nInvia ora il nuovo testo della caption come messaggio in questa chat.\n(Opzionale: se vuoi cambiare anche i tag, scrivili nell'ultima riga iniziando con #)\n\nTesto attuale (opzione 1):\n{{ $('Lookup row in sheet').first().json.caption_opt_1 }}\n\nTag attuali:\n{{ $('Lookup row in sheet').first().json.tags }}"
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      },
      "webhookId": "230bfc33-1a47-41e8-ad94-1e4a60590767"
    },
    {
      "id": "c9466388-2dff-4588-aecb-2cd937136db6",
      "name": "Answer Approve Callback",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1220,
        40
      ],
      "parameters": {
        "queryId": "={{ $('Telegram Trigger').first().json.callback_query.id }}",
        "resource": "callback",
        "additionalFields": {
          "text": "Approvato! Scelgo gli orari migliori..."
        }
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      },
      "webhookId": "88ee106a-fd3c-4db5-9825-d49d5f3a36dd"
    },
    {
      "id": "80662c08-973d-459c-9a5b-0d8df1689ba9",
      "name": "Get Audience Audit",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "alwaysOutputData": true,
      "position": [
        1440,
        40
      ],
      "parameters": {
        "operation": "read",
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "__rl": true
        },
        "sheetName": {
          "value": "3_Audience_Audit",
          "mode": "name",
          "__rl": true
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "2b711107-90e7-4370-9ec6-fdaec30a3c03",
      "name": "Build Smart Schedule Options",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1660,
        40
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const auditRows = $input.all().map(i => i.json || {});\nlet postId = '';\nlet channel = 'BOTH';\nlet chatId = '';\nlet chosenLabel = '';\n\ntry {\n  const cb = $('Telegram Trigger').first().json.callback_query;\n  if (cb && cb.data) {\n    const [act, pid] = cb.data.split('|');\n    postId = pid;\n    chatId = cb.message?.chat?.id;\n    chosenLabel = act.startsWith('APPROVE_') ? `Opzione ${act.split('_')[1]}` : 'Modifica salvata';\n    try { channel = $('Lookup row in sheet').first().json.channel || 'BOTH'; } catch {}\n  }\n} catch {}\n\nif (!postId) {\n  const ed = $('Apply Manual Edit').first().json || {};\n  postId = ed.post_id;\n  channel = ed.channel || 'BOTH';\n  chatId = ed.chat_id;\n  chosenLabel = 'Testo modificato manualmente';\n}\n\n// Estrai le ore di picco piu recenti da 3_Audience_Audit (fallback sensati)\nfunction parseHours(str, fallback) {\n  const matches = String(str || '').match(/\\b([01]?\\d|2[0-3]):[0-5]\\d\\b/g);\n  return matches && matches.length ? matches : fallback;\n}\n\nconst igAudits = auditRows.filter(r => String(r.platform || '').toUpperCase() === 'IG' && r.peak_hours_rome);\nconst fbAudits = auditRows.filter(r => String(r.platform || '').toUpperCase() === 'FB' && r.peak_hours_rome);\nconst igHours = parseHours(igAudits.length ? igAudits[igAudits.length - 1].peak_hours_rome : '', ['12:00', '18:00', '21:00']);\nconst fbHours = parseHours(fbAudits.length ? fbAudits[fbAudits.length - 1].peak_hours_rome : '', ['13:00', '19:00']);\n\n// Prossimo slot futuro in Europe/Rome\nconst nowRome = $now.setZone('Europe/Rome');\nfunction nextSlot(hhmm) {\n  const [hh, mm] = hhmm.split(':').map(Number);\n  let dt = nowRome.set({ hour: hh, minute: mm, second: 0, millisecond: 0 });\n  if (dt <= nowRome.plus({ minutes: 5 })) {\n    dt = dt.plus({ days: 1 });\n  }\n  const dayLabel = dt.hasSame(nowRome, 'day') ? 'Oggi' : 'Domani';\n  return { iso: dt.toISO(), compact: dt.toFormat('yyyyMMddHHmm'), label: `${dayLabel} ${hhmm}` };\n}\n\nconst bestSingle = nextSlot(igHours[igHours.length - 1] || '21:00');\nconst altSingle = nextSlot(igHours[0] || '12:00');\nconst nextIg = nextSlot(igHours[0] || '21:00');\nconst nextFb = nextSlot(fbHours[0] || '13:00');\n\nconst text = [\n  `✅ ${postId} approvato (${chosenLabel})!`,\n  `Canale previsto: ${channel}`,\n  '',\n  `📊 Orari consigliati dai dati (Europe/Rome):`,\n  `• Instagram: ${igHours.join(', ')} (prossimo: ${nextIg.label})`,\n  `• Facebook: ${fbHours.join(', ')} (prossimo: ${nextFb.label})`,\n  '',\n  `Quando vuoi pubblicarlo?`,\n].join('\\n');\n\nreturn [{\n  json: {\n    post_id: postId,\n    chat_id: chatId,\n    channel,\n    prompt_text: text,\n    best_single_label: bestSingle.label,\n    best_single_compact: bestSingle.compact,\n    alt_single_label: altSingle.label,\n    alt_single_compact: altSingle.compact,\n  }\n}];"
      }
    },
    {
      "id": "9620f5e2-40c4-4432-a6d5-f10d6e905a29",
      "name": "Send Schedule Prompt",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1880,
        40
      ],
      "parameters": {
        "additionalFields": {
          "appendAttribution": false
        },
        "inlineKeyboard": {
          "rows": [
            {
              "row": {
                "buttons": [
                  {
                    "additionalFields": {
                      "callback_data": "=SCHED_NOW|{{ $json.post_id }}"
                    },
                    "text": "⚡ Pubblica subito"
                  },
                  {
                    "additionalFields": {
                      "callback_data": "=SCHED_AUTO|{{ $json.post_id }}"
                    },
                    "text": "🤖 Momenti migliori (per social)"
                  }
                ]
              }
            },
            {
              "row": {
                "buttons": [
                  {
                    "additionalFields": {
                      "callback_data": "=SCHED_ONE|{{ $json.post_id }}|{{ $json.best_single_compact }}"
                    },
                    "text": "=⭐ Consigliato: {{ $json.best_single_label }}"
                  },
                  {
                    "additionalFields": {
                      "callback_data": "=SCHED_ONE|{{ $json.post_id }}|{{ $json.alt_single_compact }}"
                    },
                    "text": "=🕒 Alternativa: {{ $json.alt_single_label }}"
                  }
                ]
              }
            }
          ]
        },
        "chatId": "={{ $json.chat_id }}",
        "replyMarkup": "inlineKeyboard",
        "text": "={{ $json.prompt_text }}"
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      },
      "webhookId": "e289762d-f1fc-45ab-ab11-5545083380e3"
    },
    {
      "id": "441eb036-dbfc-45b9-a685-ca27757af599",
      "name": "Get Audit For Schedule",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "alwaysOutputData": true,
      "position": [
        1000,
        460
      ],
      "parameters": {
        "operation": "read",
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "__rl": true
        },
        "sheetName": {
          "value": "3_Audience_Audit",
          "mode": "name",
          "__rl": true
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "8384cc2b-5841-4c36-b34a-3ed3509482c6",
      "name": "Build Schedule Updates",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1220,
        460
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const cb = $('Telegram Trigger').first().json.callback_query || {};\nconst parts = String(cb.data || '').split('|');\nconst action = parts[0];\nconst postId = parts[1] || '';\nconst compactTime = parts[2] || '';\nconst row = $('Lookup row in sheet').first().json || {};\nconst auditRows = $input.all().map(i => i.json || {});\nconst nowRome = $now.setZone('Europe/Rome');\n\nfunction parseHours(str, fallback) {\n  const m = String(str || '').match(/\\b([01]?\\d|2[0-3]):[0-5]\\d\\b/g);\n  return m && m.length ? m : fallback;\n}\nfunction nextSlotIso(hhmm) {\n  const [hh, mm] = hhmm.split(':').map(Number);\n  let dt = nowRome.set({ hour: hh, minute: mm, second: 0, millisecond: 0 });\n  if (dt <= nowRome.plus({ minutes: 5 })) dt = dt.plus({ days: 1 });\n  return dt.toISO();\n}\nfunction fromCompact(c) {\n  // yyyyMMddHHmm -> ISO Europe/Rome\n  const y = Number(c.slice(0, 4)), mo = Number(c.slice(4, 6)), d = Number(c.slice(6, 8));\n  const h = Number(c.slice(8, 10)), mi = Number(c.slice(10, 12));\n  return nowRome.set({ year: y, month: mo, day: d, hour: h, minute: mi, second: 0, millisecond: 0 }).toISO();\n}\n\nconst igAudits = auditRows.filter(r => String(r.platform || '').toUpperCase() === 'IG' && r.peak_hours_rome);\nconst fbAudits = auditRows.filter(r => String(r.platform || '').toUpperCase() === 'FB' && r.peak_hours_rome);\nconst igHours = parseHours(igAudits.length ? igAudits[igAudits.length - 1].peak_hours_rome : '', ['12:00', '18:00', '21:00']);\nconst fbHours = parseHours(fbAudits.length ? fbAudits[fbAudits.length - 1].peak_hours_rome : '', ['13:00', '19:00']);\n\nconst chan = String(row.channel || 'FB').toUpperCase();\nlet primaryChannel = chan;\nlet primaryPublishAt = nowRome.toISO();\nlet companionIg = null;\nlet confirmMsg = '';\n\nif (action === 'SCHED_NOW') {\n  primaryPublishAt = nowRome.toISO();\n  confirmMsg = `⚡ ${postId} programmato per pubblicazione immediata (${nowRome.toFormat('dd/MM HH:mm')}, canale: ${chan}).`;\n} else if (action === 'SCHED_ONE' && compactTime) {\n  primaryPublishAt = fromCompact(compactTime);\n  confirmMsg = `🕒 ${postId} programmato su orario unico consigliato (${primaryPublishAt.slice(0, 16).replace('T', ' ')}, canale: ${chan}).`;\n} else if (action === 'SCHED_AUTO') {\n  const fbAt = nextSlotIso(fbHours[0] || '13:00');\n  const igAt = nextSlotIso(igHours[0] || '21:00');\n  if (chan === 'BOTH' && row.media_urls) {\n    primaryChannel = 'FB';\n    primaryPublishAt = fbAt;\n    companionIg = {\n      post_id: `${postId}_IG`,\n      created_at: row.created_at || nowRome.toISO(),\n      status: 'SCHEDULED',\n      channel: 'IG',\n      format: row.format || 'IMAGE',\n      publish_at: igAt,\n      media_urls: row.media_urls || '',\n      duration_sec: row.duration_sec || '',\n      caption_final: row.caption_final || '',\n      pillar: row.pillar || '',\n      hook_type: row.hook_type || '',\n      cta: row.cta || '',\n      tags: row.tags || '',\n      notes: `Split automatico da ${postId} (orario ottimale IG)`,\n      external_link: '',\n    };\n    confirmMsg = `🤖 ${postId} programmato nei momenti migliori per ciascun social:\\n• Facebook (${postId}): ${fbAt.slice(0, 16).replace('T', ' ')}\\n• Instagram (${postId}_IG): ${igAt.slice(0, 16).replace('T', ' ')}`;\n  } else if (chan === 'IG') {\n    primaryPublishAt = igAt;\n    confirmMsg = `🤖 ${postId} (IG) programmato al miglior orario: ${igAt.slice(0, 16).replace('T', ' ')}.`;\n  } else {\n    primaryPublishAt = fbAt;\n    confirmMsg = `🤖 ${postId} (${chan}) programmato al miglior orario: ${fbAt.slice(0, 16).replace('T', ' ')}.`;\n  }\n}\n\nreturn [{\n  json: {\n    post_id: postId,\n    channel: primaryChannel,\n    status: 'SCHEDULED',\n    publish_at: primaryPublishAt,\n    has_companion_ig: Boolean(companionIg),\n    companion_ig: companionIg,\n    chat_id: cb.message?.chat?.id,\n    confirm_msg: confirmMsg,\n  }\n}];"
      }
    },
    {
      "id": "82db4f1b-aab5-45a6-8950-6794163a5845",
      "name": "Update Scheduled Row",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        1440,
        460
      ],
      "parameters": {
        "operation": "update",
        "columns": {
          "attemptToConvertTypes": false,
          "convertFieldsToString": false,
          "mappingMode": "defineBelow",
          "schema": [
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": true,
              "id": "post_id",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "post_id"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "channel",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "channel"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "status",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "status"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "publish_at",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "publish_at"
            }
          ],
          "value": {
            "post_id": "={{ $json.post_id }}",
            "status": "SCHEDULED",
            "channel": "={{ $json.channel }}",
            "publish_at": "={{ $json.publish_at }}"
          },
          "matchingColumns": [
            "post_id"
          ]
        },
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "__rl": true
        },
        "sheetName": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "value": 1,
          "mode": "list",
          "cachedResultName": "1_Calendario",
          "__rl": true
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "680a0731-b2f2-42de-ba52-ebe65c11bf39",
      "name": "Has Companion IG Row",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        1660,
        460
      ],
      "parameters": {
        "options": {},
        "conditions": {
          "conditions": [
            {
              "id": "e95c8db7-7775-4df9-96e8-386c8f96caa3",
              "operator": {
                "operation": "true",
                "singleValue": true,
                "type": "boolean"
              },
              "leftValue": "={{ $('Build Schedule Updates').first().json.has_companion_ig }}",
              "rightValue": ""
            }
          ],
          "options": {
            "leftValue": "",
            "typeValidation": "loose",
            "caseSensitive": true,
            "version": 2
          },
          "combinator": "and"
        }
      }
    },
    {
      "id": "0c895ff8-d7c2-44c0-ada6-4601d11a0dd7",
      "name": "Append Companion IG Row",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        1880,
        400
      ],
      "parameters": {
        "operation": "append",
        "columns": {
          "attemptToConvertTypes": false,
          "convertFieldsToString": false,
          "mappingMode": "defineBelow",
          "schema": [
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": true,
              "id": "post_id",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "post_id"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "created_at",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "created_at"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "status",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "status"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "channel",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "channel"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "format",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "format"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "publish_at",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "publish_at"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "media_urls",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "media_urls"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "duration_sec",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "duration_sec"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "caption_final",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "caption_final"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "pillar",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "pillar"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "hook_type",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "hook_type"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "cta",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "cta"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "tags",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "tags"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "notes",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "notes"
            }
          ],
          "value": {
            "duration_sec": "={{ $('Build Schedule Updates').first().json.companion_ig.duration_sec }}",
            "caption_final": "={{ $('Build Schedule Updates').first().json.companion_ig.caption_final }}",
            "publish_at": "={{ $('Build Schedule Updates').first().json.companion_ig.publish_at }}",
            "channel": "IG",
            "media_urls": "={{ $('Build Schedule Updates').first().json.companion_ig.media_urls }}",
            "post_id": "={{ $('Build Schedule Updates').first().json.companion_ig.post_id }}",
            "cta": "={{ $('Build Schedule Updates').first().json.companion_ig.cta }}",
            "created_at": "={{ $('Build Schedule Updates').first().json.companion_ig.created_at }}",
            "status": "SCHEDULED",
            "tags": "={{ $('Build Schedule Updates').first().json.companion_ig.tags }}",
            "notes": "={{ $('Build Schedule Updates').first().json.companion_ig.notes }}",
            "hook_type": "={{ $('Build Schedule Updates').first().json.companion_ig.hook_type }}",
            "pillar": "={{ $('Build Schedule Updates').first().json.companion_ig.pillar }}",
            "format": "={{ $('Build Schedule Updates').first().json.companion_ig.format }}"
          },
          "matchingColumns": []
        },
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "__rl": true
        },
        "sheetName": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "value": 1,
          "mode": "list",
          "cachedResultName": "1_Calendario",
          "__rl": true
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "acb3cf34-2cbd-497b-b4f1-0caf2839294b",
      "name": "Answer Schedule Callback",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        2100,
        460
      ],
      "parameters": {
        "queryId": "={{ $('Telegram Trigger').first().json.callback_query.id }}",
        "resource": "callback",
        "additionalFields": {
          "text": "Orario programmato!"
        }
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      },
      "webhookId": "aa1ef897-ccbb-43a5-b821-1e51ff234a82"
    },
    {
      "id": "1a4ddf5d-3f44-495b-b714-3d5fe2cddc71",
      "name": "Send Schedule Confirm",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        2320,
        460
      ],
      "parameters": {
        "additionalFields": {
          "appendAttribution": false
        },
        "chatId": "={{ $('Build Schedule Updates').first().json.chat_id }}",
        "text": "={{ $('Build Schedule Updates').first().json.confirm_msg }}"
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      },
      "webhookId": "1b7f6bb9-111b-4f99-945a-13c0b0b2d4ef"
    },
    {
      "id": "06d42198-f6ec-49f3-8858-496cad2c8263",
      "name": "Update Reject Row",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        1000,
        360
      ],
      "parameters": {
        "operation": "update",
        "columns": {
          "attemptToConvertTypes": false,
          "convertFieldsToString": false,
          "mappingMode": "defineBelow",
          "schema": [
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": true,
              "id": "post_id",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "post_id"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "status",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "status"
            },
            {
              "canBeUsedToMatch": true,
              "required": false,
              "defaultMatch": false,
              "id": "caption_final",
              "removed": false,
              "type": "string",
              "display": true,
              "displayName": "caption_final"
            }
          ],
          "value": {
            "post_id": "={{ $('Telegram Trigger').first().json.callback_query.data.split('|')[1] }}",
            "status": "REJECTED",
            "caption_final": ""
          },
          "matchingColumns": [
            "post_id"
          ]
        },
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB",
          "__rl": true
        },
        "sheetName": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "value": 1,
          "mode": "list",
          "cachedResultName": "1_Calendario",
          "__rl": true
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    }
  ],
  "connections": {
    "Answer Schedule Callback": {
      "main": [
        [
          {
            "index": 0,
            "node": "Send Schedule Confirm",
            "type": "main"
          }
        ]
      ]
    },
    "Is Editing Mode": {
      "main": [
        [
          {
            "index": 0,
            "node": "Apply Manual Edit",
            "type": "main"
          }
        ],
        [
          {
            "index": 0,
            "node": "Get 0_Config",
            "type": "main"
          }
        ]
      ]
    },
    "If": {
      "main": [
        [
          {
            "index": 0,
            "node": "Switch",
            "type": "main"
          }
        ]
      ]
    },
    "Telegram Trigger": {
      "main": [
        [
          {
            "index": 0,
            "node": "If",
            "type": "main"
          }
        ]
      ]
    },
    "Route Input Type": {
      "main": [
        [
          {
            "index": 0,
            "node": "Telegram Video Too Large",
            "type": "main"
          }
        ],
        [
          {
            "index": 0,
            "node": "Get a file",
            "type": "main"
          }
        ],
        [
          {
            "index": 0,
            "node": "Message a model",
            "type": "main"
          }
        ]
      ]
    },
    "Has Companion IG Row": {
      "main": [
        [
          {
            "index": 0,
            "node": "Append Companion IG Row",
            "type": "main"
          }
        ],
        [
          {
            "index": 0,
            "node": "Answer Schedule Callback",
            "type": "main"
          }
        ]
      ]
    },
    "Append row in sheet": {
      "main": [
        [
          {
            "index": 0,
            "node": "Send a text message",
            "type": "main"
          }
        ]
      ]
    },
    "Update Scheduled Row": {
      "main": [
        [
          {
            "index": 0,
            "node": "Has Companion IG Row",
            "type": "main"
          }
        ]
      ]
    },
    "Get a file": {
      "main": [
        [
          {
            "index": 0,
            "node": "GitHub Upload Media",
            "type": "main"
          }
        ]
      ]
    },
    "Parse Gemini JSON": {
      "main": [
        [
          {
            "index": 0,
            "node": "Append row in sheet",
            "type": "main"
          }
        ]
      ]
    },
    "Get Editing Post": {
      "main": [
        [
          {
            "index": 0,
            "node": "Is Editing Mode",
            "type": "main"
          }
        ]
      ]
    },
    "Lookup row in sheet": {
      "main": [
        [
          {
            "index": 0,
            "node": "Route Callback Action",
            "type": "main"
          }
        ]
      ]
    },
    "Answer Query a callback": {
      "main": [
        [
          {
            "index": 0,
            "node": "Send a text message1",
            "type": "main"
          }
        ]
      ]
    },
    "Classify Telegram Input": {
      "main": [
        [
          {
            "index": 0,
            "node": "Route Input Type",
            "type": "main"
          }
        ]
      ]
    },
    "Message a model": {
      "main": [
        [
          {
            "index": 0,
            "node": "Parse Gemini JSON",
            "type": "main"
          }
        ]
      ]
    },
    "Answer Edit Callback": {
      "main": [
        [
          {
            "index": 0,
            "node": "Send Edit Instructions",
            "type": "main"
          }
        ]
      ]
    },
    "Save Manual Edit": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get Audience Audit",
            "type": "main"
          }
        ]
      ]
    },
    "Build Schedule Updates": {
      "main": [
        [
          {
            "index": 0,
            "node": "Update Scheduled Row",
            "type": "main"
          }
        ]
      ]
    },
    "Append Companion IG Row": {
      "main": [
        [
          {
            "index": 0,
            "node": "Answer Schedule Callback",
            "type": "main"
          }
        ]
      ]
    },
    "Switch": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get Editing Post",
            "type": "main"
          }
        ],
        [
          {
            "index": 0,
            "node": "Lookup row in sheet",
            "type": "main"
          }
        ]
      ]
    },
    "Apply Manual Edit": {
      "main": [
        [
          {
            "index": 0,
            "node": "Save Manual Edit",
            "type": "main"
          }
        ]
      ]
    },
    "Get 0_Config": {
      "main": [
        [
          {
            "index": 0,
            "node": "Parse Config",
            "type": "main"
          }
        ]
      ]
    },
    "Get Audience Audit": {
      "main": [
        [
          {
            "index": 0,
            "node": "Build Smart Schedule Options",
            "type": "main"
          }
        ]
      ]
    },
    "Attach GitHub Raw URL": {
      "main": [
        [
          {
            "index": 0,
            "node": "Message a model",
            "type": "main"
          }
        ]
      ]
    },
    "Get Audit For Schedule": {
      "main": [
        [
          {
            "index": 0,
            "node": "Build Schedule Updates",
            "type": "main"
          }
        ]
      ]
    },
    "Parse Config": {
      "main": [
        [
          {
            "index": 0,
            "node": "Classify Telegram Input",
            "type": "main"
          }
        ]
      ]
    },
    "Update row in sheet": {
      "main": [
        [
          {
            "index": 0,
            "node": "Answer Approve Callback",
            "type": "main"
          }
        ]
      ]
    },
    "Route Callback Action": {
      "main": [
        [
          {
            "index": 0,
            "node": "Update row in sheet",
            "type": "main"
          }
        ],
        [
          {
            "index": 0,
            "node": "Set Status EDITING",
            "type": "main"
          }
        ],
        [
          {
            "index": 0,
            "node": "Update Reject Row",
            "type": "main"
          }
        ],
        [
          {
            "index": 0,
            "node": "Get Audit For Schedule",
            "type": "main"
          }
        ]
      ]
    },
    "Update Reject Row": {
      "main": [
        [
          {
            "index": 0,
            "node": "Answer Query a callback",
            "type": "main"
          }
        ]
      ]
    },
    "Answer Approve Callback": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get Audience Audit",
            "type": "main"
          }
        ]
      ]
    },
    "GitHub Upload Media": {
      "main": [
        [
          {
            "index": 0,
            "node": "Attach GitHub Raw URL",
            "type": "main"
          }
        ]
      ]
    },
    "Set Status EDITING": {
      "main": [
        [
          {
            "index": 0,
            "node": "Answer Edit Callback",
            "type": "main"
          }
        ]
      ]
    },
    "Build Smart Schedule Options": {
      "main": [
        [
          {
            "index": 0,
            "node": "Send Schedule Prompt",
            "type": "main"
          }
        ]
      ]
    }
  },
  "settings": {
    "executionOrder": "v1",
    "binaryMode": "separate",
    "timeSavedMode": "fixed",
    "timezone": "Europe/Rome",
    "callerPolicy": "workflowsFromSameOwner",
    "availableInMCP": false
  }
}
```

---

## 2. `Modulo18_Meta_Publisher_Auto`

**Cosa fa:** WF #1 Publisher Auto (protetto in sicurezza): legge le righe SCHEDULED con publish_at <= now e pubblica su FB/IG/BOTH (Reel con polling, Image, Link, Text).

**Nodi inclusi (25):** `When clicking 'Execute workflow'` (manualTrigger) → `Get row(s) in sheet` (googleSheets) → `Has Approved Posts` (if) → `Should Publish FB` (if) → `Switch FB Format` (switch) → `4a-vid. FB Pubblica Video` (httpRequest) → `4a-img. FB Pubblica Foto` (httpRequest) → `4a-link. FB Pubblica Link` (httpRequest) → `4a-txt. FB Pubblica Testo` (httpRequest) → `4b-vid. Update row FB Video` (googleSheets) → `4b-post. Update row FB` (googleSheets) → `Should Publish IG` (if) → `IG Is Reel` (if) → `5a-reel. IG Crea Container Reel` (httpRequest) → `5b-reel. IG Wait` (wait) → `5c-reel. IG Stato Container` (httpRequest) → `5d-reel. IG Pronto` (if) → `5d2-reel. IG Errore` (if) → `Stop and Error` (stopAndError) → `5a-img. IG Crea Container Immagine` (httpRequest) → `5e. IG Pubblica Media` (httpRequest) → `5f. Update row IG` (googleSheets) → `Sticky Note` (stickyNote) → `Schedule (15 min)` (scheduleTrigger) → `Filter Due Posts (publish_at <= now)` (code)

```json
{
  "name": "Modulo18_Meta_Publisher_Auto",
  "nodes": [
    {
      "id": "8f174b7e-bf33-4fbc-9d8b-b54849b192b4",
      "name": "When clicking 'Execute workflow'",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [
        0,
        320
      ],
      "parameters": {}
    },
    {
      "id": "e65d0dda-7177-4303-8e3d-a1762c2b7461",
      "name": "Get row(s) in sheet",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "alwaysOutputData": true,
      "position": [
        220,
        320
      ],
      "parameters": {
        "filtersUI": {
          "values": [
            {
              "lookupValue": "SCHEDULED",
              "lookupColumn": "status"
            }
          ]
        },
        "operation": "read",
        "documentId": {
          "mode": "list",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "__rl": true
        },
        "options": {},
        "sheetName": {
          "mode": "list",
          "value": 1,
          "cachedResultName": "1_Calendario",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "__rl": true
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "174c3c85-209e-4bb8-9811-7cd14f0f0788",
      "name": "Has Approved Posts",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        440,
        320
      ],
      "parameters": {
        "options": {},
        "conditions": {
          "combinator": "and",
          "options": {
            "caseSensitive": true,
            "typeValidation": "loose",
            "leftValue": "",
            "version": 2
          },
          "conditions": [
            {
              "operator": {
                "singleValue": true,
                "operation": "notEmpty",
                "type": "string"
              },
              "rightValue": "",
              "leftValue": "={{ $json.post_id }}",
              "id": "7ef242cf-bc82-4bc2-8725-d190f8fc55b5"
            }
          ]
        }
      }
    },
    {
      "id": "02e5c0ed-1a91-46db-a6e3-d6f3ad3585fd",
      "name": "Should Publish FB",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        680,
        120
      ],
      "parameters": {
        "options": {},
        "conditions": {
          "combinator": "or",
          "options": {
            "caseSensitive": false,
            "typeValidation": "loose",
            "leftValue": "",
            "version": 2
          },
          "conditions": [
            {
              "operator": {
                "operation": "contains",
                "type": "string"
              },
              "rightValue": "FB",
              "leftValue": "={{ ($json.channel || $json.platforms || '').toString().toUpperCase() }}",
              "id": "7c72fce1-b1e9-481b-9291-01ffb2823b27"
            },
            {
              "operator": {
                "operation": "contains",
                "type": "string"
              },
              "rightValue": "FACEBOOK",
              "leftValue": "={{ ($json.channel || $json.platforms || '').toString().toUpperCase() }}",
              "id": "c1e9b14b-6172-42d3-aceb-2c3e2eefd00a"
            },
            {
              "operator": {
                "operation": "contains",
                "type": "string"
              },
              "rightValue": "BOTH",
              "leftValue": "={{ ($json.channel || $json.platforms || '').toString().toUpperCase() }}",
              "id": "0ef3023a-4f66-4f91-874b-154a465ca36e"
            },
            {
              "operator": {
                "singleValue": true,
                "operation": "empty",
                "type": "string"
              },
              "rightValue": "",
              "leftValue": "={{ ($json.channel || $json.platforms || '').toString().toUpperCase() }}",
              "id": "f29bdd7f-2f9d-43b2-af7f-b9b7ba704220"
            }
          ]
        }
      }
    },
    {
      "id": "169acd29-36df-4a55-ab4b-1faba8c7a815",
      "name": "Switch FB Format",
      "type": "n8n-nodes-base.switch",
      "typeVersion": 3.2,
      "position": [
        900,
        120
      ],
      "parameters": {
        "options": {
          "fallbackOutput": "extra"
        },
        "rules": {
          "values": [
            {
              "renameOutput": true,
              "conditions": {
                "combinator": "or",
                "options": {
                  "caseSensitive": false,
                  "typeValidation": "loose",
                  "leftValue": "",
                  "version": 2
                },
                "conditions": [
                  {
                    "operator": {
                      "operation": "equals",
                      "type": "string"
                    },
                    "rightValue": "REEL",
                    "leftValue": "={{ ($json.format || '').toString().toUpperCase() }}",
                    "id": "0e431b2f-2a6e-4466-b139-f34559523b33"
                  },
                  {
                    "operator": {
                      "operation": "equals",
                      "type": "string"
                    },
                    "rightValue": "VIDEO",
                    "leftValue": "={{ ($json.format || '').toString().toUpperCase() }}",
                    "id": "9974eab4-40e5-4b78-82d0-525af4ba2f5d"
                  }
                ]
              },
              "outputKey": "VIDEO"
            },
            {
              "renameOutput": true,
              "conditions": {
                "combinator": "and",
                "options": {
                  "caseSensitive": false,
                  "typeValidation": "loose",
                  "leftValue": "",
                  "version": 2
                },
                "conditions": [
                  {
                    "operator": {
                      "operation": "equals",
                      "type": "string"
                    },
                    "rightValue": "IMAGE",
                    "leftValue": "={{ ($json.format || '').toString().toUpperCase() }}",
                    "id": "40eee246-5783-4cd5-be40-4379f8d72f5d"
                  }
                ]
              },
              "outputKey": "IMAGE"
            },
            {
              "renameOutput": true,
              "conditions": {
                "combinator": "or",
                "options": {
                  "caseSensitive": false,
                  "typeValidation": "loose",
                  "leftValue": "",
                  "version": 2
                },
                "conditions": [
                  {
                    "operator": {
                      "operation": "equals",
                      "type": "string"
                    },
                    "rightValue": "LINK",
                    "leftValue": "={{ ($json.format || '').toString().toUpperCase() }}",
                    "id": "e839ddb9-38a3-43b0-b5ad-8e994adc0b23"
                  },
                  {
                    "operator": {
                      "singleValue": true,
                      "operation": "notEmpty",
                      "type": "string"
                    },
                    "rightValue": "",
                    "leftValue": "={{ $json.external_link }}",
                    "id": "d6a285b0-be98-4d96-ad5e-b75c5080b0a3"
                  }
                ]
              },
              "outputKey": "LINK"
            }
          ]
        }
      }
    },
    {
      "id": "36cc9df9-2cea-4afb-8558-d41adcac3854",
      "name": "4a-vid. FB Pubblica Video",
      "disabled": true,
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1160,
        -80
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "queryParameters": {
          "parameters": [
            {
              "value": "={{ $json.media_urls }}",
              "name": "file_url"
            },
            {
              "value": "={{ $json.caption_final }}",
              "name": "description"
            }
          ]
        },
        "sendQuery": true,
        "url": "https://graph-video.facebook.com/v27.0/TUO_META_PAGE_ID/videos",
        "genericAuthType": "httpQueryAuth",
        "method": "POST",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "e631a23c-984b-4585-9931-f6dc423b0c1a",
      "name": "4a-img. FB Pubblica Foto",
      "disabled": true,
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1160,
        40
      ],
      "parameters": {
        "contentType": "form-urlencoded",
        "genericAuthType": "httpQueryAuth",
        "options": {},
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "value": "={{ $json.media_urls }}",
              "name": "url"
            },
            {
              "value": "={{ $json.caption_final }}",
              "name": "caption"
            }
          ]
        },
        "url": "https://graph.facebook.com/v27.0/TUO_META_PAGE_ID/photos",
        "authentication": "genericCredentialType",
        "method": "POST"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "583f9bd8-d48b-49ff-a4a3-a26fc3baf6a4",
      "name": "4a-link. FB Pubblica Link",
      "disabled": true,
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1160,
        160
      ],
      "parameters": {
        "contentType": "form-urlencoded",
        "genericAuthType": "httpQueryAuth",
        "options": {},
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "value": "={{ $json.caption_final }}",
              "name": "message"
            },
            {
              "value": "={{ $json.external_link }}",
              "name": "link"
            }
          ]
        },
        "url": "https://graph.facebook.com/v27.0/TUO_META_PAGE_ID/feed",
        "authentication": "genericCredentialType",
        "method": "POST"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "69817f2a-844b-46c0-b344-6210ef173897",
      "name": "4a-txt. FB Pubblica Testo",
      "disabled": true,
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1160,
        280
      ],
      "parameters": {
        "contentType": "form-urlencoded",
        "genericAuthType": "httpQueryAuth",
        "options": {},
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "value": "={{ $json.caption_final }}",
              "name": "message"
            }
          ]
        },
        "url": "https://graph.facebook.com/v27.0/TUO_META_PAGE_ID/feed",
        "authentication": "genericCredentialType",
        "method": "POST"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "4dd326cb-a55e-4a77-9929-60736a7ed27f",
      "name": "4b-vid. Update row FB Video",
      "disabled": true,
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        1420,
        -80
      ],
      "parameters": {
        "columns": {
          "matchingColumns": [
            "post_id"
          ],
          "schema": [
            {
              "displayName": "post_id",
              "id": "post_id",
              "required": false,
              "defaultMatch": true,
              "type": "string",
              "removed": false,
              "display": true,
              "canBeUsedToMatch": true
            },
            {
              "displayName": "status",
              "id": "status",
              "required": false,
              "defaultMatch": false,
              "type": "string",
              "removed": false,
              "display": true,
              "canBeUsedToMatch": true
            },
            {
              "displayName": "fb_video_id",
              "id": "fb_video_id",
              "required": false,
              "defaultMatch": false,
              "type": "string",
              "removed": false,
              "display": true,
              "canBeUsedToMatch": true
            }
          ],
          "convertFieldsToString": false,
          "mappingMode": "defineBelow",
          "value": {
            "status": "PUBLISHED",
            "fb_video_id": "={{ $json.id }}",
            "post_id": "={{ $('Should Publish FB').item.json.post_id }}"
          },
          "attemptToConvertTypes": false
        },
        "operation": "update",
        "documentId": {
          "mode": "list",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "__rl": true
        },
        "options": {},
        "sheetName": {
          "mode": "list",
          "value": 1,
          "cachedResultName": "1_Calendario",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "__rl": true
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "d46de201-d6a0-4155-a6d8-1d026346fb1e",
      "name": "4b-post. Update row FB",
      "disabled": true,
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        1420,
        160
      ],
      "parameters": {
        "columns": {
          "matchingColumns": [
            "post_id"
          ],
          "schema": [
            {
              "displayName": "post_id",
              "id": "post_id",
              "required": false,
              "defaultMatch": true,
              "type": "string",
              "removed": false,
              "display": true,
              "canBeUsedToMatch": true
            },
            {
              "displayName": "status",
              "id": "status",
              "required": false,
              "defaultMatch": false,
              "type": "string",
              "removed": false,
              "display": true,
              "canBeUsedToMatch": true
            },
            {
              "displayName": "fb_post_id",
              "id": "fb_post_id",
              "required": false,
              "defaultMatch": false,
              "type": "string",
              "removed": false,
              "display": true,
              "canBeUsedToMatch": true
            }
          ],
          "convertFieldsToString": false,
          "mappingMode": "defineBelow",
          "value": {
            "status": "PUBLISHED",
            "post_id": "={{ $('Should Publish FB').item.json.post_id }}",
            "fb_post_id": "={{ $json.post_id || $json.id }}"
          },
          "attemptToConvertTypes": false
        },
        "operation": "update",
        "documentId": {
          "mode": "list",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "__rl": true
        },
        "options": {},
        "sheetName": {
          "mode": "list",
          "value": 1,
          "cachedResultName": "1_Calendario",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "__rl": true
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "9969d798-d872-49e8-ae9a-a46eb4b82d98",
      "name": "Should Publish IG",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        680,
        520
      ],
      "parameters": {
        "options": {},
        "conditions": {
          "combinator": "and",
          "options": {
            "caseSensitive": false,
            "typeValidation": "loose",
            "leftValue": "",
            "version": 2
          },
          "conditions": [
            {
              "operator": {
                "operation": "equals",
                "type": "string"
              },
              "rightValue": "YES",
              "leftValue": "={{ ($json.channel || $json.platforms || '').toString().toUpperCase().match(/IG|INSTAGRAM|BOTH/) ? 'YES' : '' }}",
              "id": "0965b947-d063-4b96-b507-ee2e37f44543"
            },
            {
              "operator": {
                "singleValue": true,
                "operation": "notEmpty",
                "type": "string"
              },
              "rightValue": "",
              "leftValue": "={{ $json.media_urls }}",
              "id": "577198a1-764b-484b-9507-ca26abfaab38"
            }
          ]
        }
      }
    },
    {
      "id": "727a3a5e-e65d-4d5e-9257-52a907cca4cb",
      "name": "IG Is Reel",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        900,
        520
      ],
      "parameters": {
        "options": {},
        "conditions": {
          "combinator": "or",
          "options": {
            "caseSensitive": false,
            "typeValidation": "loose",
            "leftValue": "",
            "version": 2
          },
          "conditions": [
            {
              "operator": {
                "operation": "equals",
                "type": "string"
              },
              "rightValue": "REEL",
              "leftValue": "={{ ($json.format || '').toString().toUpperCase() }}",
              "id": "f57f12f8-4e53-48a8-a956-fbc7e7f139c9"
            },
            {
              "operator": {
                "operation": "equals",
                "type": "string"
              },
              "rightValue": "VIDEO",
              "leftValue": "={{ ($json.format || '').toString().toUpperCase() }}",
              "id": "4ca800f4-b3fb-4ba7-9a04-d34764ca9bdf"
            }
          ]
        }
      }
    },
    {
      "id": "e8a6f14e-e948-4e14-90ce-e4830cc46071",
      "name": "5a-reel. IG Crea Container Reel",
      "disabled": true,
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1140,
        440
      ],
      "parameters": {
        "contentType": "form-urlencoded",
        "genericAuthType": "httpQueryAuth",
        "options": {},
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "value": "REELS",
              "name": "media_type"
            },
            {
              "value": "={{ $json.media_urls }}",
              "name": "video_url"
            },
            {
              "value": "={{ $json.caption_final }}",
              "name": "caption"
            },
            {
              "value": "true",
              "name": "share_to_feed"
            }
          ]
        },
        "url": "https://graph.facebook.com/v27.0/TUO_META_IG_USER_ID/media",
        "authentication": "genericCredentialType",
        "method": "POST"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "8d5c953c-ca3a-4130-89b4-d1fe497ccb5e",
      "name": "5b-reel. IG Wait",
      "webhookId": "aa680887-1237-4d48-8eeb-63cb5e2432e8",
      "type": "n8n-nodes-base.wait",
      "typeVersion": 1.1,
      "position": [
        1360,
        440
      ],
      "parameters": {
        "amount": 20
      }
    },
    {
      "id": "0166871e-8ee8-4166-a7a6-c777783eab5a",
      "name": "5c-reel. IG Stato Container",
      "disabled": true,
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1560,
        440
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "queryParameters": {
          "parameters": [
            {
              "value": "status_code,status",
              "name": "fields"
            }
          ]
        },
        "sendQuery": true,
        "url": "=https://graph.facebook.com/v27.0/{{ $('5a-reel. IG Crea Container Reel').item.json.id }}",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "36b2b798-c999-4670-9dbc-443f5649b066",
      "name": "5d-reel. IG Pronto",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        1780,
        440
      ],
      "parameters": {
        "options": {},
        "conditions": {
          "combinator": "and",
          "options": {
            "caseSensitive": true,
            "typeValidation": "strict",
            "leftValue": "",
            "version": 2
          },
          "conditions": [
            {
              "operator": {
                "operation": "equals",
                "type": "string"
              },
              "rightValue": "FINISHED",
              "leftValue": "={{ $json.status_code }}",
              "id": "b9ba44ec-6457-4bc4-be31-9f9037573228"
            }
          ]
        }
      }
    },
    {
      "id": "53c5be00-7462-4f97-8ec7-e1ccc0bcfad7",
      "name": "5d2-reel. IG Errore",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        1780,
        620
      ],
      "parameters": {
        "options": {},
        "conditions": {
          "combinator": "or",
          "options": {
            "caseSensitive": true,
            "typeValidation": "strict",
            "leftValue": "",
            "version": 2
          },
          "conditions": [
            {
              "operator": {
                "operation": "equals",
                "type": "string"
              },
              "rightValue": "ERROR",
              "leftValue": "={{ $json.status_code }}",
              "id": "1fa3721a-24ce-4523-8f1f-6419b6e0eb36"
            },
            {
              "operator": {
                "operation": "equals",
                "type": "string"
              },
              "rightValue": "EXPIRED",
              "leftValue": "={{ $json.status_code }}",
              "id": "54cfbe7e-92b8-4b46-8573-8decfa988bd9"
            }
          ]
        }
      }
    },
    {
      "id": "ed68bc5f-219e-4b52-960d-432d290cfbb3",
      "name": "Stop and Error",
      "type": "n8n-nodes-base.stopAndError",
      "typeVersion": 1,
      "position": [
        2020,
        660
      ],
      "parameters": {
        "errorMessage": "={{ $json.status_code }} - {{ $json.status }}"
      }
    },
    {
      "id": "dfae28fd-c589-4498-989a-583d04171feb",
      "name": "5a-img. IG Crea Container Immagine",
      "disabled": true,
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1140,
        720
      ],
      "parameters": {
        "contentType": "form-urlencoded",
        "genericAuthType": "httpQueryAuth",
        "options": {},
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "value": "={{ $json.media_urls }}",
              "name": "image_url"
            },
            {
              "value": "={{ $json.caption_final }}",
              "name": "caption"
            }
          ]
        },
        "url": "https://graph.facebook.com/v27.0/TUO_META_IG_USER_ID/media",
        "authentication": "genericCredentialType",
        "method": "POST"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "c4951821-36bf-4cf3-af48-6593259fd491",
      "name": "5e. IG Pubblica Media",
      "disabled": true,
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        2040,
        480
      ],
      "parameters": {
        "contentType": "form-urlencoded",
        "genericAuthType": "httpQueryAuth",
        "options": {},
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "value": "={{ $json.id }}",
              "name": "creation_id"
            }
          ]
        },
        "url": "https://graph.facebook.com/v27.0/TUO_META_IG_USER_ID/media_publish",
        "authentication": "genericCredentialType",
        "method": "POST"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "c7511522-64b0-4fb7-92a3-961ea92651db",
      "name": "5f. Update row IG",
      "disabled": true,
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        2280,
        480
      ],
      "parameters": {
        "columns": {
          "matchingColumns": [
            "post_id"
          ],
          "schema": [
            {
              "displayName": "post_id",
              "id": "post_id",
              "required": false,
              "defaultMatch": true,
              "type": "string",
              "removed": false,
              "display": true,
              "canBeUsedToMatch": true
            },
            {
              "displayName": "status",
              "id": "status",
              "required": false,
              "defaultMatch": false,
              "type": "string",
              "removed": false,
              "display": true,
              "canBeUsedToMatch": true
            },
            {
              "displayName": "ig_media_id",
              "id": "ig_media_id",
              "required": false,
              "defaultMatch": false,
              "type": "string",
              "removed": false,
              "display": true,
              "canBeUsedToMatch": true
            }
          ],
          "convertFieldsToString": false,
          "mappingMode": "defineBelow",
          "value": {
            "status": "PUBLISHED",
            "post_id": "={{ $('Should Publish IG').item.json.post_id }}",
            "ig_media_id": "={{ $json.id }}"
          },
          "attemptToConvertTypes": false
        },
        "operation": "update",
        "documentId": {
          "mode": "list",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "__rl": true
        },
        "options": {},
        "sheetName": {
          "mode": "list",
          "value": 1,
          "cachedResultName": "1_Calendario",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit#gid=1",
          "__rl": true
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "c15f0a5e-a16b-49e0-83a2-b215875ebda4",
      "name": "Sticky Note",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        20,
        520
      ],
      "parameters": {
        "height": 170,
        "width": 560,
        "content": "## WF #1 — Completo (v27.0) & Protetto\n- **PAGE_ID:** TUO_META_PAGE_ID (Labradoors)\n- **IG_USER_ID:** TUO_META_IG_USER_ID (@ferrantellichristian)\n- Supporta **BOTH** (rami paralleli FB + IG), **VIDEO/REEL** (con polling FINISHED/ERROR/EXPIRED), **IMAGE**, **LINK** (\u001bxternal_link) e **TEXT**.\n- Tutti i nodi HTTP e Update Sheets restano **disabled: true** finché non decidi di pubblicare davvero."
      }
    },
    {
      "id": "29a7d449-2824-4cdf-b43e-41fe1ae0b872",
      "name": "Schedule (15 min)",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.2,
      "position": [
        0,
        460
      ],
      "parameters": {
        "rule": {
          "interval": [
            {
              "field": "minutes",
              "minutesInterval": 15
            }
          ]
        }
      }
    },
    {
      "id": "b94e12db-02c6-4611-b9d6-e3ab5ab8252c",
      "name": "Filter Due Posts (publish_at <= now)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        440,
        180
      ],
      "parameters": {
        "jsCode": "const nowMs = Date.now();\nconst items = $input.all();\nconst due = [];\nfor (const item of items) {\n  const r = item.json || {};\n  if (!r.post_id) continue;\n  const rawAt = String(r.publish_at || '').trim();\n  if (!rawAt) continue;\n  const ts = Date.parse(rawAt);\n  if (!Number.isNaN(ts) && ts <= nowMs) {\n    due.push({ json: r });\n  }\n}\nreturn due;",
        "mode": "runOnceForAllItems"
      }
    }
  ],
  "connections": {
    "Should Publish IG": {
      "main": [
        [
          {
            "node": "IG Is Reel",
            "index": 0,
            "type": "main"
          }
        ],
        []
      ]
    },
    "4a-link. FB Pubblica Link": {
      "main": [
        [
          {
            "node": "4b-post. Update row FB",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "Switch FB Format": {
      "main": [
        [
          {
            "node": "4a-vid. FB Pubblica Video",
            "index": 0,
            "type": "main"
          }
        ],
        [
          {
            "node": "4a-img. FB Pubblica Foto",
            "index": 0,
            "type": "main"
          }
        ],
        [
          {
            "node": "4a-link. FB Pubblica Link",
            "index": 0,
            "type": "main"
          }
        ],
        [
          {
            "node": "4a-txt. FB Pubblica Testo",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "4a-txt. FB Pubblica Testo": {
      "main": [
        [
          {
            "node": "4b-post. Update row FB",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "4a-vid. FB Pubblica Video": {
      "main": [
        [
          {
            "node": "4b-vid. Update row FB Video",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "When clicking 'Execute workflow'": {
      "main": [
        [
          {
            "node": "Get row(s) in sheet",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "Has Approved Posts": {
      "main": [
        [
          {
            "node": "Should Publish FB",
            "index": 0,
            "type": "main"
          },
          {
            "node": "Should Publish IG",
            "index": 0,
            "type": "main"
          }
        ],
        []
      ]
    },
    "Get row(s) in sheet": {
      "main": [
        [
          {
            "index": 0,
            "type": "main",
            "node": "Filter Due Posts (publish_at <= now)"
          }
        ]
      ]
    },
    "5c-reel. IG Stato Container": {
      "main": [
        [
          {
            "node": "5d-reel. IG Pronto",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "5d2-reel. IG Errore": {
      "main": [
        [
          {
            "node": "Stop and Error",
            "index": 0,
            "type": "main"
          }
        ],
        [
          {
            "node": "5b-reel. IG Wait",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "IG Is Reel": {
      "main": [
        [
          {
            "node": "5a-reel. IG Crea Container Reel",
            "index": 0,
            "type": "main"
          }
        ],
        [
          {
            "node": "5a-img. IG Crea Container Immagine",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "Should Publish FB": {
      "main": [
        [
          {
            "node": "Switch FB Format",
            "index": 0,
            "type": "main"
          }
        ],
        []
      ]
    },
    "5a-img. IG Crea Container Immagine": {
      "main": [
        [
          {
            "node": "5e. IG Pubblica Media",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "5d-reel. IG Pronto": {
      "main": [
        [
          {
            "node": "5e. IG Pubblica Media",
            "index": 0,
            "type": "main"
          }
        ],
        [
          {
            "node": "5d2-reel. IG Errore",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "4a-img. FB Pubblica Foto": {
      "main": [
        [
          {
            "node": "4b-post. Update row FB",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "5a-reel. IG Crea Container Reel": {
      "main": [
        [
          {
            "node": "5b-reel. IG Wait",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "5b-reel. IG Wait": {
      "main": [
        [
          {
            "node": "5c-reel. IG Stato Container",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "5e. IG Pubblica Media": {
      "main": [
        [
          {
            "node": "5f. Update row IG",
            "index": 0,
            "type": "main"
          }
        ]
      ]
    },
    "Schedule (15 min)": {
      "main": [
        [
          {
            "index": 0,
            "type": "main",
            "node": "Get row(s) in sheet"
          }
        ]
      ]
    },
    "Filter Due Posts (publish_at <= now)": {
      "main": [
        [
          {
            "index": 0,
            "type": "main",
            "node": "Has Approved Posts"
          }
        ]
      ]
    }
  },
  "settings": {
    "timezone": "Europe/Rome",
    "executionOrder": "v1",
    "binaryMode": "separate"
  }
}
```

---

## 3. `Modulo18_Meta_Analytics_Sync`

**Cosa fa:** WF #2 Analytics Sync (sola lettura): aggiorna 2_Metrics_Log (metriche post multi-riga) e 3_Audience_Audit (follower e orari migliori Europe/Rome).

**Nodi inclusi (30):** `When clicking 'Execute workflow'` (manualTrigger) → `Get 0_Config` (googleSheets) → `Parse Config` (code) → `Get Published Posts` (googleSheets) → `Has Published Posts` (if) → `Has IG Media ID` (if) → `IG Media Base (GET)` (httpRequest) → `IG Media Insights (GET)` (httpRequest) → `Is Video/Reel` (if) → `IG Reel Insights (GET)` (httpRequest) → `Normalize Post Metrics (IG)` (code) → `Append 2_Metrics_Log (IG)` (googleSheets) → `Has FB Post ID` (if) → `FB Post Base (GET)` (httpRequest) → `FB Post Insights (GET)` (httpRequest) → `Has FB Video ID` (if) → `FB Video Insights (GET)` (httpRequest) → `Normalize Post Metrics (FB)` (code) → `Append 2_Metrics_Log (FB)` (googleSheets) → `Get Previous Audit` (googleSheets) → `IG Profile (GET)` (httpRequest) → `IG Online Followers (GET)` (httpRequest) → `IG Demo City (GET)` (httpRequest) → `IG Demo Country (GET)` (httpRequest) → `IG Demo AgeGender (GET)` (httpRequest) → `FB Page Profile (GET)` (httpRequest) → `FB Page Insights (GET)` (httpRequest) → `Build Audience Audit Rows` (code) → `Append 3_Audience_Audit` (googleSheets) → `Extract Last Followers` (code)

```json
{
  "name": "Modulo18_Meta_Analytics_Sync",
  "nodes": [
    {
      "id": "4f5f43e9-43b8-4904-8180-5fea9c9d86c6",
      "name": "When clicking 'Execute workflow'",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [
        0,
        300
      ],
      "parameters": {}
    },
    {
      "id": "20e945ed-1c1b-4c8e-b6c0-431112f0434a",
      "name": "Get 0_Config",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        220,
        300
      ],
      "parameters": {
        "documentId": {
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "mode": "list",
          "__rl": true,
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "operation": "read",
        "sheetName": {
          "mode": "name",
          "__rl": true,
          "value": "0_Config"
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "ad6f97a4-fc3e-47b8-a5c8-cafb60aa2a98",
      "name": "Parse Config",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        440,
        300
      ],
      "parameters": {
        "jsCode": "const rows = $input.all().map(i => i.json);\nconst cfg = {};\nfor (const r of rows) {\n  const k = String(r.key ?? r.chiave ?? r.Key ?? r.param ?? r.parameter ?? Object.values(r)[0] ?? '').trim();\n  const v = r.value ?? r.valore ?? r.Value ?? Object.values(r)[1] ?? '';\n  if (k) cfg[k] = String(v).trim();\n}\nreturn [{\n  json: {\n    page_id: cfg.page_id || cfg.META_PAGE_ID || 'TUO_META_PAGE_ID',\n    ig_user_id: cfg.ig_user_id || cfg.META_IG_USER_ID || 'TUO_META_IG_USER_ID',\n    raw_config: cfg,\n  }\n}];"
      }
    },
    {
      "id": "d95c7e9f-179f-4006-a4dd-fdf43d965abd",
      "name": "Get Published Posts",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "alwaysOutputData": true,
      "position": [
        680,
        120
      ],
      "parameters": {
        "documentId": {
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "mode": "list",
          "__rl": true,
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "operation": "read",
        "options": {},
        "sheetName": {
          "mode": "name",
          "__rl": true,
          "value": "1_Calendario"
        },
        "filtersUI": {
          "values": [
            {
              "lookupValue": "PUBLISHED",
              "lookupColumn": "status"
            }
          ]
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "2640b0e5-7ba0-4ae0-8578-666e5b4eeee9",
      "name": "Has Published Posts",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        900,
        120
      ],
      "parameters": {
        "conditions": {
          "conditions": [
            {
              "rightValue": "",
              "leftValue": "={{ $json.post_id }}",
              "id": "a30382bc-39b1-4f30-abb2-f5f5503da83a",
              "operator": {
                "type": "string",
                "operation": "notEmpty",
                "singleValue": true
              }
            }
          ],
          "options": {
            "caseSensitive": true,
            "version": 2,
            "typeValidation": "loose",
            "leftValue": ""
          },
          "combinator": "and"
        },
        "options": {}
      }
    },
    {
      "id": "87d75734-21a4-4b71-8a54-7446b93dfe14",
      "name": "Has IG Media ID",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        1140,
        0
      ],
      "parameters": {
        "conditions": {
          "conditions": [
            {
              "rightValue": "",
              "leftValue": "={{ $json.ig_media_id }}",
              "id": "f4f02a4a-2d86-413a-8f42-243183ad61af",
              "operator": {
                "type": "string",
                "operation": "notEmpty",
                "singleValue": true
              }
            }
          ],
          "options": {
            "caseSensitive": true,
            "version": 2,
            "typeValidation": "loose",
            "leftValue": ""
          },
          "combinator": "and"
        },
        "options": {}
      }
    },
    {
      "id": "420f183d-6a07-444b-b8f7-ba66b5e9dd06",
      "name": "IG Media Base (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1360,
        0
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $json.ig_media_id }}?fields=id,media_type,media_product_type,timestamp,like_count,comments_count,permalink",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "e74a7fa1-0fe9-413f-ade9-774d43c8a821",
      "name": "IG Media Insights (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        1580,
        0
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v27.0/{{ $('Has IG Media ID').item.json.ig_media_id }}/insights?metric=views,reach,likes,comments,shares,saved,total_interactions",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "019b0736-1254-4f56-8008-200d635cddc3",
      "name": "Is Video/Reel",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        1800,
        0
      ],
      "parameters": {
        "conditions": {
          "conditions": [
            {
              "rightValue": "REELS",
              "leftValue": "={{ $('IG Media Base (GET)').item.json.media_product_type }}",
              "id": "81cd7f65-14fe-42ff-a39d-e4b8dc33fd95",
              "operator": {
                "operation": "equals",
                "type": "string"
              }
            },
            {
              "rightValue": "VIDEO",
              "leftValue": "={{ $('IG Media Base (GET)').item.json.media_type }}",
              "id": "dfa58513-277e-46e1-a9fc-bf4cd222c11e",
              "operator": {
                "operation": "equals",
                "type": "string"
              }
            }
          ],
          "options": {
            "caseSensitive": false,
            "version": 2,
            "typeValidation": "loose",
            "leftValue": ""
          },
          "combinator": "or"
        },
        "options": {}
      }
    },
    {
      "id": "f6fc0d85-bbe5-471b-befa-40f486f7b549",
      "name": "IG Reel Insights (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        2020,
        -60
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $('Has IG Media ID').item.json.ig_media_id }}/insights?metric=ig_reels_avg_watch_time,ig_reels_video_view_total_time",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "54a7e6a1-04ff-4c0a-8764-4f72aa9f002d",
      "name": "Normalize Post Metrics (IG)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2260,
        0
      ],
      "parameters": {
        "jsCode": "const collectedAt = $now.setZone('Europe/Rome').toISO();\nconst post = $('Has IG Media ID').item.json || {};\nconst base = $('IG Media Base (GET)').item.json || {};\nconst insRaw = (() => { try { return $('IG Media Insights (GET)').item.json.data || []; } catch { return []; } })();\nconst vidRaw = (() => { try { return $('IG Reel Insights (GET)').item.json.data || []; } catch { return []; } })();\n\nconst m = {};\nfor (const row of [...insRaw, ...vidRaw]) {\n  m[row.name] = row.values?.[0]?.value ?? 0;\n}\n\nconst reach = Number(m.reach || 0);\nconst views = Number(m.views || 0);\nconst likes = Number(m.likes ?? base.like_count ?? 0);\nconst comments = Number(m.comments ?? base.comments_count ?? 0);\nconst shares = Number(m.shares || 0);\nconst saved = Number(m.saved || 0);\nconst totalInteractions = Number(m.total_interactions ?? (likes + comments + shares + saved));\nconst avgWatchMs = Number(m.ig_reels_avg_watch_time || 0);\nconst totalWatchMs = Number(m.ig_reels_video_view_total_time || 0);\nconst durMs = Number(post.duration_sec || 0) * 1000;\n\nconst safePct = (num, den) => den > 0 ? Number((num / den).toFixed(4)) : 0;\n\nreturn {\n  json: {\n    log_id: `LOG_IG_${post.post_id}_${Date.now()}`,\n    post_id: post.post_id || '',\n    platform: 'IG',\n    snapshot_window: 'lifetime',\n    collected_at: collectedAt,\n    reach,\n    views,\n    likes,\n    comments,\n    shares,\n    saved,\n    total_interactions: totalInteractions,\n    avg_watch_time_ms: avgWatchMs,\n    total_watch_time_ms: totalWatchMs,\n    video_10s_views: 0,\n    video_complete_views: 0,\n    post_clicks: 0,\n    engagement_rate: safePct(totalInteractions, reach),\n    save_rate: safePct(saved, reach),\n    share_rate: safePct(shares, reach),\n    watch_time_pct: safePct(avgWatchMs, durMs),\n    profile_visits: Number(m.profile_visits || 0),\n    follows_from_post: Number(m.follows || 0),\n  }\n};",
        "mode": "runOnceForEachItem"
      }
    },
    {
      "id": "6fdb2eb5-13f8-4171-8616-c858f2e442ce",
      "name": "Append 2_Metrics_Log (IG)",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        2480,
        0
      ],
      "parameters": {
        "columns": {
          "mappingMode": "autoMapInputData",
          "schema": [],
          "attemptToConvertTypes": false,
          "convertFieldsToString": false,
          "matchingColumns": []
        },
        "documentId": {
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "mode": "list",
          "__rl": true,
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "operation": "append",
        "sheetName": {
          "mode": "name",
          "__rl": true,
          "value": "2_Metrics_Log"
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "3810c781-733c-40f7-a2de-b4bd11d5ef77",
      "name": "Has FB Post ID",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        1140,
        220
      ],
      "parameters": {
        "conditions": {
          "conditions": [
            {
              "rightValue": "",
              "leftValue": "={{ $json.fb_post_id }}",
              "id": "aef44ea1-b55d-4c73-a195-0dd2b1e6a471",
              "operator": {
                "type": "string",
                "operation": "notEmpty",
                "singleValue": true
              }
            }
          ],
          "options": {
            "caseSensitive": true,
            "version": 2,
            "typeValidation": "loose",
            "leftValue": ""
          },
          "combinator": "and"
        },
        "options": {}
      }
    },
    {
      "id": "aa66dc71-6e9c-4c74-b9b9-cdbb29fd1e94",
      "name": "FB Post Base (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1360,
        220
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $json.fb_post_id }}?fields=id,created_time,shares,reactions.summary(total_count),comments.summary(total_count)",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "a6fe9bd8-d3aa-4e9e-a14f-a25f8866683a",
      "name": "FB Post Insights (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        1580,
        220
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $('Has FB Post ID').item.json.fb_post_id }}/insights?metric=post_impressions_unique,post_clicks",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "0c1cf566-8a3c-468d-86f0-394db784c8d9",
      "name": "Has FB Video ID",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        1800,
        220
      ],
      "parameters": {
        "conditions": {
          "conditions": [
            {
              "rightValue": "",
              "leftValue": "={{ $('Has FB Post ID').item.json.fb_video_id }}",
              "id": "1c812c8f-0efd-4ff6-9bb0-b7fc7b7d92ce",
              "operator": {
                "type": "string",
                "operation": "notEmpty",
                "singleValue": true
              }
            }
          ],
          "options": {
            "caseSensitive": true,
            "version": 2,
            "typeValidation": "loose",
            "leftValue": ""
          },
          "combinator": "and"
        },
        "options": {}
      }
    },
    {
      "id": "9a09e70b-b2b9-49a1-8469-42d82db34ce8",
      "name": "FB Video Insights (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        2020,
        180
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v27.0/{{ $('Has FB Post ID').item.json.fb_video_id }}/video_insights?metric=fb_reels_total_plays,total_video_avg_time_watched,total_video_view_total_time,total_video_10s_views,total_video_complete_views",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "7e124130-ff24-4647-a7c4-e8c2550e03de",
      "name": "Normalize Post Metrics (FB)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2260,
        220
      ],
      "parameters": {
        "jsCode": "const collectedAt = $now.setZone('Europe/Rome').toISO();\nconst post = $('Has FB Post ID').item.json || {};\nconst base = $('FB Post Base (GET)').item.json || {};\nconst insRaw = (() => { try { return $('FB Post Insights (GET)').item.json.data || []; } catch { return []; } })();\nconst vidRaw = (() => { try { return $('FB Video Insights (GET)').item.json.data || []; } catch { return []; } })();\n\nconst m = {};\nfor (const row of [...insRaw, ...vidRaw]) {\n  m[row.name] = row.values?.[0]?.value ?? 0;\n}\n\nconst views = Number(m.fb_reels_total_plays || m.total_video_views || m.total_video_complete_views || 0);\nconst reach = Number(m.post_impressions_unique || views || 0);\nconst postClicks = Number(m.post_clicks || 0);\nconst likes = Number(base.reactions?.summary?.total_count || 0);\nconst comments = Number(base.comments?.summary?.total_count || 0);\nconst shares = Number(base.shares?.count || 0);\nconst totalInteractions = likes + comments + shares;\nconst avgWatchMs = Number(m.total_video_avg_time_watched || 0);\nconst totalWatchMs = Number(m.total_video_view_total_time || 0);\nconst durMs = Number(post.duration_sec || 0) * 1000;\n\nconst safePct = (num, den) => den > 0 ? Number((num / den).toFixed(4)) : 0;\n\nreturn {\n  json: {\n    log_id: `LOG_FB_${post.post_id}_${Date.now()}`,\n    post_id: post.post_id || '',\n    platform: 'FB',\n    snapshot_window: 'lifetime',\n    collected_at: collectedAt,\n    reach,\n    views,\n    likes,\n    comments,\n    shares,\n    saved: 0,\n    total_interactions: totalInteractions,\n    avg_watch_time_ms: avgWatchMs,\n    total_watch_time_ms: totalWatchMs,\n    video_10s_views: Number(m.total_video_10s_views || 0),\n    video_complete_views: Number(m.total_video_complete_views || 0),\n    post_clicks: postClicks,\n    engagement_rate: safePct(totalInteractions, reach),\n    save_rate: 0,\n    share_rate: safePct(shares, reach),\n    watch_time_pct: safePct(avgWatchMs, durMs),\n    profile_visits: 0,\n    follows_from_post: 0,\n  }\n};",
        "mode": "runOnceForEachItem"
      }
    },
    {
      "id": "54abd3ad-a07e-4cc1-9257-307d6d896a62",
      "name": "Append 2_Metrics_Log (FB)",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        2480,
        220
      ],
      "parameters": {
        "columns": {
          "mappingMode": "autoMapInputData",
          "schema": [],
          "attemptToConvertTypes": false,
          "convertFieldsToString": false,
          "matchingColumns": []
        },
        "documentId": {
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "mode": "list",
          "__rl": true,
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "operation": "append",
        "sheetName": {
          "mode": "name",
          "__rl": true,
          "value": "2_Metrics_Log"
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "b6abd17c-e7d6-496d-ab52-c8cf81c3a926",
      "name": "Get Previous Audit",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "alwaysOutputData": true,
      "position": [
        680,
        520
      ],
      "parameters": {
        "documentId": {
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "mode": "list",
          "__rl": true,
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "operation": "read",
        "sheetName": {
          "mode": "name",
          "__rl": true,
          "value": "3_Audience_Audit"
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "c9930b45-5223-47f0-8b2e-89ceb3a6bbf3",
      "name": "IG Profile (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1080,
        520
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $('Parse Config').first().json.ig_user_id }}?fields=followers_count,media_count",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "b4d6a67f-8a83-4f03-b6f1-745f5724d207",
      "name": "IG Online Followers (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        1300,
        520
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $('Parse Config').first().json.ig_user_id }}/insights?metric=online_followers&period=lifetime",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "981d2859-1a4e-47bb-a2d2-a92bba571531",
      "name": "IG Demo City (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        1520,
        520
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $('Parse Config').first().json.ig_user_id }}/insights?metric=follower_demographics&period=lifetime&metric_type=total_value&breakdown=city",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "f48de0bc-8cfa-400f-bbbd-f31fd3fedd84",
      "name": "IG Demo Country (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        1740,
        520
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $('Parse Config').first().json.ig_user_id }}/insights?metric=follower_demographics&period=lifetime&metric_type=total_value&breakdown=country",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "151ff414-c340-4fb8-b28a-6c619b372759",
      "name": "IG Demo AgeGender (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        1960,
        520
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $('Parse Config').first().json.ig_user_id }}/insights?metric=follower_demographics&period=lifetime&metric_type=total_value&breakdown=age,gender",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "016c5640-1ca9-4e80-9c41-755cbfebf138",
      "name": "FB Page Profile (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        2180,
        520
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $('Parse Config').first().json.page_id }}?fields=followers_count,fan_count",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "ca861ccc-544a-492b-9bb6-dd58b650e12a",
      "name": "FB Page Insights (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        2400,
        520
      ],
      "parameters": {
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "method": "GET",
        "url": "=https://graph.facebook.com/v21.0/{{ $('Parse Config').first().json.page_id }}/insights?metric=page_follows_city,page_follows_country&period=day",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "bbb8a123-65ab-4fc4-9e67-d806cd71f47e",
      "name": "Build Audience Audit Rows",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2620,
        520
      ],
      "parameters": {
        "jsCode": "const nowDate = new Date();\nconst collectedAt = $now.setZone('Europe/Rome').toISO();\nconst stamp = nowDate.getTime();\n\nconst prevAudit = $('Extract Last Followers').first().json || {};\nconst prevIg = prevAudit.prev_ig_followers ?? null;\nconst prevFb = prevAudit.prev_fb_followers ?? null;\n\nfunction topEntries(obj, n = 5) {\n  if (!obj || typeof obj !== 'object') return [];\n  return Object.entries(obj)\n    .map(([k, v]) => [k, Number(v || 0)])\n    .filter(([, v]) => !Number.isNaN(v))\n    .sort((a, b) => b[1] - a[1])\n    .slice(0, n)\n    .map(([k, v]) => `${k} (${v})`);\n}\n\nfunction laToRomeOffsetHours() {\n  const laHour = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: '2-digit', hour12: false }).format(nowDate));\n  const romeHour = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Rome', hour: '2-digit', hour12: false }).format(nowDate));\n  let diff = romeHour - laHour;\n  if (diff < 0) diff += 24;\n  return diff;\n}\n\nfunction extractBreakdown(res) {\n  try {\n    const data = res?.data || [];\n    const results = data[0]?.total_value?.breakdowns?.[0]?.results || [];\n    const out = {};\n    for (const r of results) {\n      const label = (r.dimension_values || []).join(' ');\n      out[label] = Number(r.value || 0);\n    }\n    return out;\n  } catch {\n    return {};\n  }\n}\n\n// --- IG ---\nconst igProfile = (() => { try { return $('IG Profile (GET)').first().json || {}; } catch { return {}; } })();\nconst igOnlineRaw = (() => { try { return $('IG Online Followers (GET)').first().json?.data?.[0]?.values?.[0]?.value || {}; } catch { return {}; } })();\nconst igCities = extractBreakdown((() => { try { return $('IG Demo City (GET)').first().json; } catch { return {}; } })());\nconst igCountries = extractBreakdown((() => { try { return $('IG Demo Country (GET)').first().json; } catch { return {}; } })());\nconst igAgeGender = extractBreakdown((() => { try { return $('IG Demo AgeGender (GET)').first().json; } catch { return {}; } })());\n\nconst offsetH = laToRomeOffsetHours();\nconst onlineRome = {};\nfor (const [hStr, count] of Object.entries(igOnlineRaw || {})) {\n  const h = Number(hStr);\n  if (!Number.isNaN(h)) {\n    const romeH = (h + offsetH) % 24;\n    const key = `${String(romeH).padStart(2, '0')}:00`;\n    onlineRome[key] = Number(count || 0);\n  }\n}\nconst peakHoursRome = Object.entries(onlineRome)\n  .sort((a, b) => b[1] - a[1])\n  .slice(0, 3)\n  .map(([k]) => k)\n  .join(', ');\n\nconst igFollowers = Number(igProfile.followers_count || 0);\nconst igDelta = prevIg === null ? 0 : igFollowers - Number(prevIg);\n\n// --- FB ---\nconst fbProfile = (() => { try { return $('FB Page Profile (GET)').first().json || {}; } catch { return {}; } })();\nconst fbInsightsRaw = (() => { try { return $('FB Page Insights (GET)').first().json?.data || []; } catch { return []; } })();\nconst fbCityObj = fbInsightsRaw.find(x => x.name === 'page_follows_city')?.values?.slice(-1)[0]?.value || {};\nconst fbCountryObj = fbInsightsRaw.find(x => x.name === 'page_follows_country')?.values?.slice(-1)[0]?.value || {};\n\nconst fbFollowers = Number(fbProfile.followers_count ?? fbProfile.fan_count ?? 0);\nconst fbDelta = prevFb === null ? 0 : fbFollowers - Number(prevFb);\n\nreturn [\n  {\n    json: {\n      audit_id: `AUD_IG_${stamp}`,\n      collected_at: collectedAt,\n      platform: 'IG',\n      followers_total: igFollowers,\n      followers_delta: igDelta,\n      peak_hours_rome: peakHoursRome,\n      top_cities: topEntries(igCities, 5).join(' | '),\n      top_countries: topEntries(igCountries, 5).join(' | '),\n      top_age_gender: topEntries(igAgeGender, 5).join(' | '),\n      online_hours_json: JSON.stringify(onlineRome),\n      demographics_json: JSON.stringify({ city: igCities, country: igCountries, age_gender: igAgeGender }),\n    }\n  },\n  {\n    json: {\n      audit_id: `AUD_FB_${stamp}`,\n      collected_at: collectedAt,\n      platform: 'FB',\n      followers_total: fbFollowers,\n      followers_delta: fbDelta,\n      peak_hours_rome: '',\n      top_cities: topEntries(fbCityObj, 5).join(' | '),\n      top_countries: topEntries(fbCountryObj, 5).join(' | '),\n      top_age_gender: '',\n      online_hours_json: '{}',\n      demographics_json: JSON.stringify({ city: fbCityObj, country: fbCountryObj }),\n    }\n  }\n];",
        "mode": "runOnceForAllItems"
      }
    },
    {
      "id": "e1ee075f-fa93-4d11-8722-3038449c556c",
      "name": "Append 3_Audience_Audit",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "position": [
        2840,
        520
      ],
      "parameters": {
        "columns": {
          "mappingMode": "autoMapInputData",
          "schema": [],
          "attemptToConvertTypes": false,
          "convertFieldsToString": false,
          "matchingColumns": []
        },
        "documentId": {
          "cachedResultName": "MarketingLab_Meta_DB",
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "mode": "list",
          "__rl": true,
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "operation": "append",
        "sheetName": {
          "mode": "name",
          "__rl": true,
          "value": "3_Audience_Audit"
        },
        "options": {}
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "b67e6c8d-6df1-41e1-809e-3ef800efb07d",
      "name": "Extract Last Followers",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        860,
        520
      ],
      "parameters": {
        "jsCode": "const rows = $input.all().map(i => i.json || {});\nlet prevIg = null;\nlet prevFb = null;\nfor (const r of rows) {\n  const plat = String(r.platform || '').toUpperCase().trim();\n  const val = r.followers_total;\n  if (val === '' || val === null || val === undefined) continue;\n  const num = Number(val);\n  if (Number.isNaN(num)) continue;\n  if (plat === 'IG') prevIg = num;\n  if (plat === 'FB') prevFb = num;\n}\nreturn [{\n  json: {\n    prev_ig_followers: prevIg,\n    prev_fb_followers: prevFb,\n  }\n}];",
        "mode": "runOnceForAllItems"
      }
    }
  ],
  "connections": {
    "IG Media Insights (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Is Video/Reel"
          }
        ]
      ]
    },
    "IG Demo AgeGender (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "FB Page Profile (GET)"
          }
        ]
      ]
    },
    "Normalize Post Metrics (FB)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Append 2_Metrics_Log (FB)"
          }
        ]
      ]
    },
    "Get Previous Audit": {
      "main": [
        [
          {
            "index": 0,
            "node": "Extract Last Followers",
            "type": "main"
          }
        ]
      ]
    },
    "FB Video Insights (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Normalize Post Metrics (FB)"
          }
        ]
      ]
    },
    "FB Post Insights (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Has FB Video ID"
          }
        ]
      ]
    },
    "When clicking 'Execute workflow'": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Get 0_Config"
          }
        ]
      ]
    },
    "Parse Config": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Get Published Posts"
          },
          {
            "type": "main",
            "index": 0,
            "node": "Get Previous Audit"
          }
        ]
      ]
    },
    "IG Demo City (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "IG Demo Country (GET)"
          }
        ]
      ]
    },
    "Has Published Posts": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Has IG Media ID"
          },
          {
            "type": "main",
            "index": 0,
            "node": "Has FB Post ID"
          }
        ],
        []
      ]
    },
    "FB Page Profile (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "FB Page Insights (GET)"
          }
        ]
      ]
    },
    "Has FB Post ID": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "FB Post Base (GET)"
          }
        ],
        []
      ]
    },
    "Has FB Video ID": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "FB Video Insights (GET)"
          }
        ],
        [
          {
            "type": "main",
            "index": 0,
            "node": "Normalize Post Metrics (FB)"
          }
        ]
      ]
    },
    "IG Reel Insights (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Normalize Post Metrics (IG)"
          }
        ]
      ]
    },
    "Get 0_Config": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Parse Config"
          }
        ]
      ]
    },
    "Is Video/Reel": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "IG Reel Insights (GET)"
          }
        ],
        [
          {
            "type": "main",
            "index": 0,
            "node": "Normalize Post Metrics (IG)"
          }
        ]
      ]
    },
    "IG Media Base (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "IG Media Insights (GET)"
          }
        ]
      ]
    },
    "IG Profile (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "IG Online Followers (GET)"
          }
        ]
      ]
    },
    "Normalize Post Metrics (IG)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Append 2_Metrics_Log (IG)"
          }
        ]
      ]
    },
    "Get Published Posts": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Has Published Posts"
          }
        ]
      ]
    },
    "IG Online Followers (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "IG Demo City (GET)"
          }
        ]
      ]
    },
    "IG Demo Country (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "IG Demo AgeGender (GET)"
          }
        ]
      ]
    },
    "Build Audience Audit Rows": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Append 3_Audience_Audit"
          }
        ]
      ]
    },
    "FB Post Base (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "FB Post Insights (GET)"
          }
        ]
      ]
    },
    "FB Page Insights (GET)": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "Build Audience Audit Rows"
          }
        ]
      ]
    },
    "Has IG Media ID": {
      "main": [
        [
          {
            "type": "main",
            "index": 0,
            "node": "IG Media Base (GET)"
          }
        ],
        []
      ]
    },
    "Extract Last Followers": {
      "main": [
        [
          {
            "index": 0,
            "node": "IG Profile (GET)",
            "type": "main"
          }
        ]
      ]
    }
  },
  "settings": {
    "timezone": "Europe/Rome",
    "executionOrder": "v1"
  }
}
```

---

## 4. `Modulo18_Meta_Weekly_AI_Report`

**Cosa fa:** WF #3 Weekly AI Report: legge calendario, metriche e audience, chiede a Gemini 3 azioni operative e invia il riepilogo settimanale su Telegram.

**Nodi inclusi (8):** `Manual Trigger` (manualTrigger) → `Schedule (Lun 09:00)` (scheduleTrigger) → `Get 1_Calendario` (googleSheets) → `Get 2_Metrics_Log` (googleSheets) → `Get 3_Audience_Audit` (googleSheets) → `Aggregate Weekly Data` (code) → `Gemini Weekly Coach` (googleGemini) → `Send Weekly Telegram Report` (telegram)

```json
{
  "name": "Modulo18_Meta_Weekly_AI_Report",
  "nodes": [
    {
      "id": "99f231f4-2c6c-4b7e-887f-2fcfea46c40c",
      "name": "Manual Trigger",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [
        0,
        220
      ],
      "parameters": {}
    },
    {
      "id": "7ed3d18f-ed3f-44b4-a181-349daeb5f7cb",
      "name": "Schedule (Lun 09:00)",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.2,
      "position": [
        0,
        380
      ],
      "parameters": {
        "rule": {
          "interval": [
            {
              "triggerAtHour": 9,
              "triggerAtMinute": 0,
              "field": "weeks",
              "triggerAtDay": [
                1
              ]
            }
          ]
        }
      }
    },
    {
      "id": "4ab5da29-a528-4a95-9ed3-842248137829",
      "name": "Get 1_Calendario",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "alwaysOutputData": true,
      "position": [
        240,
        300
      ],
      "parameters": {
        "operation": "read",
        "sheetName": {
          "value": "1_Calendario",
          "__rl": true,
          "mode": "name"
        },
        "options": {},
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "__rl": true,
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB"
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "aeb1dc17-e719-4ad3-8a06-66c7b6b2f0c8",
      "name": "Get 2_Metrics_Log",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "executeOnce": true,
      "alwaysOutputData": true,
      "position": [
        460,
        300
      ],
      "parameters": {
        "operation": "read",
        "sheetName": {
          "value": "2_Metrics_Log",
          "__rl": true,
          "mode": "name"
        },
        "options": {},
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "__rl": true,
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB"
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "c3f5c9c9-7e0f-49b5-adf6-611ddc53f4dd",
      "name": "Get 3_Audience_Audit",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "executeOnce": true,
      "alwaysOutputData": true,
      "position": [
        680,
        300
      ],
      "parameters": {
        "operation": "read",
        "sheetName": {
          "value": "3_Audience_Audit",
          "__rl": true,
          "mode": "name"
        },
        "options": {},
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "__rl": true,
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB"
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "8f98f4fa-2d83-4fb8-b8df-48477ec1dd2c",
      "name": "Aggregate Weekly Data",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        900,
        300
      ],
      "parameters": {
        "jsCode": "const cal = $('Get 1_Calendario').all().map(i => i.json).filter(r => r && r.post_id);\nconst metrics = $('Get 2_Metrics_Log').all().map(i => i.json).filter(r => r && r.post_id);\nconst audits = $('Get 3_Audience_Audit').all().map(i => i.json).filter(r => r && r.platform);\n\nconst counts = { DRAFT: 0, EDITING: 0, APPROVED: 0, SCHEDULED: 0, PUBLISHED: 0, REJECTED: 0 };\nconst byId = {};\nfor (const p of cal) {\n  const st = String(p.status || 'DRAFT').toUpperCase();\n  counts[st] = (counts[st] || 0) + 1;\n  byId[p.post_id] = p;\n}\n\n// Ultima metrica per (post_id, platform)\nconst latestMetricByPost = {};\nfor (const m of metrics) {\n  const key = `${m.post_id}__${String(m.platform || '').toUpperCase()}`;\n  latestMetricByPost[key] = m;\n}\nconst metricList = Object.values(latestMetricByPost);\n\n// Aggrega per post per la tabella\nconst postsTable = cal.map(p => {\n  const mIg = latestMetricByPost[`${p.post_id}__IG`] || null;\n  const mFb = latestMetricByPost[`${p.post_id}__FB`] || null;\n  const views = Number(mIg?.views || 0) + Number(mFb?.views || 0);\n  const reach = Number(mIg?.reach || 0) + Number(mFb?.reach || 0);\n  const interactions = Number(mIg?.total_interactions || 0) + Number(mFb?.total_interactions || 0);\n  const er = reach > 0 ? Number(((interactions / reach) * 100).toFixed(2)) : null;\n  return {\n    post_id: p.post_id,\n    status: String(p.status || 'DRAFT').toUpperCase(),\n    channel: p.channel || '—',\n    format: p.format || '—',\n    publish_at: p.publish_at || '',\n    pillar: p.pillar || '',\n    hook_type: p.hook_type || '',\n    views,\n    reach,\n    interactions,\n    engagement_rate_pct: er,\n    ig_views: mIg ? Number(mIg.views || 0) : null,\n    fb_views: mFb ? Number(mFb.views || 0) : null,\n  };\n});\n\n// Ultimo audit IG e FB\nfunction lastAudit(plat) {\n  const list = audits.filter(a => String(a.platform || '').toUpperCase() === plat);\n  return list.length ? list[list.length - 1] : null;\n}\nconst audIg = lastAudit('IG');\nconst audFb = lastAudit('FB');\n\nconst totalViews = metricList.reduce((s, m) => s + Number(m.views || 0), 0);\nconst totalReach = metricList.reduce((s, m) => s + Number(m.reach || 0), 0);\nconst totalInter = metricList.reduce((s, m) => s + Number(m.total_interactions || 0), 0);\n\nconst toPublish = (counts.APPROVED || 0) + (counts.SCHEDULED || 0);\nconst generatedAt = $now.setZone('Europe/Rome').toISO();\n\nconst summaryObj = {\n  generated_at: generatedAt,\n  source: 'n8n_live_webhook',\n  counts,\n  total_posts: cal.length,\n  to_publish_count: toPublish,\n  published_count: counts.PUBLISHED || 0,\n  total_views: totalViews,\n  total_reach: totalReach,\n  total_interactions: totalInter,\n  audience: {\n    ig: audIg ? {\n      followers_total: Number(audIg.followers_total || 0),\n      followers_delta: Number(audIg.followers_delta || 0),\n      peak_hours_rome: audIg.peak_hours_rome || '',\n      top_cities: audIg.top_cities || '',\n      top_age_gender: audIg.top_age_gender || '',\n      audit_id: audIg.audit_id || '',\n    } : null,\n    fb: audFb ? {\n      followers_total: Number(audFb.followers_total || 0),\n      followers_delta: Number(audFb.followers_delta || 0),\n      peak_hours_rome: audFb.peak_hours_rome || '',\n      top_cities: audFb.top_cities || '',\n      top_countries: audFb.top_countries || '',\n      audit_id: audFb.audit_id || '',\n    } : null,\n  },\n  posts: postsTable,\n};\n\nreturn [{\n  json: {\n    ...summaryObj,\n    ai_brief_json: JSON.stringify({\n      counts,\n      to_publish: toPublish,\n      totals: { views: totalViews, reach: totalReach, interactions: totalInter },\n      audience: summaryObj.audience,\n      posts_with_metrics: postsTable.filter(p => p.status === 'PUBLISHED' || p.views > 0),\n    }),\n  }\n}];",
        "mode": "runOnceForAllItems"
      }
    },
    {
      "id": "4e7cc023-1952-48e6-8c20-581e1d593dbd",
      "name": "Gemini Weekly Coach",
      "type": "@n8n/n8n-nodes-langchain.googleGemini",
      "typeVersion": 1.2,
      "position": [
        1120,
        300
      ],
      "parameters": {
        "messages": {
          "values": [
            {
              "content": "=Sei un consulente di social media analytics per Facebook e Instagram.\nData report (Europe/Rome): {{ $now.setZone('Europe/Rome').toFormat('dd/MM/yyyy HH:mm') }}.\n\nAnalizza questi dati reali e di laboratorio estratti da Google Sheets (1_Calendario, 2_Metrics_Log, 3_Audience_Audit):\n{{ $json.ai_brief_json }}\n\nScrivi un riepilogo settimanale sintetico e pronto per Telegram (in italiano, testo pulito senza markdown complesso, max 1200 caratteri) con:\n1. Stato della coda editoriale (quanti post pubblicati, quanti pronti da pubblicare, bozze).\n2. Andamento follower & orari migliori (IG e FB).\n3. Cosa ha funzionato meglio finora (formato, canale, pillar/hook, views/reach).\n4. 3 azioni concrete per la prossima settimana."
            }
          ]
        },
        "modelId": {
          "value": "models/gemini-3-flash-preview",
          "__rl": true,
          "mode": "list",
          "cachedResultName": "Gemini 3 Flash Preview"
        },
        "jsonOutput": false,
        "builtInTools": {},
        "options": {}
      },
      "credentials": {
        "googlePalmApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Gemini(PaLM) Api account 2"
        }
      }
    },
    {
      "id": "9048a595-29d4-4111-9e0d-edf5f308a050",
      "name": "Send Weekly Telegram Report",
      "webhookId": "d2948283-3ef5-4fc9-814b-1634965200ac",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1380,
        300
      ],
      "parameters": {
        "additionalFields": {
          "appendAttribution": false
        },
        "text": "=📊 Report Settimanale AI — Modulo 18\n\n{{ $json.content.parts[0].text }}",
        "chatId": "TUO_TELEGRAM_CHAT_ID"
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      }
    }
  ],
  "connections": {
    "Gemini Weekly Coach": {
      "main": [
        [
          {
            "index": 0,
            "node": "Send Weekly Telegram Report",
            "type": "main"
          }
        ]
      ]
    },
    "Manual Trigger": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get 1_Calendario",
            "type": "main"
          }
        ]
      ]
    },
    "Aggregate Weekly Data": {
      "main": [
        [
          {
            "index": 0,
            "node": "Gemini Weekly Coach",
            "type": "main"
          }
        ]
      ]
    },
    "Schedule (Lun 09:00)": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get 1_Calendario",
            "type": "main"
          }
        ]
      ]
    },
    "Get 2_Metrics_Log": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get 3_Audience_Audit",
            "type": "main"
          }
        ]
      ]
    },
    "Get 1_Calendario": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get 2_Metrics_Log",
            "type": "main"
          }
        ]
      ]
    },
    "Get 3_Audience_Audit": {
      "main": [
        [
          {
            "index": 0,
            "node": "Aggregate Weekly Data",
            "type": "main"
          }
        ]
      ]
    }
  },
  "settings": {
    "timezone": "Europe/Rome",
    "executionOrder": "v1"
  }
}
```

---

## 5. `Modulo18_Dashboard_Stats_Webhook (GET)`

**Cosa fa:** WF #3b Dashboard Webhook GET (CORS *): alimenta la dashboard web del Modulo 18 con KPI, stato coda e timeline follower.

**Nodi inclusi (6):** `Webhook GET` (webhook) → `Get 1_Calendario` (googleSheets) → `Get 2_Metrics_Log` (googleSheets) → `Get 3_Audience_Audit` (googleSheets) → `Aggregate Weekly Data` (code) → `Respond to Webhook` (respondToWebhook)

```json
{
  "name": "Modulo18_Dashboard_Stats_Webhook (GET)",
  "nodes": [
    {
      "id": "89734c20-5340-4960-a2b4-6f81157236aa",
      "name": "Webhook GET",
      "webhookId": "0ac177fe-16d4-42ad-b4cf-cd0e631211e7",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [
        0,
        300
      ],
      "parameters": {
        "httpMethod": "GET",
        "path": "mod18-dashboard-stats",
        "options": {},
        "responseMode": "responseNode"
      }
    },
    {
      "id": "cab0044b-cc55-45c2-8300-cf4f364509e7",
      "name": "Get 1_Calendario",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "alwaysOutputData": true,
      "position": [
        220,
        300
      ],
      "parameters": {
        "operation": "read",
        "sheetName": {
          "value": "1_Calendario",
          "__rl": true,
          "mode": "name"
        },
        "options": {},
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "__rl": true,
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB"
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "312308a6-fee5-482d-b1b1-bfb1f981c6ec",
      "name": "Get 2_Metrics_Log",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "executeOnce": true,
      "alwaysOutputData": true,
      "position": [
        440,
        300
      ],
      "parameters": {
        "operation": "read",
        "sheetName": {
          "value": "2_Metrics_Log",
          "__rl": true,
          "mode": "name"
        },
        "options": {},
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "__rl": true,
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB"
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "39fafc80-f41a-4c68-ad52-b3ff01c82d1f",
      "name": "Get 3_Audience_Audit",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.7,
      "executeOnce": true,
      "alwaysOutputData": true,
      "position": [
        660,
        300
      ],
      "parameters": {
        "operation": "read",
        "sheetName": {
          "value": "3_Audience_Audit",
          "__rl": true,
          "mode": "name"
        },
        "options": {},
        "documentId": {
          "cachedResultUrl": "https://docs.google.com/spreadsheets/d/TUO_GOOGLE_SPREADSHEET_ID/edit?usp=drivesdk",
          "value": "TUO_GOOGLE_SPREADSHEET_ID",
          "__rl": true,
          "mode": "list",
          "cachedResultName": "MarketingLab_Meta_DB"
        }
      },
      "credentials": {
        "googleSheetsOAuth2Api": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Google Sheets account"
        }
      }
    },
    {
      "id": "06077e54-60c1-4192-a2df-6642aeda2abe",
      "name": "Aggregate Weekly Data",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        880,
        300
      ],
      "parameters": {
        "jsCode": "const cal = $('Get 1_Calendario').all().map(i => i.json).filter(r => r && r.post_id);\nconst metrics = $('Get 2_Metrics_Log').all().map(i => i.json).filter(r => r && r.post_id);\nconst audits = $('Get 3_Audience_Audit').all().map(i => i.json).filter(r => r && r.platform);\n\nconst counts = { DRAFT: 0, EDITING: 0, APPROVED: 0, SCHEDULED: 0, PUBLISHED: 0, REJECTED: 0 };\nfor (const p of cal) {\n  const st = String(p.status || 'DRAFT').toUpperCase();\n  counts[st] = (counts[st] || 0) + 1;\n}\n\nconst latestMetricByPost = {};\nfor (const m of metrics) {\n  const key = `${m.post_id}__${String(m.platform || '').toUpperCase()}`;\n  latestMetricByPost[key] = m;\n}\nconst metricList = Object.values(latestMetricByPost);\n\nconst postsTable = cal.map(p => {\n  const mIg = latestMetricByPost[`${p.post_id}__IG`] || null;\n  const mFb = latestMetricByPost[`${p.post_id}__FB`] || null;\n  const views = Number(mIg?.views || 0) + Number(mFb?.views || 0);\n  const reach = Number(mIg?.reach || 0) + Number(mFb?.reach || 0);\n  const interactions = Number(mIg?.total_interactions || 0) + Number(mFb?.total_interactions || 0);\n  const er = reach > 0 ? Number(((interactions / reach) * 100).toFixed(2)) : null;\n  return {\n    post_id: p.post_id,\n    status: String(p.status || 'DRAFT').toUpperCase(),\n    channel: p.channel || '—',\n    format: p.format || '—',\n    publish_at: p.publish_at || p.created_at || '',\n    pillar: p.pillar || '',\n    hook_type: p.hook_type || '',\n    views,\n    reach,\n    interactions,\n    engagement_rate_pct: er,\n    ig_views: mIg ? Number(mIg.views || 0) : null,\n    fb_views: mFb ? Number(mFb.views || 0) : null,\n  };\n});\n\nfunction buildHistory(plat) {\n  return audits\n    .filter(a => String(a.platform || '').toUpperCase() === plat && a.collected_at)\n    .map(a => ({\n      audit_id: a.audit_id || '',\n      collected_at: a.collected_at,\n      ts: Date.parse(a.collected_at) || 0,\n      followers: Number(a.followers_total || 0),\n      delta: Number(a.followers_delta || 0),\n      simulated: String(a.audit_id || '').includes('_SIM_'),\n    }))\n    .sort((a, b) => a.ts - b.ts);\n}\n\nconst histIg = buildHistory('IG');\nconst histFb = buildHistory('FB');\n\n// Correlazione post pubblicati -> delta follower nel periodo successivo\nconst publishedPosts = postsTable\n  .filter(p => p.status === 'PUBLISHED' && p.publish_at)\n  .sort((a, b) => (Date.parse(a.publish_at) || 0) - (Date.parse(b.publish_at) || 0));\n\nfunction computeImpact(hist, postTs, nextPostTs) {\n  if (!hist.length || !postTs) return null;\n  // Ultimo snapshot prima/al momento del post (fallback: primo snapshot disponibile)\n  const beforeList = hist.filter(h => h.ts <= postTs);\n  const startSnap = beforeList.length ? beforeList[beforeList.length - 1] : hist[0];\n  // Ultimo snapshot dopo il post (prima del post successivo se esiste)\n  const afterList = hist.filter(h => h.ts >= postTs && (!nextPostTs || h.ts <= nextPostTs));\n  const endSnap = afterList.length ? afterList[afterList.length - 1] : hist[hist.length - 1];\n  return {\n    before: startSnap.followers,\n    after: endSnap.followers,\n    delta: endSnap.followers - startSnap.followers,\n    from_date: startSnap.collected_at,\n    to_date: endSnap.collected_at,\n  };\n}\n\nconst postFollowerImpact = publishedPosts.map((p, idx) => {\n  const postTs = Date.parse(p.publish_at) || 0;\n  const nextTs = idx + 1 < publishedPosts.length ? (Date.parse(publishedPosts[idx + 1].publish_at) || 0) : null;\n  return {\n    post_id: p.post_id,\n    channel: p.channel,\n    format: p.format,\n    publish_at: p.publish_at,\n    ig: computeImpact(histIg, postTs, nextTs),\n    fb: computeImpact(histFb, postTs, nextTs),\n  };\n});\n\nfunction lastAudit(plat) {\n  const list = audits.filter(a => String(a.platform || '').toUpperCase() === plat);\n  return list.length ? list[list.length - 1] : null;\n}\nconst audIg = lastAudit('IG');\nconst audFb = lastAudit('FB');\n\nconst totalViews = metricList.reduce((s, m) => s + Number(m.views || 0), 0);\nconst totalReach = metricList.reduce((s, m) => s + Number(m.reach || 0), 0);\nconst totalInter = metricList.reduce((s, m) => s + Number(m.total_interactions || 0), 0);\n\nreturn [{\n  json: {\n    generated_at: $now.setZone('Europe/Rome').toISO(),\n    source: 'n8n_live_webhook',\n    counts,\n    total_posts: cal.length,\n    to_publish_count: (counts.APPROVED || 0) + (counts.SCHEDULED || 0),\n    published_count: counts.PUBLISHED || 0,\n    total_views: totalViews,\n    total_reach: totalReach,\n    total_interactions: totalInter,\n    audience: {\n      ig: audIg ? {\n        followers_total: Number(audIg.followers_total || 0),\n        followers_delta: Number(audIg.followers_delta || 0),\n        peak_hours_rome: audIg.peak_hours_rome || '',\n        top_cities: audIg.top_cities || '',\n        top_age_gender: audIg.top_age_gender || '',\n        audit_id: audIg.audit_id || '',\n      } : null,\n      fb: audFb ? {\n        followers_total: Number(audFb.followers_total || 0),\n        followers_delta: Number(audFb.followers_delta || 0),\n        peak_hours_rome: audFb.peak_hours_rome || '',\n        top_cities: audFb.top_cities || '',\n        top_countries: audFb.top_countries || '',\n        audit_id: audFb.audit_id || '',\n      } : null,\n    },\n    audience_history: { ig: histIg, fb: histFb },\n    post_follower_impact: postFollowerImpact,\n    posts: postsTable,\n  }\n}];",
        "mode": "runOnceForAllItems"
      }
    },
    {
      "id": "3b861463-9b86-4aac-abad-f1e9d274f1ea",
      "name": "Respond to Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [
        1100,
        300
      ],
      "parameters": {
        "options": {
          "responseHeaders": {
            "entries": [
              {
                "value": "*",
                "name": "Access-Control-Allow-Origin"
              }
            ]
          }
        },
        "respondWith": "json",
        "responseBody": "={{ $json }}"
      }
    }
  ],
  "connections": {
    "Get 2_Metrics_Log": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get 3_Audience_Audit",
            "type": "main"
          }
        ]
      ]
    },
    "Get 1_Calendario": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get 2_Metrics_Log",
            "type": "main"
          }
        ]
      ]
    },
    "Webhook GET": {
      "main": [
        [
          {
            "index": 0,
            "node": "Get 1_Calendario",
            "type": "main"
          }
        ]
      ]
    },
    "Get 3_Audience_Audit": {
      "main": [
        [
          {
            "index": 0,
            "node": "Aggregate Weekly Data",
            "type": "main"
          }
        ]
      ]
    },
    "Aggregate Weekly Data": {
      "main": [
        [
          {
            "index": 0,
            "node": "Respond to Webhook",
            "type": "main"
          }
        ]
      ]
    }
  },
  "settings": {
    "timezone": "Europe/Rome",
    "executionOrder": "v1"
  }
}
```

---
