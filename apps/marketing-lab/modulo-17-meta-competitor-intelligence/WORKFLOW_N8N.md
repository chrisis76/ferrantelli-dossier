# Modulo 17 — Competitor Intelligence IG + Gemini AI + Preview PIN — Workflow n8n (Guida & JSON Importabile)

> **Come importare in n8n in 30 secondi:**
> 1. Completa i prerequisiti API nella **[Guida Setup da Zero](../GUIDA_SETUP_DA_ZERO.md)** (e nella pagina interattiva **[Setup & Link Console](../setup-e-link/index.html)**).
> 2. Clicca **`📋 Copia`** sul blocco JSON qui sotto (tutti gli ID personali e le credenziali sono già stati sanitizzati con placeholder `TUO_...`).
> 3. Apri un workflow vuoto su **n8n** (`http://localhost:5678`), premi **`Ctrl + V`** sulla tela, collega le tue credenziali e sostituisci eventuali placeholder `TUO_...`.

- **[🔍 Cerca su Google guida aggiornata n8n per questo workflow](https://www.google.com/search?q=come%20creare%20workflow%20n8n%20Instagram%20Business%20Discovery%20API%20Google%20Sheets%20Gemini%202027)**
- **[📄 Torna al DOC.md del modulo](./DOC.md)**

---

## 1. `Modulo17_Competitor_Monitor`

**Cosa fa:** Ogni lunedì alle 08:30 (o manuale) legge 4_Competitor_Target, scarica 25 post reali via Business Discovery API v27.0, calcola ritmo/ER, estrae temi e tag con Gemini AI, salva in 5_Competitor_Storico e invia report Telegram.

**Nodi inclusi (12):** `Manual Trigger` (manualTrigger) → `Schedule Weekly (Mon 08:30)` (scheduleTrigger) → `Read Competitor Targets` (googleSheets) → `Read Previous History` (googleSheets) → `Prepare Competitor Requests` (code) → `IG Business Discovery (GET)` (httpRequest) → `Normalize Competitor Metrics` (code) → `Gemini Topic & Tag Analyzer` (googleGemini) → `Merge Metrics & AI Tags` (code) → `Append Competitor History` (googleSheets) → `Build Competitor Summary` (code) → `Send Telegram Report` (telegram)

```json
{
  "name": "Modulo17_Competitor_Monitor",
  "nodes": [
    {
      "id": "m17-manual",
      "name": "Manual Trigger",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [
        0,
        0
      ],
      "parameters": {}
    },
    {
      "id": "m17-schedule",
      "name": "Schedule Weekly (Mon 08:30)",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.2,
      "position": [
        0,
        200
      ],
      "parameters": {
        "rule": {
          "interval": [
            {
              "field": "weeks",
              "weeksInterval": 1,
              "triggerAtDay": [
                1
              ],
              "triggerAtHour": 8,
              "triggerAtMinute": 30
            }
          ]
        }
      }
    },
    {
      "id": "m17-read-targets",
      "name": "Read Competitor Targets",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.5,
      "executeOnce": true,
      "alwaysOutputData": true,
      "position": [
        220,
        100
      ],
      "parameters": {
        "operation": "read",
        "documentId": {
          "__rl": true,
          "mode": "id",
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "sheetName": {
          "__rl": true,
          "mode": "name",
          "value": "4_Competitor_Target"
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
      "id": "m17-read-history",
      "name": "Read Previous History",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.5,
      "executeOnce": true,
      "alwaysOutputData": true,
      "position": [
        440,
        100
      ],
      "parameters": {
        "operation": "read",
        "documentId": {
          "__rl": true,
          "mode": "id",
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "sheetName": {
          "__rl": true,
          "mode": "name",
          "value": "5_Competitor_Storico"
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
      "id": "m17-prep",
      "name": "Prepare Competitor Requests",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        660,
        100
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const targets = $('Read Competitor Targets').all().map(i => i.json);\nconst history = $('Read Previous History').all().map(i => i.json);\nconst lastFollowers = {};\nfor (const h of history) {\n  const u = String(h.username || '').trim().toLowerCase();\n  const f = Number(h.followers_count);\n  if (u && !Number.isNaN(f) && f > 0) lastFollowers[u] = f;\n}\nconst out = [];\nfor (const t of targets) {\n  const u = String(t.username || '').trim().replace(/^@/, '');\n  const active = String(t.active || '').toUpperCase() === 'TRUE' || t.active === true;\n  if (!u || !active) continue;\n  out.push({\n    json: {\n      username: u,\n      category: t.category || '',\n      notes: t.notes || '',\n      prev_followers: lastFollowers[u.toLowerCase()] ?? null,\n    }\n  });\n}\nreturn out;"
      }
    },
    {
      "id": "m17-http-bd",
      "name": "IG Business Discovery (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        880,
        100
      ],
      "parameters": {
        "method": "GET",
        "url": "=https://graph.facebook.com/v27.0/TUO_META_IG_USER_ID",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "sendQuery": true,
        "queryParameters": {
          "parameters": [
            {
              "name": "fields",
              "value": "=business_discovery.username({{ $json.username }}){username,name,followers_count,media_count,media.limit(25){id,caption,media_type,like_count,comments_count,timestamp,permalink}}"
            }
          ]
        },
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
      "id": "m17-normalize",
      "name": "Normalize Competitor Metrics",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1100,
        100
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const reqs = $('Prepare Competitor Requests').all().map(i => i.json);\nconst resps = $input.all().map(i => i.json);\nconst collectedAt = $now.setZone('Europe/Rome').toISO();\nconst dateTag = $now.setZone('Europe/Rome').toFormat('yyyyMMdd');\nconst fmtLabel = { VIDEO: 'Reel/Video', CAROUSEL_ALBUM: 'Carosello', IMAGE: 'Foto' };\nconst rows = [];\nfor (let idx = 0; idx < resps.length; idx++) {\n  const resp = resps[idx] || {};\n  const req = reqs[idx] || {};\n  const bd = resp.business_discovery;\n  if (!bd || !bd.username) continue;\n  const followers = Number(bd.followers_count || 0);\n  const prev = req.prev_followers;\n  const delta = (prev !== null && prev !== undefined) ? (followers - Number(prev)) : 0;\n  const mediaCount = Number(bd.media_count || 0);\n  const posts = (bd.media && Array.isArray(bd.media.data)) ? bd.media.data : [];\n  const n = posts.length;\n  const totLikes = posts.reduce((s, p) => s + Number(p.like_count || 0), 0);\n  const totComments = posts.reduce((s, p) => s + Number(p.comments_count || 0), 0);\n  const avgLikes = n > 0 ? Number((totLikes / n).toFixed(1)) : 0;\n  const avgComments = n > 0 ? Number((totComments / n).toFixed(1)) : 0;\n  const er = followers > 0 ? Number(((avgLikes + avgComments) / followers).toFixed(5)) : 0;\n  let topPost = null;\n  const fmtCount = {};\n  const tsList = [];\n  const snippets = [];\n  for (const p of posts) {\n    if (!topPost || Number(p.like_count || 0) > Number(topPost.like_count || 0)) topPost = p;\n    const mt = p.media_type || 'UNKNOWN';\n    fmtCount[mt] = (fmtCount[mt] || 0) + 1;\n    if (p.timestamp) {\n      const d = new Date(p.timestamp);\n      if (!Number.isNaN(d.getTime())) tsList.push(d.getTime());\n    }\n    if (p.caption && snippets.length < 20) {\n      snippets.push(String(p.caption).replace(/\\s+/g, ' ').trim().slice(0, 160));\n    }\n  }\n  tsList.sort((a, b) => a - b);\n  let postsPerDay = 0, postsPerWeek = 0, avgHours = 0;\n  if (tsList.length >= 2) {\n    const spanDays = Math.max((tsList[tsList.length - 1] - tsList[0]) / 86400000, 1);\n    postsPerDay = Number((tsList.length / spanDays).toFixed(2));\n    postsPerWeek = Number((postsPerDay * 7).toFixed(1));\n    let sumH = 0;\n    for (let i = 1; i < tsList.length; i++) sumH += (tsList[i] - tsList[i - 1]) / 3600000;\n    avgHours = Number((sumH / (tsList.length - 1)).toFixed(1));\n  }\n  let topFmt = '—';\n  const fmtEntries = Object.entries(fmtCount).sort((a, b) => b[1] - a[1]);\n  if (fmtEntries.length && n > 0) {\n    const [k, v] = fmtEntries[0];\n    topFmt = `${fmtLabel[k] || k} ${Math.round((v / n) * 100)}%`;\n  }\n  rows.push({\n    json: {\n      snapshot_id: `COMP_${bd.username}_${dateTag}`,\n      collected_at: collectedAt,\n      username: bd.username,\n      name: bd.name || bd.username,\n      category: req.category || '',\n      followers_count: followers,\n      followers_delta: delta,\n      media_count: mediaCount,\n      avg_likes: avgLikes,\n      avg_comments: avgComments,\n      engagement_rate_est: er,\n      top_post_likes: topPost ? Number(topPost.like_count || 0) : 0,\n      top_post_permalink: topPost ? (topPost.permalink || '') : '',\n      posts_per_day: postsPerDay,\n      posts_per_week: postsPerWeek,\n      avg_hours_between_posts: avgHours,\n      top_format: topFmt,\n      captions_digest: snippets.map((s, i) => `${i + 1}. ${s}`).join('\\n'),\n    }\n  });\n}\nreturn rows;"
      }
    },
    {
      "id": "m17-gemini",
      "name": "Gemini Topic & Tag Analyzer",
      "type": "@n8n/n8n-nodes-langchain.googleGemini",
      "typeVersion": 1.2,
      "onError": "continueRegularOutput",
      "position": [
        1320,
        100
      ],
      "parameters": {
        "messages": {
          "values": [
            {
              "content": "=Sei un analista di social media marketing italiano. Analizza gli ultimi 25 post Instagram del profilo @{{ $json.username }} (categoria: {{ $json.category }}).\nCaption estratte:\n{{ $json.captions_digest }}\n\nRispondi SOLO con JSON valido (senza markdown) con queste 2 chiavi:\n- \"topics\": array di 4-5 argomenti editoriali ricorrenti (brevi, in italiano)\n- \"generated_tags\": array di 6-8 hashtag strategici in italiano (con # iniziale, senza spazi)"
            }
          ]
        },
        "modelId": {
          "value": "models/gemini-3-flash-preview",
          "__rl": true,
          "mode": "list",
          "cachedResultName": "Gemini 3 Flash Preview"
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
      "id": "m17-merge-ai",
      "name": "Merge Metrics & AI Tags",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1540,
        100
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const base = $('Normalize Competitor Metrics').all().map(i => i.json);\nconst aiResps = $input.all().map(i => i.json);\nconst out = [];\nfor (let i = 0; i < base.length; i++) {\n  const b = base[i];\n  const a = aiResps[i] || {};\n  let parsed = {};\n  try {\n    const rawText = a.content?.parts?.[0]?.text || a.text || '';\n    parsed = typeof rawText === 'string' && rawText.trim() ? JSON.parse(rawText.replace(/^```json\\s*|\\s*```$/g, '')) : a;\n  } catch (e) { parsed = {}; }\n  const topicsArr = Array.isArray(parsed.topics) ? parsed.topics : [];\n  const tagsArr = Array.isArray(parsed.generated_tags) ? parsed.generated_tags : [];\n  out.push({\n    json: {\n      snapshot_id: b.snapshot_id,\n      collected_at: b.collected_at,\n      username: b.username,\n      name: b.name,\n      followers_count: b.followers_count,\n      followers_delta: b.followers_delta,\n      media_count: b.media_count,\n      avg_likes: b.avg_likes,\n      avg_comments: b.avg_comments,\n      engagement_rate_est: b.engagement_rate_est,\n      top_post_likes: b.top_post_likes,\n      top_post_permalink: b.top_post_permalink,\n      posts_per_day: b.posts_per_day,\n      posts_per_week: b.posts_per_week,\n      avg_hours_between_posts: b.avg_hours_between_posts,\n      top_format: b.top_format,\n      topics: topicsArr.join(' · '),\n      generated_tags: tagsArr.join(' '),\n    }\n  });\n}\nreturn out;"
      }
    },
    {
      "id": "m17-append",
      "name": "Append Competitor History",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.5,
      "position": [
        1760,
        100
      ],
      "parameters": {
        "operation": "append",
        "documentId": {
          "__rl": true,
          "mode": "id",
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "sheetName": {
          "__rl": true,
          "mode": "name",
          "value": "5_Competitor_Storico"
        },
        "columns": {
          "mappingMode": "autoMapInputData",
          "value": {},
          "matchingColumns": [],
          "schema": []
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
      "id": "m17-summary",
      "name": "Build Competitor Summary",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1980,
        100
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const rows = $('Merge Metrics & AI Tags').all().map(i => i.json);\nconst lines = rows.map(r => {\n  const sign = r.followers_delta > 0 ? '+' : '';\n  const erPct = (Number(r.engagement_rate_est || 0) * 100).toFixed(2);\n  return `• @${r.username} (${r.name})\\n  Follower: ${Number(r.followers_count).toLocaleString('it-IT')} (${sign}${r.followers_delta}) | ER: ${erPct}%\\n  Ritmo: ${r.posts_per_day} post/giorno (${r.posts_per_week}/sett) · ${r.top_format}\\n  Temi: ${r.topics || '—'}\\n  Tag: ${r.generated_tags || '—'}`;\n});\nconst text = `🔎 Modulo 17 — Report Competitor IG\\nData: ${$now.setZone('Europe/Rome').toFormat('dd/MM/yyyy HH:mm')}\\n\\n` + lines.join('\\n\\n');\nreturn [{ json: { telegram_text: text, count: rows.length } }];"
      }
    },
    {
      "id": "m17-telegram",
      "name": "Send Telegram Report",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1.2,
      "position": [
        2200,
        100
      ],
      "parameters": {
        "chatId": "TUO_TELEGRAM_CHAT_ID",
        "text": "={{ $json.telegram_text }}",
        "additionalFields": {}
      },
      "credentials": {
        "telegramApi": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Telegram account"
        }
      },
      "webhookId": "e41007e1-36ad-413b-a60b-d167e5910c95"
    }
  ],
  "connections": {
    "Manual Trigger": {
      "main": [
        [
          {
            "node": "Read Competitor Targets",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Schedule Weekly (Mon 08:30)": {
      "main": [
        [
          {
            "node": "Read Competitor Targets",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Read Competitor Targets": {
      "main": [
        [
          {
            "node": "Read Previous History",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Read Previous History": {
      "main": [
        [
          {
            "node": "Prepare Competitor Requests",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Prepare Competitor Requests": {
      "main": [
        [
          {
            "node": "IG Business Discovery (GET)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "IG Business Discovery (GET)": {
      "main": [
        [
          {
            "node": "Normalize Competitor Metrics",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Normalize Competitor Metrics": {
      "main": [
        [
          {
            "node": "Gemini Topic & Tag Analyzer",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Gemini Topic & Tag Analyzer": {
      "main": [
        [
          {
            "node": "Merge Metrics & AI Tags",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Merge Metrics & AI Tags": {
      "main": [
        [
          {
            "node": "Append Competitor History",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Append Competitor History": {
      "main": [
        [
          {
            "node": "Build Competitor Summary",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Build Competitor Summary": {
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
    "timezone": "Europe/Rome",
    "executionOrder": "v1"
  }
}
```

---

## 2. `Modulo17_Competitor_Dashboard_Webhook (GET)`

**Cosa fa:** Webhook GET (CORS *) che serve alla dashboard del Modulo 17 gli ultimi snapshot di Google Sheets.

**Nodi inclusi (5):** `Webhook GET Competitor Stats` (webhook) → `Read Competitor Targets` (googleSheets) → `Read Competitor History` (googleSheets) → `Build Dashboard JSON` (code) → `Respond to Webhook` (respondToWebhook)

```json
{
  "name": "Modulo17_Competitor_Dashboard_Webhook (GET)",
  "nodes": [
    {
      "id": "m17w-hook",
      "name": "Webhook GET Competitor Stats",
      "webhookId": "mod17-competitor-stats",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [
        0,
        0
      ],
      "parameters": {
        "httpMethod": "GET",
        "path": "mod17-competitor-stats",
        "responseMode": "responseNode",
        "options": {}
      }
    },
    {
      "id": "m17w-targets",
      "name": "Read Competitor Targets",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.5,
      "executeOnce": true,
      "alwaysOutputData": true,
      "position": [
        240,
        0
      ],
      "parameters": {
        "operation": "read",
        "documentId": {
          "__rl": true,
          "mode": "id",
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "sheetName": {
          "__rl": true,
          "mode": "name",
          "value": "4_Competitor_Target"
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
      "id": "m17w-history",
      "name": "Read Competitor History",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.5,
      "executeOnce": true,
      "alwaysOutputData": true,
      "position": [
        480,
        0
      ],
      "parameters": {
        "operation": "read",
        "documentId": {
          "__rl": true,
          "mode": "id",
          "value": "TUO_GOOGLE_SPREADSHEET_ID"
        },
        "sheetName": {
          "__rl": true,
          "mode": "name",
          "value": "5_Competitor_Storico"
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
      "id": "m17w-build",
      "name": "Build Dashboard JSON",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        720,
        0
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const targets = $('Read Competitor Targets').all().map(i => i.json).filter(t => t.username);\nconst history = $('Read Competitor History').all().map(i => i.json).filter(h => h.username);\nconst metaByUser = {};\nfor (const t of targets) {\n  metaByUser[String(t.username).toLowerCase()] = { category: t.category || '', notes: t.notes || '' };\n}\nconst latestByUser = {};\nfor (const h of history) {\n  const key = String(h.username).toLowerCase();\n  const topics = String(h.topics || '').split('·').map(s => s.trim()).filter(Boolean);\n  const tags = String(h.generated_tags || '').split(/\\s+/).map(s => s.trim()).filter(Boolean);\n  latestByUser[key] = {\n    snapshot_id: h.snapshot_id || '',\n    collected_at: h.collected_at || '',\n    username: h.username,\n    name: h.name || h.username,\n    category: (metaByUser[key] || {}).category || '',\n    notes: (metaByUser[key] || {}).notes || '',\n    followers_count: Number(h.followers_count || 0),\n    followers_delta: Number(h.followers_delta || 0),\n    media_count: Number(h.media_count || 0),\n    avg_likes: Number(h.avg_likes || 0),\n    avg_comments: Number(h.avg_comments || 0),\n    engagement_rate_est: Number(h.engagement_rate_est || 0),\n    top_post_likes: Number(h.top_post_likes || 0),\n    top_post_permalink: h.top_post_permalink || '',\n    posts_per_day: Number(h.posts_per_day || 0),\n    posts_per_week: Number(h.posts_per_week || 0),\n    avg_hours_between_posts: Number(h.avg_hours_between_posts || 0),\n    top_format: h.top_format || '—',\n    topics,\n    generated_tags: tags,\n  };\n}\nconst competitors = Object.values(latestByUser);\nconst totalFollowers = competitors.reduce((s, c) => s + c.followers_count, 0);\nconst avgEr = competitors.length ? Number((competitors.reduce((s, c) => s + c.engagement_rate_est, 0) / competitors.length).toFixed(5)) : 0;\nconst avgPpd = competitors.length ? Number((competitors.reduce((s, c) => s + c.posts_per_day, 0) / competitors.length).toFixed(2)) : 0;\nconst topEr = competitors.reduce((best, c) => (!best || c.engagement_rate_est > best.engagement_rate_est) ? c : best, null);\nconst topFol = competitors.reduce((best, c) => (!best || c.followers_count > best.followers_count) ? c : best, null);\nconst topFreq = competitors.reduce((best, c) => (!best || c.posts_per_day > best.posts_per_day) ? c : best, null);\nreturn [{\n  json: {\n    source: 'n8n Live Webhook (Google Sheets MarketingLab_Meta_DB)',\n    generated_at: $now.setZone('Europe/Rome').toISO(),\n    timezone: 'Europe/Rome',\n    sample_window: 'Ultimi 25 post pubblici per profilo',\n    summary: {\n      competitors_tracked: competitors.length,\n      total_followers_pool: totalFollowers,\n      avg_engagement_rate: avgEr,\n      avg_posts_per_day: avgPpd,\n      top_er_username: topEr ? topEr.username : '',\n      top_er_value: topEr ? topEr.engagement_rate_est : 0,\n      top_followers_username: topFol ? topFol.username : '',\n      top_followers_value: topFol ? topFol.followers_count : 0,\n      top_freq_username: topFreq ? topFreq.username : '',\n      top_freq_value: topFreq ? topFreq.posts_per_day : 0,\n    },\n    competitors,\n    history: history.map(h => ({\n      snapshot_id: h.snapshot_id,\n      collected_at: h.collected_at,\n      username: h.username,\n      followers_count: Number(h.followers_count || 0),\n      followers_delta: Number(h.followers_delta || 0),\n      engagement_rate_est: Number(h.engagement_rate_est || 0),\n      posts_per_day: Number(h.posts_per_day || 0),\n    })),\n  }\n}];"
      }
    },
    {
      "id": "m17w-respond",
      "name": "Respond to Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [
        960,
        0
      ],
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ $json }}",
        "options": {
          "responseHeaders": {
            "entries": [
              {
                "name": "Access-Control-Allow-Origin",
                "value": "*"
              },
              {
                "name": "Cache-Control",
                "value": "no-store"
              }
            ]
          }
        }
      }
    }
  ],
  "connections": {
    "Webhook GET Competitor Stats": {
      "main": [
        [
          {
            "node": "Read Competitor Targets",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Read Competitor Targets": {
      "main": [
        [
          {
            "node": "Read Competitor History",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Read Competitor History": {
      "main": [
        [
          {
            "node": "Build Dashboard JSON",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Build Dashboard JSON": {
      "main": [
        [
          {
            "node": "Respond to Webhook",
            "type": "main",
            "index": 0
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

## 3. `Modulo17_Competitor_Preview_Webhook (POST)`

**Cosa fa:** Webhook POST per testare un nuovo competitor solo in sessione: valida PIN lato server, applica tetto 10/giorno e cache giornaliera, interroga Meta + Gemini e risponde senza scrivere su Sheets.

**Nodi inclusi (11):** `Webhook POST Preview` (webhook) → `Validate PIN & Rate Limit` (code) → `IF Proceed to API` (if) → `Respond Immediate (Auth/Cache/Limit)` (respondToWebhook) → `IG Business Discovery (GET)` (httpRequest) → `Normalize Preview Metrics` (code) → `IF Profile Found` (if) → `Respond Not Found` (respondToWebhook) → `Gemini Topic & Tag Analyzer` (googleGemini) → `Finalize & Cache Preview` (code) → `Respond Preview OK` (respondToWebhook)

```json
{
  "name": "Modulo17_Competitor_Preview_Webhook (POST)",
  "nodes": [
    {
      "id": "m17p-hook",
      "name": "Webhook POST Preview",
      "webhookId": "mod17-competitor-preview",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [
        0,
        120
      ],
      "parameters": {
        "httpMethod": "POST",
        "path": "mod17-competitor-preview",
        "responseMode": "responseNode",
        "options": {
          "allowedOrigins": "*"
        }
      }
    },
    {
      "id": "m17p-validate",
      "name": "Validate PIN & Rate Limit",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        240,
        120
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const EXPECTED_PIN = \"SCEGLI_IL_TUO_PIN\";\nconst DAILY_LIMIT = 10;\n\nconst raw = $input.first().json;\nlet body = raw.body ?? raw;\nif (typeof body === 'string') {\n  try { body = JSON.parse(body); } catch (e) { body = {}; }\n}\n\nconst reqPin = String(body.pin || '').trim();\nconst rawUser = String(body.username || '').trim().replace(/^@+/, '').toLowerCase();\nconst withAi = body.with_ai !== false;\n\nconst store = $getWorkflowStaticData('global');\nconst today = $now.setZone('Europe/Rome').toFormat('yyyy-MM-dd');\nif (store.date !== today) {\n  store.date = today;\n  store.count = 0;\n  store.cache = {};\n}\nif (!store.cache) store.cache = {};\nif (typeof store.count !== 'number') store.count = 0;\n\nif (!reqPin || reqPin !== EXPECTED_PIN) {\n  return [{ json: {\n    proceed: false,\n    status_code: 401,\n    response: { ok: false, error: 'PIN non valido. Inserisci il PIN corretto per eseguire il test.', quota_used: store.count, quota_limit: DAILY_LIMIT }\n  } }];\n}\n\nif (!/^[a-z0-9._]{1,30}$/.test(rawUser)) {\n  return [{ json: {\n    proceed: false,\n    status_code: 400,\n    response: { ok: false, error: 'Username Instagram non valido (usa solo lettere, numeri, punti o underscore).', quota_used: store.count, quota_limit: DAILY_LIMIT }\n  } }];\n}\n\nif (store.cache[rawUser]) {\n  return [{ json: {\n    proceed: false,\n    status_code: 200,\n    response: {\n      ok: true,\n      cached: true,\n      quota_used: store.count,\n      quota_limit: DAILY_LIMIT,\n      competitor: store.cache[rawUser]\n    }\n  } }];\n}\n\nif (store.count >= DAILY_LIMIT) {\n  return [{ json: {\n    proceed: false,\n    status_code: 429,\n    response: {\n      ok: false,\n      error: `Tetto giornaliero raggiunto (${DAILY_LIMIT}/${DAILY_LIMIT} analisi). La quota si azzera a mezzanotte (Europe/Rome).`,\n      quota_used: store.count,\n      quota_limit: DAILY_LIMIT\n    }\n  } }];\n}\n\nreturn [{ json: {\n  proceed: true,\n  username: rawUser,\n  with_ai: withAi,\n  quota_used: store.count,\n  quota_limit: DAILY_LIMIT\n} }];"
      }
    },
    {
      "id": "m17p-if-proceed",
      "name": "IF Proceed to API",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        480,
        120
      ],
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 2
          },
          "conditions": [
            {
              "id": "cond-proceed",
              "leftValue": "={{ $json.proceed }}",
              "rightValue": true,
              "operator": {
                "type": "boolean",
                "operation": "true",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      }
    },
    {
      "id": "m17p-resp-immediate",
      "name": "Respond Immediate (Auth/Cache/Limit)",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [
        740,
        300
      ],
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ $json.response }}",
        "options": {
          "responseCode": "={{ $json.status_code || 200 }}",
          "responseHeaders": {
            "entries": [
              {
                "name": "Access-Control-Allow-Origin",
                "value": "*"
              },
              {
                "name": "Cache-Control",
                "value": "no-store"
              }
            ]
          }
        }
      }
    },
    {
      "id": "m17p-http-bd",
      "name": "IG Business Discovery (GET)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        740,
        0
      ],
      "parameters": {
        "method": "GET",
        "url": "=https://graph.facebook.com/v27.0/TUO_META_IG_USER_ID",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "sendQuery": true,
        "queryParameters": {
          "parameters": [
            {
              "name": "fields",
              "value": "=business_discovery.username({{ $json.username }}){username,name,followers_count,media_count,media.limit(25){id,caption,media_type,like_count,comments_count,timestamp,permalink}}"
            }
          ]
        },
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
      "id": "m17p-normalize",
      "name": "Normalize Preview Metrics",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        980,
        0
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const reqData = $('Validate PIN & Rate Limit').first().json;\nconst resp = $input.first().json || {};\nconst bd = resp.business_discovery;\n\nif (!bd || !bd.username) {\n  const recentPosts = posts.slice(0, 10).map(p => {\n  const rawCap = String(p.caption || '').trim();\n  const lines = rawCap.split(/\\r?\\n/).map(l => l.replace(/\\s+/g, ' ').trim()).filter(Boolean);\n  const first = lines[0] || 'Post senza caption';\n  const title = first.length > 110 ? first.slice(0, 110) + '…' : first;\n  const flat = rawCap.replace(/\\s+/g, ' ').trim();\n  const excerpt = flat.length > 240 ? flat.slice(0, 240) + '…' : flat;\n  return {\n    title,\n    caption_excerpt: excerpt,\n    media_type: fmtLabel[p.media_type] || p.media_type || 'Post',\n    timestamp: p.timestamp || '',\n    like_count: Number(p.like_count || 0),\n    comments_count: Number(p.comments_count || 0),\n    permalink: p.permalink || ''\n  };\n});\n\nreturn [{ json: {\n    found: false,\n    status_code: 404,\n    response: {\n      ok: false,\n      error: `Profilo @${reqData.username} non trovato oppure non è un account Instagram Business/Creator pubblico (nessuna quota scalata).`,\n      quota_used: reqData.quota_used,\n      quota_limit: reqData.quota_limit\n    }\n  } }];\n}\n\nconst collectedAt = $now.setZone('Europe/Rome').toISO();\nconst dateTag = $now.setZone('Europe/Rome').toFormat('yyyyMMdd');\nconst fmtLabel = { VIDEO: 'Reel/Video', CAROUSEL_ALBUM: 'Carosello', IMAGE: 'Foto' };\n\nconst followers = Number(bd.followers_count || 0);\nconst mediaCount = Number(bd.media_count || 0);\nconst posts = (bd.media && Array.isArray(bd.media.data)) ? bd.media.data : [];\nconst n = posts.length;\n\nconst totLikes = posts.reduce((s, p) => s + Number(p.like_count || 0), 0);\nconst totComments = posts.reduce((s, p) => s + Number(p.comments_count || 0), 0);\nconst avgLikes = n > 0 ? Number((totLikes / n).toFixed(1)) : 0;\nconst avgComments = n > 0 ? Number((totComments / n).toFixed(1)) : 0;\nconst er = followers > 0 ? Number(((avgLikes + avgComments) / followers).toFixed(5)) : 0;\n\nlet topPost = null;\nconst fmtCount = {};\nconst tsList = [];\nconst hourCount = {};\nconst snippets = [];\n\nfor (const p of posts) {\n  if (!topPost || Number(p.like_count || 0) > Number(topPost.like_count || 0)) topPost = p;\n  const mt = p.media_type || 'UNKNOWN';\n  fmtCount[mt] = (fmtCount[mt] || 0) + 1;\n  if (p.timestamp) {\n    const d = new Date(p.timestamp);\n    if (!Number.isNaN(d.getTime())) {\n      tsList.push(d.getTime());\n      const romeHour = (d.getUTCHours() + 1) % 24;\n      hourCount[romeHour] = (hourCount[romeHour] || 0) + 1;\n    }\n  }\n  if (p.caption && snippets.length < 20) {\n    snippets.push(String(p.caption).replace(/\\s+/g, ' ').trim().slice(0, 160));\n  }\n}\n\ntsList.sort((a, b) => a - b);\nlet postsPerDay = 0, postsPerWeek = 0, avgHours = 0, peakHour = '—';\nif (tsList.length >= 2) {\n  const spanDays = Math.max((tsList[tsList.length - 1] - tsList[0]) / 86400000, 1);\n  postsPerDay = Number((tsList.length / spanDays).toFixed(2));\n  postsPerWeek = Number((postsPerDay * 7).toFixed(1));\n  let sumH = 0;\n  for (let i = 1; i < tsList.length; i++) sumH += (tsList[i] - tsList[i - 1]) / 3600000;\n  avgHours = Number((sumH / (tsList.length - 1)).toFixed(1));\n  const bestH = Object.entries(hourCount).sort((a, b) => b[1] - a[1])[0];\n  if (bestH) {\n    const h = Number(bestH[0]);\n    peakHour = `${String(h).padStart(2, '0')}:00–${String((h + 1) % 24).padStart(2, '0')}:00`;\n  }\n}\n\nlet topFmt = '—';\nconst fmtEntries = Object.entries(fmtCount).sort((a, b) => b[1] - a[1]);\nif (fmtEntries.length && n > 0) {\n  const [k, v] = fmtEntries[0];\n  topFmt = `${fmtLabel[k] || k} ${Math.round((v / n) * 100)}%`;\n}\n\nconst recentPosts = posts.slice(0, 10).map(p => {\n  const rawCap = String(p.caption || '').trim();\n  const lines = rawCap.split(/\\r?\\n/).map(l => l.replace(/\\s+/g, ' ').trim()).filter(Boolean);\n  const first = lines[0] || 'Post senza caption';\n  const title = first.length > 110 ? first.slice(0, 110) + '…' : first;\n  const flat = rawCap.replace(/\\s+/g, ' ').trim();\n  const excerpt = flat.length > 240 ? flat.slice(0, 240) + '…' : flat;\n  return {\n    title,\n    caption_excerpt: excerpt,\n    media_type: fmtLabel[p.media_type] || p.media_type || 'Post',\n    timestamp: p.timestamp || '',\n    like_count: Number(p.like_count || 0),\n    comments_count: Number(p.comments_count || 0),\n    permalink: p.permalink || ''\n  };\n});\n\nreturn [{ json: {\n  found: true,\n  username: bd.username,\n  name: bd.name || bd.username,\n  category: 'Test Sessione',\n  followers_count: followers,\n  followers_delta: 0,\n  media_count: mediaCount,\n  sample_posts: n,\n  avg_likes: avgLikes,\n  avg_comments: avgComments,\n  engagement_rate_est: er,\n  top_post_likes: topPost ? Number(topPost.like_count || 0) : 0,\n  top_post_permalink: topPost ? (topPost.permalink || '') : '',\n  posts_per_day: postsPerDay,\n  posts_per_week: postsPerWeek,\n  avg_hours_between_posts: avgHours,\n  peak_hour_rome: peakHour,\n  top_format: topFmt,\n  collected_at: collectedAt,\n  snapshot_id: `PREVIEW_${bd.username}_${dateTag}`,\n  captions_digest: snippets.map((s, i) => `${i + 1}. ${s}`).join('\\n'),\n  recent_posts: recentPosts,\n  session_only: true\n} }];"
      }
    },
    {
      "id": "m17p-if-found",
      "name": "IF Profile Found",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        1220,
        0
      ],
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 2
          },
          "conditions": [
            {
              "id": "cond-found",
              "leftValue": "={{ $json.found }}",
              "rightValue": true,
              "operator": {
                "type": "boolean",
                "operation": "true",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      }
    },
    {
      "id": "m17p-resp-404",
      "name": "Respond Not Found",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [
        1460,
        180
      ],
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ $json.response }}",
        "options": {
          "responseCode": 404,
          "responseHeaders": {
            "entries": [
              {
                "name": "Access-Control-Allow-Origin",
                "value": "*"
              },
              {
                "name": "Cache-Control",
                "value": "no-store"
              }
            ]
          }
        }
      }
    },
    {
      "id": "m17p-gemini",
      "name": "Gemini Topic & Tag Analyzer",
      "type": "@n8n/n8n-nodes-langchain.googleGemini",
      "typeVersion": 1.2,
      "onError": "continueRegularOutput",
      "position": [
        1460,
        -60
      ],
      "parameters": {
        "messages": {
          "values": [
            {
              "content": "=Sei un analista di social media marketing italiano. Analizza gli ultimi 25 post Instagram del profilo @{{ $json.username }}.\nCaption estratte:\n{{ $json.captions_digest }}\n\nRispondi SOLO con JSON valido (senza markdown) con queste 3 chiavi esatte:\n- \"topics\": array di 4-5 argomenti editoriali ricorrenti (brevi, in italiano, max 3 parole ciascuno)\n- \"generated_tags\": array di 6-8 hashtag strategici in italiano pertinenti (con # iniziale, senza spazi)\n- \"editorial_note\": una frase sintetica (max 140 caratteri) sullo stile editoriale osservato."
            }
          ]
        },
        "modelId": {
          "value": "models/gemini-3-flash-preview",
          "__rl": true,
          "mode": "list",
          "cachedResultName": "Gemini 3 Flash Preview"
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
      "id": "m17p-finalize",
      "name": "Finalize & Cache Preview",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1700,
        -60
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const DAILY_LIMIT = 10;\nconst base = $('Normalize Preview Metrics').first().json;\nconst aiResp = $input.first().json || {};\n\nlet parsed = {};\ntry {\n  const rawText = aiResp.content?.parts?.[0]?.text || aiResp.text || '';\n  parsed = typeof rawText === 'string' && rawText.trim()\n    ? JSON.parse(rawText.replace(/^```json\\s*|\\s*```$/g, ''))\n    : aiResp;\n} catch (e) {\n  parsed = {};\n}\n\nconst topics = Array.isArray(parsed.topics) ? parsed.topics.map(x => String(x).trim()).filter(Boolean).slice(0, 5) : [];\nconst generatedTags = Array.isArray(parsed.generated_tags)\n  ? parsed.generated_tags.map(x => String(x).trim()).filter(Boolean).map(t => t.startsWith('#') ? t : '#' + t).slice(0, 8)\n  : [];\nconst editorialNote = parsed.editorial_note ? String(parsed.editorial_note).trim() : '';\n\nconst competitor = {\n  snapshot_id: base.snapshot_id,\n  collected_at: base.collected_at,\n  username: base.username,\n  name: base.name,\n  category: 'Test Sessione',\n  followers_count: base.followers_count,\n  followers_delta: 0,\n  media_count: base.media_count,\n  sample_posts: base.sample_posts,\n  avg_likes: base.avg_likes,\n  avg_comments: base.avg_comments,\n  engagement_rate_est: base.engagement_rate_est,\n  top_post_likes: base.top_post_likes,\n  top_post_permalink: base.top_post_permalink,\n  posts_per_day: base.posts_per_day,\n  posts_per_week: base.posts_per_week,\n  avg_hours_between_posts: base.avg_hours_between_posts,\n  peak_hour_rome: base.peak_hour_rome,\n  top_format: base.top_format,\n  topics,\n  generated_tags: generatedTags,\n  editorial_note: editorialNote,\n  recent_posts: Array.isArray(base.recent_posts) ? base.recent_posts : [],\n  session_only: true\n};\n\nconst store = $getWorkflowStaticData('global');\nconst today = $now.setZone('Europe/Rome').toFormat('yyyy-MM-dd');\nif (store.date !== today) {\n  store.date = today;\n  store.count = 0;\n  store.cache = {};\n}\nstore.count = (typeof store.count === 'number' ? store.count : 0) + 1;\nstore.cache[String(base.username).toLowerCase()] = competitor;\n\nreturn [{ json: {\n  ok: true,\n  cached: false,\n  quota_used: store.count,\n  quota_limit: DAILY_LIMIT,\n  competitor\n} }];"
      }
    },
    {
      "id": "m17p-resp-ok",
      "name": "Respond Preview OK",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [
        1940,
        -60
      ],
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ $json }}",
        "options": {
          "responseCode": 200,
          "responseHeaders": {
            "entries": [
              {
                "name": "Access-Control-Allow-Origin",
                "value": "*"
              },
              {
                "name": "Cache-Control",
                "value": "no-store"
              }
            ]
          }
        }
      }
    }
  ],
  "connections": {
    "Webhook POST Preview": {
      "main": [
        [
          {
            "node": "Validate PIN & Rate Limit",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Validate PIN & Rate Limit": {
      "main": [
        [
          {
            "node": "IF Proceed to API",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "IF Proceed to API": {
      "main": [
        [
          {
            "node": "IG Business Discovery (GET)",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Respond Immediate (Auth/Cache/Limit)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "IG Business Discovery (GET)": {
      "main": [
        [
          {
            "node": "Normalize Preview Metrics",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Normalize Preview Metrics": {
      "main": [
        [
          {
            "node": "IF Profile Found",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "IF Profile Found": {
      "main": [
        [
          {
            "node": "Gemini Topic & Tag Analyzer",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Respond Not Found",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Gemini Topic & Tag Analyzer": {
      "main": [
        [
          {
            "node": "Finalize & Cache Preview",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Finalize & Cache Preview": {
      "main": [
        [
          {
            "node": "Respond Preview OK",
            "type": "main",
            "index": 0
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
