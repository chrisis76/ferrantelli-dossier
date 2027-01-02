# Modulo 15 — Meta CAPI v27.0 + Google GA4 Measurement Protocol — Workflow n8n (Guida & JSON Importabile)

> **Come importare in n8n in 30 secondi:**
> 1. Completa i prerequisiti API nella **[Guida Setup da Zero](../GUIDA_SETUP_DA_ZERO.md)** (e nella pagina interattiva **[Setup & Link Console](../setup-e-link/index.html)**).
> 2. Clicca **`📋 Copia`** sul blocco JSON qui sotto (tutti gli ID personali e le credenziali sono già stati sanitizzati con placeholder `TUO_...`).
> 3. Apri un workflow vuoto su **n8n** (`http://localhost:5678`), premi **`Ctrl + V`** sulla tela, collega le tue credenziali e sostituisci eventuali placeholder `TUO_...`.

- **[🔍 Cerca su Google guida aggiornata n8n per questo workflow](https://www.google.com/search?q=come%20creare%20workflow%20n8n%20Meta%20Conversions%20API%20SHA-256%20Google%20Analytics%204%20Measurement%20Protocol%202027)**
- **[📄 Torna al DOC.md del modulo](./DOC.md)**

---

## 1. `Modulo15_Meta_GA4_CAPI_Bridge (POST)`

**Cosa fa:** Riceve eventi Lead/Purchase via Webhook POST, verifica consent_marketing (GDPR), calcola hash SHA-256, invia in parallelo a Meta CAPI v27.0 (Test Events/Prod) e GA4 MP e logga su Google Sheets (6_CAPI_Log).

**Nodi inclusi (9):** `Webhook POST Lead/CAPI` (webhook) → `Validate & Build Payloads` (code) → `IF Consent Granted` (if) → `Respond GDPR Blocked` (respondToWebhook) → `Send Meta CAPI v27.0` (httpRequest) → `Send GA4 Measurement Protocol` (httpRequest) → `Assemble Audit Row & Response` (code) → `Append 6_CAPI_Log` (googleSheets) → `Respond CAPI Result` (respondToWebhook)

```json
{
  "name": "Modulo15_Meta_GA4_CAPI_Bridge (POST)",
  "nodes": [
    {
      "id": "m15-hook",
      "name": "Webhook POST Lead/CAPI",
      "webhookId": "lead-meta-capi",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [
        0,
        120
      ],
      "parameters": {
        "httpMethod": "POST",
        "path": "lead-meta-capi",
        "responseMode": "responseNode",
        "options": {
          "allowedOrigins": "*"
        }
      }
    },
    {
      "id": "m15-validate",
      "name": "Validate & Build Payloads",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        240,
        120
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "function sha256(ascii) {\n  function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }\n  const mathPow = Math.pow, maxWord = mathPow(2, 32), lengthProperty = 'length';\n  let i, j, result = '';\n  const words = [], asciiBitLength = ascii[lengthProperty] * 8;\n  let hash = sha256.h = sha256.h || [], k = sha256.k = sha256.k || [], primeCounter = k[lengthProperty];\n  const isComposite = {};\n  for (let candidate = 2; primeCounter < 64; candidate++) {\n    if (!isComposite[candidate]) {\n      for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;\n      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;\n      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;\n    }\n  }\n  ascii += '\\x80';\n  while (ascii[lengthProperty] % 64 - 56) ascii += '\\x00';\n  for (i = 0; i < ascii[lengthProperty]; i++) {\n    j = ascii.charCodeAt(i);\n    words[i >> 2] |= j << ((3 - i) % 4) * 8;\n  }\n  words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);\n  words[words[lengthProperty]] = (asciiBitLength);\n  for (j = 0; j < words[lengthProperty];) {\n    const w = words.slice(j, j += 16), oldHash = hash;\n    hash = hash.slice(0, 8);\n    for (i = 0; i < 64; i++) {\n      const w15 = w[i - 15], w2 = w[i - 2];\n      const a = hash[0], e = hash[4];\n      const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);\n      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));\n      hash = [(temp1 + temp2) | 0].concat(hash);\n      hash[4] = (hash[4] + temp1) | 0;\n    }\n    for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;\n  }\n  for (i = 0; i < 8; i++) {\n    for (j = 3; j + 1; j--) {\n      const b = (hash[i] >> (j * 8)) & 255;\n      result += ((b < 16) ? 0 : '') + b.toString(16);\n    }\n  }\n  return result;\n}\nconst DEFAULT_TEST_CODE = \"TUO_META_TEST_EVENT_CODE\";\n\nconst input = $input.first().json || {};\nlet body = input.body ?? input;\nif (typeof body === 'string') {\n  try { body = JSON.parse(body); } catch (e) { body = {}; }\n}\n\nconst consent = body.consent_marketing === true || String(body.consent_marketing).toLowerCase() === 'true';\nconst eventName = String(body.event_name || 'Lead').trim();\nconst actionSource = body.action_source === 'physical_store' ? 'physical_store' : 'website';\nconst eventId = String(body.event_id || `ev_${Date.now()}`).trim();\nconst testEventCode = (body.test_event_code !== undefined) ? String(body.test_event_code).trim() : String(DEFAULT_TEST_CODE || '').trim();\n\nif (!consent) {\n  return [{ json: {\n    proceed: false,\n    response: {\n      ok: true,\n      blocked_by_gdpr: true,\n      event_id: eventId,\n      event_name: eventName,\n      action_source: actionSource,\n      message: 'Consenso marketing negato (consent_marketing=false): nessun evento inviato a Meta CAPI o Google GA4.'\n    }\n  } }];\n}\n\n\n\nconst emailRaw = String(body.email || '').trim().toLowerCase();\nconst phoneRaw = String(body.phone || '').replace(/\\D/g, '');\nconst emHash = emailRaw ? sha256(emailRaw) : '';\nconst phHash = phoneRaw ? sha256(phoneRaw) : '';\n\nconst userData = {};\nif (emHash) userData.em = [emHash];\nif (phHash) userData.ph = [phHash];\nif (actionSource === 'website') {\n  if (body.fbp) userData.fbp = String(body.fbp).trim();\n  if (body.fbc) userData.fbc = String(body.fbc).trim();\n  const fwd = input.headers?.['x-forwarded-for'] || '';\n  const ip = String(fwd).split(',')[0].trim();\n  if (ip) userData.client_ip_address = ip;\n  if (input.headers?.['user-agent']) userData.client_user_agent = String(input.headers['user-agent']);\n}\n\nconst eventTime = Math.floor(Date.now() / 1000);\nconst valNum = body.value !== undefined && body.value !== '' ? Number(body.value) : null;\nconst currency = String(body.currency || 'EUR').toUpperCase();\n\nconst metaEvent = {\n  event_name: eventName,\n  event_time: eventTime,\n  event_id: eventId,\n  action_source: actionSource,\n  user_data: userData,\n};\nif (actionSource === 'website' && body.event_source_url) {\n  metaEvent.event_source_url = String(body.event_source_url);\n}\nif (valNum !== null && !Number.isNaN(valNum)) {\n  metaEvent.custom_data = { value: valNum, currency };\n}\n\nconst metaPayload = { data: [metaEvent] };\nif (testEventCode) metaPayload.test_event_code = testEventCode;\n\nconst ga4EventName = eventName.toLowerCase() === 'purchase' ? 'purchase' : 'generate_lead';\nconst ga4Params = {\n  event_id: eventId,\n  action_source: actionSource,\n  engagement_time_msec: 100,\n  debug_mode: 1,\n};\nif (valNum !== null && !Number.isNaN(valNum)) {\n  ga4Params.value = valNum;\n  ga4Params.currency = currency;\n}\nif (ga4EventName === 'purchase') {\n  ga4Params.transaction_id = eventId;\n}\n\nconst clientId = String(body.ga_client_id || '555.mklab15').trim();\nconst ga4Payload = {\n  client_id: clientId,\n  events: [{ name: ga4EventName, params: ga4Params }],\n};\n\nreturn [{ json: {\n  proceed: true,\n  logged_at: $now.setZone('Europe/Rome').toISO(),\n  event_id: eventId,\n  event_name: eventName,\n  action_source: actionSource,\n  consent_marketing: true,\n  em_sha256: emHash,\n  ph_sha256: phHash,\n  event_time: eventTime,\n  value: valNum ?? '',\n  currency: valNum !== null ? currency : '',\n  test_event_code: testEventCode,\n  meta_payload: metaPayload,\n  ga4_payload: ga4Payload,\n} }];"
      }
    },
    {
      "id": "m15-if-consent",
      "name": "IF Consent Granted",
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
              "id": "cond-consent",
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
      "id": "m15-resp-gdpr",
      "name": "Respond GDPR Blocked",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [
        740,
        280
      ],
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ $json.response }}",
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
    },
    {
      "id": "m15-http-meta",
      "name": "Send Meta CAPI v27.0",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        740,
        20
      ],
      "parameters": {
        "method": "POST",
        "url": "https://graph.facebook.com/v27.0/TUO_META_DATASET_ID/events",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={{ $json.meta_payload }}",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "Meta CAPI Token (Mod15)"
        }
      }
    },
    {
      "id": "m15-http-ga4",
      "name": "Send GA4 Measurement Protocol",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "onError": "continueRegularOutput",
      "position": [
        980,
        20
      ],
      "parameters": {
        "method": "POST",
        "url": "https://www.google-analytics.com/mp/collect?measurement_id=TUO_GA4_MEASUREMENT_ID",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpQueryAuth",
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={{ $('Validate & Build Payloads').first().json.ga4_payload }}",
        "options": {}
      },
      "credentials": {
        "httpQueryAuth": {
          "id": "SOSTITUISCI_CON_TUA_CREDENZIALE_N8N",
          "name": "GA4 MP Secret (Mod15)"
        }
      }
    },
    {
      "id": "m15-assemble",
      "name": "Assemble Audit Row & Response",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1220,
        20
      ],
      "parameters": {
        "mode": "runOnceForAllItems",
        "jsCode": "const base = $('Validate & Build Payloads').first().json;\nconst metaResp = $('Send Meta CAPI v27.0').first().json || {};\nconst ga4Resp = $('Send GA4 Measurement Protocol').first().json || {};\n\nconst metaOk = Number(metaResp.events_received || 0) >= 1;\nconst metaStatus = metaOk\n  ? `OK (events_received=${metaResp.events_received}, fbtrace=${metaResp.fbtrace_id || ''})`\n  : `ERR (${metaResp.error?.message || metaResp.message || 'verifica token/dataset'})`;\n\nconst ga4Err = ga4Resp.error?.message || (ga4Resp.statusCode && ga4Resp.statusCode >= 400 ? `HTTP ${ga4Resp.statusCode}` : '');\nconst ga4Status = ga4Err ? `ERR (${ga4Err})` : 'OK (HTTP 204 accepted)';\n\nconst sheetRow = {\n  logged_at: base.logged_at,\n  event_id: base.event_id,\n  event_name: base.event_name,\n  action_source: base.action_source,\n  consent_marketing: 'TRUE',\n  em_sha256: base.em_sha256,\n  ph_sha256: base.ph_sha256,\n  value: base.value,\n  currency: base.currency,\n  meta_status: metaStatus,\n  ga4_status: ga4Status,\n  test_event_code: base.test_event_code,\n};\n\nconst browserResponse = {\n  ok: true,\n  blocked_by_gdpr: false,\n  event_id: base.event_id,\n  event_name: base.event_name,\n  action_source: base.action_source,\n  event_time: base.event_time,\n  em_sha256: base.em_sha256,\n  ph_sha256: base.ph_sha256,\n  test_event_code: base.test_event_code,\n  meta: { ok: metaOk, events_received: metaResp.events_received || 0, fbtrace_id: metaResp.fbtrace_id || '', status: metaStatus },\n  ga4: { ok: !ga4Err, status: ga4Status },\n  meta_payload: base.meta_payload,\n  ga4_payload: base.ga4_payload,\n};\n\nreturn [{ json: { ...sheetRow, _browser_response: browserResponse } }];"
      }
    },
    {
      "id": "m15-sheets",
      "name": "Append 6_CAPI_Log",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 4.5,
      "onError": "continueRegularOutput",
      "position": [
        1460,
        20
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
          "value": "6_CAPI_Log"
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
      "id": "m15-resp-ok",
      "name": "Respond CAPI Result",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [
        1700,
        20
      ],
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ $('Assemble Audit Row & Response').first().json._browser_response }}",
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
    "Webhook POST Lead/CAPI": {
      "main": [
        [
          {
            "node": "Validate & Build Payloads",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Validate & Build Payloads": {
      "main": [
        [
          {
            "node": "IF Consent Granted",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "IF Consent Granted": {
      "main": [
        [
          {
            "node": "Send Meta CAPI v27.0",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Respond GDPR Blocked",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send Meta CAPI v27.0": {
      "main": [
        [
          {
            "node": "Send GA4 Measurement Protocol",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send GA4 Measurement Protocol": {
      "main": [
        [
          {
            "node": "Assemble Audit Row & Response",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Assemble Audit Row & Response": {
      "main": [
        [
          {
            "node": "Append 6_CAPI_Log",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Append 6_CAPI_Log": {
      "main": [
        [
          {
            "node": "Respond CAPI Result",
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
