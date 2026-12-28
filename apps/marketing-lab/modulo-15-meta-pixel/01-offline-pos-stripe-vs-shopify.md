# 01 — Vendite Offline, POS e Strumenti di Terze Parti (Meta CAPI)

> Documentazione di riferimento del **Modulo 14 (`modulo-14-meta-sandbox`)** sulla transizione dai vecchi sistemi offline di Meta alla **Conversions API (CAPI)** unificata e sulle opzioni pratiche per collegare un negozio fisico o un e-commerce.

---

## 1. Come Meta gestisce oggi le vendite offline

La vecchia **Offline Conversions API** dedicata e gli *Offline Event Sets* separati sono stati dismessi:
* Nel **maggio 2024** è stata interrotta la creazione di nuovi offline event set.
* Nel **maggio 2025** è stata dismessa la vecchia Offline Conversions API.

Oggi Meta unifica eventi **web**, **app** e **offline** dentro un unico **Dataset** tramite la **Conversions API (CAPI)**. Per registrare una vendita avvenuta in negozio hai tre strade:

1. **Caricamento manuale CSV** in *Events Manager* (adatto per test o volumi bassi).
2. **Chiamata alla Conversions API** impostando `"action_source": "physical_store"` (per collegare un POS, un ERP, un gestionale o un workflow **n8n**).
3. **Connettore / Partner di terze parti** che sincronizza automaticamente ordini e pagamenti.

---

## 2. Confronto: Stripe Terminal vs Shopify / Shopline

*Nota: costi e integrazioni effettive possono variare in base al piano, al Paese e alle configurazioni del singolo esercente.*

| Aspetto | Stripe / Stripe Terminal (POS) | Shopify / Shopline |
| :--- | :--- | :--- |
| **Modello di costo** | Generalmente **a commissione per transazione** (nessun abbonamento mensile base obbligatorio; eventuale costo per l'hardware POS). | **Abbonamento mensile** per la piattaforma + commissioni sui pagamenti. |
| **Cosa include** | Pagamenti online e in negozio, API e webhook puliti. | E-commerce completo, catalogo, cassa web, POS e inventario unificato. |
| **Collegamento a Meta** | Non invia eventi automaticamente: serve un **ponte** (es. **n8n**, Zapier o Python) che ascolta il webhook. | Integrazione **quasi nativa** tramite app ufficiale *Facebook & Instagram* (Pixel + CAPI). |
| **Quando sceglierlo** | Quando vuoi controllo diretto sul flusso dati o il negozio usa già un gestionale proprio. | Quando il cliente vuole partire subito senza mantenere automazioni intermedie. |

---

## 3. Strumenti di terze parti più diffusi

* **Tracking server-side e invio CAPI:**
  * **Stape + Google Tag Manager server-side (sGTM)** — combinazione molto usata per leggerezza e costi contenuti.
  * **Elevar** — diffuso nel settore e-commerce per tracking server-side pronto all'uso.
  * **Segment** e **Tealium** — piattaforme CDP usate soprattutto da realtà medie/grandi.
* **Automazione no-code e pagamenti:**
  * **n8n** (scelta del Marketing Lab) e **Zapier** per intercettare webhook di pagamenti/CRM senza abbonamenti a connettori dedicati.
  * **Stripe** e **Shopline** per la gestione degli ordini e pagamenti.
* **Attribuzione avanzata (budget elevati / B2B):**
  * **Triple Whale**, **Hyros**, **Cometly** (soprattutto e-commerce).
  * **LeadJourney**, **Dreamdata** (soprattutto B2B/SaaS con chiusura vendita offline su CRM).

---

## 4. Flusso operativo: Stripe Terminal (POS) → n8n → Meta CAPI

Quando un cliente paga tramite lettore fisico **Stripe Terminal**:

1. **Stripe** invia un webhook `POST` a n8n sull'evento `payment_intent.succeeded` (oppure `checkout.session.completed`).
2. **n8n (`Webhook` Trigger)** riceve l'ID della transazione (`id`), l'importo in centesimi (`amount_received`), la valuta (`currency`) ed eventuale email (`receipt_email`).
3. **n8n (Nodo `Code`)** converte l'importo in unità standard (`amount / 100`), normalizza e applica **SHA-256** ai dati cliente e imposta `"action_source": "physical_store"`.
4. **n8n (`HTTP Request`)** invia il `POST` all'endpoint CAPI di Meta (o a un endpoint di test in fase di simulazione).

### Esempio di payload JSON verso Meta CAPI (`physical_store`)

```json
{
  "data": [
    {
      "event_name": "Purchase",
      "event_time": 1766876400,
      "event_id": "pi_3QxMockStripeId123",
      "action_source": "physical_store",
      "custom_data": {
        "currency": "EUR",
        "value": 49.90,
        "order_id": "pi_3QxMockStripeId123"
      },
      "user_data": {
        "em": ["<hash_sha256_email>"]
      }
    }
  ]
}
```