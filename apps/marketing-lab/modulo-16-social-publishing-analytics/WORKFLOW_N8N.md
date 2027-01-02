# Modulo 16 — Social Publishing & Organic Analytics (FB + IG) — Workflow n8n (Guida & JSON Importabile)

> **Come importare in n8n in 30 secondi:**
> 1. Completa i prerequisiti API nella **[Guida Setup da Zero](../GUIDA_SETUP_DA_ZERO.md)** (e nella pagina interattiva **[Setup & Link Console](../setup-e-link/index.html)**).
> 2. Clicca **`📋 Copia`** sul blocco JSON qui sotto (tutti gli ID personali e le credenziali sono già stati sanitizzati con placeholder `TUO_...`).
> 3. Apri un workflow vuoto su **n8n** (`http://localhost:5678`), premi **`Ctrl + V`** sulla tela, collega le tue credenziali e sostituisci eventuali placeholder `TUO_...`.

- **[🔍 Cerca su Google guida aggiornata n8n per questo workflow](https://www.google.com/search?q=come%20creare%20workflow%20n8n%20pubblicare%20Instagram%20Reel%20Facebook%20Graph%20API%20insights%202027)**
- **[📄 Torna al DOC.md del modulo](./DOC.md)**

---

## 1. `Meta_publish_trigger`

**Cosa fa:** Pubblica in parallelo un Reel su Instagram (con polling FINISHED/ERROR/EXPIRED) e un video sulla Pagina Facebook, inviando conferma su Telegram.

**Nodi inclusi (12):** `1. Start` (manualTrigger) → `2. Dati Post` (set) → `3a. IG Crea Container` (httpRequest) → `3b. IG Wait` (wait) → `3c. IG Stato Container` (httpRequest) → `3d. IG Pronto` (if) → `3d2. IG Errore` (if) → `Stop and Error` (stopAndError) → `3e. IG Pubblica Reel` (httpRequest) → `4a. FB Pubblica Video` (httpRequest) → `Send a text message` (telegram) → `Send a video` (telegram)

```json
{
  "name": "Meta_publish_trigger",
  "nodes": [
    {
      "parameters": {},
      "id": "92cac616-f988-4b6f-b770-e917cc57368d",
      "name": "1. Start",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [
        0,
        0
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "b820e2f4-04aa-446b-a7e1-30d97468a30b",
              "name": "video_url",
              "value": "https://TUO_GITHUB_USERNAME.github.io/ferrantelli-dossier/assets/video/BuonaDieta.mp4",
              "type": "string"
            },
            {
              "id": "e8a44b1e-6ee2-4dcb-bad7-1119a51089b9",
              "name": "caption",
              "value": "Onestamente: da 1 a 10 quanto durerà il vostro \"a Capodanno dieta\"?  Io intanto mi porto avanti con i danni fatti tra Natale e Santo Stefano.",
              "type": "string"
            },
            {
              "id": "d5c6183a-a109-436b-baac-52ed0db21280",
              "name": "page_id",
              "value": "TUO_META_PAGE_ID",
              "type": "string"
            },
            {
              "id": "8a321f6d-ff05-47dc-910d-0367e0a836c2",
              "name": "ig_user_id",
              "value": "TUO_META_IG_USER_ID",
              "type": "string"
            }
          ]
        },
        "options": {}
      },
      "id": "bdc6368e-6202-4745-b312-d52aa27a5ad2",
      "name": "2. Dati Post",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.5,
      "position": [
        224,
        0
      ]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "=https://graph.facebook.com/v27.0/{{ $('2. Dati Post').item.json.ig_user_id }}/media",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "sendBody": true,
        "contentType": "form-urlencoded",
        "bodyParameters": {
          "parameters": [
            {
              "name": "media_type",
              "value": "REELS"
            },
            {
              "name": "video_url",
              "value": "={{ $json.video_url }}"
            },
            {
              "name": "caption",
              "value": "={{ $json.caption }}"
            },
            {
              "name": "share_to_feed",
              "value": "true"
            }
          ]
        },
        "options": {}
      },
      "id": "13d7159c-48b4-46a0-a22b-4ef24c982fe7",
      "name": "3a. IG Crea Container",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.5,
      "position": [
        368,
        -112
      ],
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "parameters": {
        "amount": 30
      },
      "id": "5aa72b9b-6792-48b4-b650-58c9da73e4af",
      "name": "3b. IG Wait",
      "webhookId": "0986967a-945b-451b-b4af-522238d30853",
      "type": "n8n-nodes-base.wait",
      "typeVersion": 1.1,
      "position": [
        544,
        -96
      ]
    },
    {
      "parameters": {
        "url": "=https://graph.facebook.com/v27.0/{{ $('3a. IG Crea Container').item.json.id }}",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "sendQuery": true,
        "queryParameters": {
          "parameters": [
            {
              "name": "fields",
              "value": "status_code,status"
            }
          ]
        },
        "options": {}
      },
      "id": "93d67857-70b5-49a0-929d-e2406cde4256",
      "name": "3c. IG Stato Container",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.5,
      "position": [
        704,
        -96
      ],
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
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
              "id": "ff16bfea-d342-4bb2-829b-50801cf5ea09",
              "leftValue": "={{ $json.status_code }}",
              "rightValue": "FINISHED",
              "operator": {
                "type": "string",
                "operation": "equals",
                "name": "filter.operator.equals"
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "674d61e7-6cd5-4228-81b3-0cc61276c8a6",
      "name": "3d. IG Pronto",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.4,
      "position": [
        880,
        -96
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
              "id": "ff16bfea-d342-4bb2-829b-50801cf5ea09",
              "leftValue": "={{ $json.status_code }}",
              "rightValue": "ERROR",
              "operator": {
                "type": "string",
                "operation": "equals",
                "name": "filter.operator.equals"
              }
            },
            {
              "rightValue": "EXPIRED",
              "operator": {
                "name": "filter.operator.equals",
                "operation": "equals",
                "type": "string"
              },
              "id": "1f5c22ff-1c7c-417a-861f-34be7cba9b60",
              "leftValue": "={{ $json.status_code }}"
            }
          ],
          "combinator": "or"
        },
        "options": {}
      },
      "id": "d806a2c5-61f4-4261-92db-3cc894099fe4",
      "name": "3d2. IG Errore",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.4,
      "position": [
        592,
        80
      ]
    },
    {
      "parameters": {
        "errorMessage": "={{ $json.status_code }} - {{ $json.status }}"
      },
      "id": "da35884c-1cbf-4179-bd04-9c2e0358078c",
      "name": "Stop and Error",
      "type": "n8n-nodes-base.stopAndError",
      "typeVersion": 1,
      "position": [
        784,
        144
      ]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "=https://graph.facebook.com/v27.0/{{ $('2. Dati Post').item.json.ig_user_id }}/media_publish",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "sendQuery": true,
        "queryParameters": {
          "parameters": [
            {
              "name": "creation_id",
              "value": "={{ $('3a. IG Crea Container').item.json.id }}"
            }
          ]
        },
        "options": {}
      },
      "id": "2c9a6fc7-8804-43dc-b7a2-428224e9f748",
      "name": "3e. IG Pubblica Reel",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.5,
      "position": [
        1104,
        -208
      ],
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      },
      "disabled": true
    },
    {
      "parameters": {
        "method": "POST",
        "url": "=https://graph-video.facebook.com/v27.0/{{ $('2. Dati Post').item.json.page_id }}/videos",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "sendQuery": true,
        "queryParameters": {
          "parameters": [
            {
              "name": "file_url",
              "value": "={{ $('2. Dati Post').item.json.video_url }}"
            },
            {
              "name": "description",
              "value": "={{ $('2. Dati Post').item.json.caption }}"
            }
          ]
        },
        "options": {}
      },
      "id": "24397b28-3231-469b-b3e1-04175cf8738f",
      "name": "4a. FB Pubblica Video",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.5,
      "position": [
        416,
        320
      ],
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "parameters": {
        "chatId": "TUO_TELEGRAM_CHAT_ID",
        "text": "=Nuovo Reel Riuscito — ID: {{ $json.id }}",
        "additionalFields": {}
      },
      "id": "729d2741-f742-4cc6-8c21-0d96c6a5e849",
      "name": "Send a text message",
      "webhookId": "f14e926b-35ce-47e3-b2d8-da54917ff2cd",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1328,
        -96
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
        "operation": "sendVideo",
        "chatId": "TUO_TELEGRAM_CHAT_ID",
        "file": "={{$('2. Dati Post').item.json.video_url}}",
        "additionalFields": {}
      },
      "id": "63ee64ee-3924-437b-affd-d2d36768cbb3",
      "name": "Send a video",
      "webhookId": "867b3533-012e-4073-aca7-8d4b5f76721b",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        640,
        320
      ],
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      }
    }
  ],
  "connections": {
    "1. Start": {
      "main": [
        [
          {
            "node": "2. Dati Post",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "2. Dati Post": {
      "main": [
        [
          {
            "node": "4a. FB Pubblica Video",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "3a. IG Crea Container": {
      "main": [
        [
          {
            "node": "3b. IG Wait",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "3b. IG Wait": {
      "main": [
        [
          {
            "node": "3c. IG Stato Container",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "3c. IG Stato Container": {
      "main": [
        [
          {
            "node": "3d. IG Pronto",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "3d. IG Pronto": {
      "main": [
        [
          {
            "node": "3e. IG Pubblica Reel",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "3d2. IG Errore",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "3d2. IG Errore": {
      "main": [
        [
          {
            "node": "Stop and Error",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "3b. IG Wait",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "3e. IG Pubblica Reel": {
      "main": [
        [
          {
            "node": "Send a text message",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "4a. FB Pubblica Video": {
      "main": [
        [
          {
            "node": "Send a video",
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

## 2. `Modulo 16 - Post Stats Monitor (IG + FB)`

**Cosa fa:** Legge periodicamente le metriche organiche reali (like, commenti, share, views) dai post pubblicati su FB e IG e invia il report su Telegram.

**Nodi inclusi (8):** `Manual Trigger` (manualTrigger) → `Schedule (20:00)` (scheduleTrigger) → `Set Post IDs` (set) → `IG Insights (GET)` (httpRequest) → `FB Video Stats (GET)` (httpRequest) → `FB Video Likes (GET)` (httpRequest) → `Build Stats Report` (code) → `Send Telegram Stats` (telegram)

```json
{
  "name": "Modulo 16 - Post Stats Monitor (IG + FB)",
  "nodes": [
    {
      "id": "manual-1",
      "name": "Manual Trigger",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [
        120,
        220
      ],
      "parameters": {}
    },
    {
      "id": "schedule-1",
      "name": "Schedule (20:00)",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.2,
      "position": [
        120,
        380
      ],
      "parameters": {
        "rule": {
          "interval": [
            {
              "triggerAtMinute": 0,
              "field": "days",
              "triggerAtHour": 20
            }
          ]
        }
      }
    },
    {
      "id": "set-ids-1",
      "name": "Set Post IDs",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        340,
        300
      ],
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "a1",
              "value": "18131641321681417",
              "name": "ig_media_id",
              "type": "string"
            },
            {
              "id": "a2",
              "value": "1141486505556844",
              "name": "fb_video_id",
              "type": "string"
            },
            {
              "id": "a3",
              "value": "BuonaDieta (Reel)",
              "name": "label",
              "type": "string"
            }
          ]
        },
        "options": {}
      }
    },
    {
      "id": "http-ig-1",
      "name": "IG Insights (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        560,
        300
      ],
      "parameters": {
        "options": {},
        "genericAuthType": "httpQueryAuth",
        "url": "=https://graph.facebook.com/v27.0/{{ $json.ig_media_id }}/insights",
        "authentication": "genericCredentialType",
        "queryParameters": {
          "parameters": [
            {
              "value": "views,reach,likes,comments,shares,saved,total_interactions",
              "name": "metric"
            }
          ]
        },
        "sendQuery": true,
        "method": "GET"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "http-fb-1",
      "name": "FB Video Stats (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        780,
        300
      ],
      "parameters": {
        "options": {},
        "genericAuthType": "httpQueryAuth",
        "url": "=https://graph.facebook.com/v27.0/{{ $('Set Post IDs').item.json.fb_video_id }}",
        "authentication": "genericCredentialType",
        "queryParameters": {
          "parameters": [
            {
              "value": "id,views,length,permalink_url",
              "name": "fields"
            }
          ]
        },
        "sendQuery": true,
        "method": "GET"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "http-fb-likes-1",
      "name": "FB Video Likes (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1000,
        300
      ],
      "parameters": {
        "options": {},
        "genericAuthType": "httpQueryAuth",
        "url": "=https://graph.facebook.com/v27.0/{{ $('Set Post IDs').item.json.fb_video_id }}/likes",
        "authentication": "genericCredentialType",
        "queryParameters": {
          "parameters": [
            {
              "value": "true",
              "name": "summary"
            }
          ]
        },
        "sendQuery": true,
        "method": "GET"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "code-report-1",
      "name": "Build Stats Report",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1220,
        300
      ],
      "parameters": {
        "jsCode": "const meta = $('Set Post IDs').first().json;\nconst igRaw = $('IG Insights (GET)').first().json.data || [];\nconst fb = $('FB Video Stats (GET)').first().json || {};\nconst fbLikesRes = $('FB Video Likes (GET)').first().json || {};\n\nconst ig = {};\nfor (const m of igRaw) {\n  ig[m.name] = (m.values && m.values[0] ? m.values[0].value : 0);\n}\n\nconst igViews = Number(ig.views || 0);\nconst igReach = Number(ig.reach || 0);\nconst igLikes = Number(ig.likes || 0);\nconst igComments = Number(ig.comments || 0);\nconst igShares = Number(ig.shares || 0);\nconst igSaved = Number(ig.saved || 0);\nconst igInter = Number(ig.total_interactions || (igLikes + igComments + igShares + igSaved));\nconst igEr = igReach > 0 ? ((igInter / igReach) * 100).toFixed(2) + '%' : 'n/d (reach 0)';\n\nconst fbViews = Number(fb.views || 0);\nconst fbLikes = Number(fbLikesRes.summary?.total_count || 0);\nconst fbUrl = fb.permalink_url ? `https://www.facebook.com${fb.permalink_url}` : '—';\n\nconst nowIt = new Date().toLocaleString('it-IT', { timeZone: 'Europe/Rome' });\nconst totalViews = igViews + fbViews;\n\nconst msg = [\n  `📊 Post Stats Monitor — ${meta.label}`,\n  `Rilevazione: ${nowIt}`,\n  '',\n  `📸 Instagram (@ferrantellichristian)`,\n  `• Views: ${igViews} | Reach: ${igReach}`,\n  `• Like: ${igLikes} | Commenti: ${igComments} | Share: ${igShares} | Salvati: ${igSaved}`,\n  `• Interazioni: ${igInter} | ER: ${igEr}`,\n  '',\n  `📘 Facebook (Labradoors)`,\n  `• Views: ${fbViews} | Like: ${fbLikes} | Commenti: n/d (serve pages_read_user_content)`,\n  `• Link: ${fbUrl}`,\n  '',\n  `🔥 Totale views combinate (IG + FB): ${totalViews}`,\n].join('\\n');\n\nreturn [{\n  json: {\n    timestamp: nowIt,\n    label: meta.label,\n    ig: { views: igViews, reach: igReach, likes: igLikes, comments: igComments, shares: igShares, saved: igSaved, total_interactions: igInter },\n    fb: { id: fb.id || meta.fb_video_id, views: fbViews, likes: fbLikes, comments: null, url: fbUrl },\n    total_views: totalViews,\n    telegram_message: msg,\n  }\n}];"
      }
    },
    {
      "id": "tg-send-1",
      "name": "Send Telegram Stats",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        1440,
        300
      ],
      "parameters": {
        "chatId": "TUO_TELEGRAM_CHAT_ID",
        "text": "={{ $json.telegram_message }}",
        "additionalFields": {
          "appendAttribution": false
        }
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      },
      "webhookId": "bd9bd7aa-8b17-4cd4-b792-153d6ef11b07"
    }
  ],
  "connections": {
    "Build Stats Report": {
      "main": [
        [
          {
            "index": 0,
            "node": "Send Telegram Stats",
            "type": "main"
          }
        ]
      ]
    },
    "FB Video Likes (GET)": {
      "main": [
        [
          {
            "index": 0,
            "node": "Build Stats Report",
            "type": "main"
          }
        ]
      ]
    },
    "Set Post IDs": {
      "main": [
        [
          {
            "index": 0,
            "node": "IG Insights (GET)",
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
            "node": "Set Post IDs",
            "type": "main"
          }
        ]
      ]
    },
    "IG Insights (GET)": {
      "main": [
        [
          {
            "index": 0,
            "node": "FB Video Stats (GET)",
            "type": "main"
          }
        ]
      ]
    },
    "Schedule (20:00)": {
      "main": [
        [
          {
            "index": 0,
            "node": "Set Post IDs",
            "type": "main"
          }
        ]
      ]
    },
    "FB Video Stats (GET)": {
      "main": [
        [
          {
            "index": 0,
            "node": "FB Video Likes (GET)",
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

## 3. `Modulo 16 - Stats API Webhook (GET)`

**Cosa fa:** Webhook GET (CORS *) che espone in JSON le metriche live dei post alla dashboard HTML del Modulo 16.

**Nodi inclusi (7):** `Webhook GET` (webhook) → `Set Post IDs` (set) → `IG Insights (GET)` (httpRequest) → `FB Video Stats (GET)` (httpRequest) → `FB Video Likes (GET)` (httpRequest) → `Build JSON Response` (code) → `Respond to Webhook` (respondToWebhook)

```json
{
  "name": "Modulo 16 - Stats API Webhook (GET)",
  "nodes": [
    {
      "id": "wh-get-1",
      "name": "Webhook GET",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [
        120,
        300
      ],
      "parameters": {
        "options": {},
        "responseMode": "responseNode",
        "path": "mod16-social-stats",
        "httpMethod": "GET"
      },
      "webhookId": "7dec7ec3-bb2e-4a38-9dfc-723c24ec9df6"
    },
    {
      "id": "set-ids-wh",
      "name": "Set Post IDs",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        340,
        300
      ],
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "a1",
              "value": "18131641321681417",
              "name": "ig_media_id",
              "type": "string"
            },
            {
              "id": "a2",
              "value": "1141486505556844",
              "name": "fb_video_id",
              "type": "string"
            }
          ]
        },
        "options": {}
      }
    },
    {
      "id": "http-ig-wh",
      "name": "IG Insights (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        560,
        300
      ],
      "parameters": {
        "options": {},
        "genericAuthType": "httpQueryAuth",
        "url": "=https://graph.facebook.com/v27.0/{{ $json.ig_media_id }}/insights",
        "authentication": "genericCredentialType",
        "queryParameters": {
          "parameters": [
            {
              "value": "views,reach,likes,comments,shares,saved,total_interactions",
              "name": "metric"
            }
          ]
        },
        "sendQuery": true,
        "method": "GET"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "http-fb-wh",
      "name": "FB Video Stats (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        780,
        300
      ],
      "parameters": {
        "options": {},
        "genericAuthType": "httpQueryAuth",
        "url": "=https://graph.facebook.com/v27.0/{{ $('Set Post IDs').item.json.fb_video_id }}",
        "authentication": "genericCredentialType",
        "queryParameters": {
          "parameters": [
            {
              "value": "id,views,length,permalink_url",
              "name": "fields"
            }
          ]
        },
        "sendQuery": true,
        "method": "GET"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "http-fb-likes-wh",
      "name": "FB Video Likes (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1000,
        300
      ],
      "parameters": {
        "options": {},
        "genericAuthType": "httpQueryAuth",
        "url": "=https://graph.facebook.com/v27.0/{{ $('Set Post IDs').item.json.fb_video_id }}/likes",
        "authentication": "genericCredentialType",
        "queryParameters": {
          "parameters": [
            {
              "value": "true",
              "name": "summary"
            }
          ]
        },
        "sendQuery": true,
        "method": "GET"
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta Page Token"
        }
      }
    },
    {
      "id": "code-json-wh",
      "name": "Build JSON Response",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1220,
        300
      ],
      "parameters": {
        "jsCode": "const meta = $('Set Post IDs').first().json;\nconst igRaw = $('IG Insights (GET)').first().json.data || [];\nconst fb = $('FB Video Stats (GET)').first().json || {};\nconst fbLikesRes = $('FB Video Likes (GET)').first().json || {};\n\nconst ig = {};\nfor (const m of igRaw) {\n  ig[m.name] = (m.values && m.values[0] ? m.values[0].value : 0);\n}\n\nconst igViews = Number(ig.views || 0);\nconst igReach = Number(ig.reach || 0);\nconst igLikes = Number(ig.likes || 0);\nconst igComments = Number(ig.comments || 0);\nconst igShares = Number(ig.shares || 0);\nconst igSaved = Number(ig.saved || 0);\nconst igInter = Number(ig.total_interactions || (igLikes + igComments + igShares + igSaved));\n\nconst fbViews = Number(fb.views || 0);\nconst fbLikes = Number(fbLikesRes.summary?.total_count || 0);\nconst fbUrl = fb.permalink_url ? `https://www.facebook.com${fb.permalink_url}` : '';\n\nreturn [{\n  json: {\n    meta: {\n      title: 'Statistiche Social Publishing & Organic Analytics (Modulo 16)',\n      generated_at: new Date().toISOString(),\n      source: 'live_n8n_webhook (/webhook/mod16-social-stats)',\n      graph_api_version: 'v27.0',\n      ig_username: 'ferrantellichristian',\n      fb_page_name: 'Labradoors',\n    },\n    summary: {\n      ig_views: igViews,\n      ig_reach: igReach,\n      ig_interactions: igInter,\n      fb_views: fbViews,\n      fb_likes: fbLikes,\n      fb_comments: null,\n      total_views: igViews + fbViews,\n    },\n    instagram: {\n      username: 'ferrantellichristian',\n      latest: {\n        id: meta.ig_media_id,\n        media_product_type: 'REELS',\n        permalink: 'https://www.instagram.com/reel/Dhi_oCjThY8/',\n        views: igViews,\n        reach: igReach,\n        likes: igLikes,\n        comments: igComments,\n        shares: igShares,\n        saved: igSaved,\n        total_interactions: igInter,\n        engagement_rate_pct: igReach > 0 ? Number(((igInter / igReach) * 100).toFixed(2)) : null,\n      },\n    },\n    facebook: {\n      page_name: 'Labradoors',\n      page_id: 'TUO_META_PAGE_ID',\n      latest: {\n        id: fb.id || meta.fb_video_id,\n        length_sec: fb.length,\n        permalink: fbUrl,\n        views: fbViews,\n        likes: fbLikes,\n        comments: null,\n      },\n    },\n  }\n}];"
      }
    },
    {
      "id": "respond-wh",
      "name": "Respond to Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [
        1440,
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
        "responseBody": "={{ $json }}",
        "respondWith": "json"
      }
    }
  ],
  "connections": {
    "FB Video Likes (GET)": {
      "main": [
        [
          {
            "index": 0,
            "node": "Build JSON Response",
            "type": "main"
          }
        ]
      ]
    },
    "Set Post IDs": {
      "main": [
        [
          {
            "index": 0,
            "node": "IG Insights (GET)",
            "type": "main"
          }
        ]
      ]
    },
    "IG Insights (GET)": {
      "main": [
        [
          {
            "index": 0,
            "node": "FB Video Stats (GET)",
            "type": "main"
          }
        ]
      ]
    },
    "FB Video Stats (GET)": {
      "main": [
        [
          {
            "index": 0,
            "node": "FB Video Likes (GET)",
            "type": "main"
          }
        ]
      ]
    },
    "Build JSON Response": {
      "main": [
        [
          {
            "index": 0,
            "node": "Respond to Webhook",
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
            "node": "Set Post IDs",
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
