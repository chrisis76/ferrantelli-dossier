# 03 — Laboratorio Pratico: Form Statico → n8n → Meta CAPI (Simulazione)

> Implementazione di riferimento per il **Marketing Lab** su sito statico (GitHub Pages): genera un `event_id` condiviso, simula il Pixel lato browser (`fbqMock`) in assenza di Business Portfolio e prepara il payload JSON valido per la **Meta Conversions API `v27.0`**.

---

## 1. Sequenza dei nodi nel workflow n8n

1. **`Webhook` (`POST`)**
   * Path: `lead-meta-capi`
   * Riceve il JSON inviato dal form HTML (`event_id`, `event_name`, `email`, `phone`, `fbp`, `fbc`, `event_source_url`, `consent_marketing`).
2. **`IF` (Controllo consenso)**
   * Condizione: `{{ $json.body.consent_marketing }}` uguale a `true`.
   * *Falso:* interrompe il flusso (nessun invio marketing a Meta).
   * *Vero:* prosegue al nodo `Code`.
3. **`Code` (JavaScript — normalizzazione e SHA-256)**
   * Normalizza email e telefono, calcola l'hash `SHA-256`, imposta `event_time` in secondi Unix e costruisce il payload JSON conforme alla CAPI `v27.0`.
4. **`HTTP Request` (`POST`)**
   * *In produzione (con Business Portfolio e Dataset ID):*
     * URL: `https://graph.facebook.com/v27.0/{{ $env.META_DATASET_ID }}/events`
     * Query param `access_token` salvato nelle credenziali/variabili d'ambiente di n8n.
   * *In simulazione (senza Business Portfolio):*
     * Invio a un endpoint di test (es. **webhook.site**) oppure salvataggio su **Google Sheets** per ispezionare JSON ed `event_id`.
5. **Verifica deduplicazione in simulazione**
   * Confronta l'`event_id` stampato in console da `window.fbqMock` con quello ricevuto nel payload finale di n8n.

---

## 2. Script completo HTML / JavaScript (Form + Mock Pixel)

```javascript
function getCookie(name) {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
}

// Mock locale del Meta Pixel per testare in console senza Dataset / Business Portfolio
window.fbqMock = function (action, eventName, params, options) {
  console.log("[MOCK PIXEL BROWSER]", {
    action,
    event_name: eventName,
    event_id: options?.eventID,
    params,
  });
};

document.getElementById("lead-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const phone = document.getElementById("phone").value.trim();
  const consentGiven = true; // Collegare al flag reale del banner cookie

  // 1. Genera un ID univoco condiviso tra Pixel (Browser) e CAPI (Server/n8n)
  const eventId = `lead_${crypto.randomUUID()}`;

  // 2. STRADA 1: Pixel reale se presente, altrimenti mock in console
  if (consentGiven) {
    if (typeof fbq === "function") {
      fbq("track", "Lead", {}, { eventID: eventId });
    } else {
      window.fbqMock("track", "Lead", {}, { eventID: eventId });
    }
  }

  // 3. STRADA 2: Invio al Webhook n8n
  const payload = {
    event_id: eventId,
    event_name: "Lead",
    event_source_url: window.location.href,
    email,
    phone,
    fbp: consentGiven ? getCookie("_fbp") : null,
    fbc: consentGiven ? getCookie("_fbc") : null,
    consent_marketing: consentGiven,
  };

  await fetch("https://TUO-DOMINIO-N8N/webhook/lead-meta-capi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
});
```

---

## 3. Codice completo del nodo `Code` in n8n (supporta `website` e `physical_store`)

```javascript
const crypto = require("crypto");
const input = $input.first().json;
const body = input.body || input;

const sha256 = (val) =>
  crypto.createHash("sha256").update(val).digest("hex");

// Normalizzazione richiesta da Meta
const email = (body.email || "").trim().toLowerCase();
const phone = (body.phone || "").replace(/\D/g, ""); // solo cifre con prefisso (es. 393331234567)

const userData = {};
if (email) userData.em = [sha256(email)];
if (phone) userData.ph = [sha256(phone)];
if (body.fbp) userData.fbp = body.fbp;
if (body.fbc) userData.fbc = body.fbc;

const actionSource = body.action_source || "website";
if (actionSource === "website") {
  userData.client_ip_address =
    input.headers?.["x-forwarded-for"]?.split(",")[0]?.trim() || "";
  userData.client_user_agent = input.headers?.["user-agent"] || "";
}

const eventObj = {
  event_name: body.event_name || "Lead",
  event_time: Math.floor(Date.now() / 1000),
  event_id: body.event_id,
  action_source: actionSource,
  user_data: userData,
};

if (actionSource === "website" && body.event_source_url) {
  eventObj.event_source_url = body.event_source_url;
}
if (body.value !== undefined && body.currency) {
  eventObj.custom_data = {
    value: Number(body.value),
    currency: body.currency,
  };
}

return [
  {
    json: {
      data: [eventObj],
      // Con Business Portfolio attivo, usare temporaneamente in Events Manager -> Test Events:
      // test_event_code: "TEST12345",
    },
  },
];
```

---

## 4. Checklist di validazione del payload JSON

- [ ] `event_name` identico e case-sensitive tra Pixel e CAPI (es. `"Lead"` o `"Purchase"`).
- [ ] `event_id` identico tra invio Browser (`eventID`) e invio Server (`event_id`), univoco per ogni azione.
- [ ] `event_time` espresso come intero Unix timestamp in **secondi** (non millisecondi).
- [ ] `em` e `ph` formattati come array di stringhe esadecimali **SHA-256** (mai in chiaro).
- [ ] `action_source` impostato su `"website"` per form web oppure `"physical_store"` per Stripe Terminal/POS.
- [ ] `test_event_code` usato solo durante il debug in *Test Events* e rimosso prima di andare live.
- [ ] Nessun `META_ACCESS_TOKEN` presente nel codice client-side o committato su Git.