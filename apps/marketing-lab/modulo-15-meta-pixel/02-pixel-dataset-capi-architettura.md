# 02 — Meta Pixel, Dataset e Conversions API (CAPI)

> Scheda teorico-operativa sul funzionamento del **Meta Pixel**, sulla differenza rispetto alla **Conversions API (CAPI)** e sulla **deduplicazione tramite `event_id`**.

---

## 1. Cos'è il Meta Pixel (e il Dataset)

Il **Meta Pixel** è uno script JavaScript installato nel `<head>` del sito web per registrare le azioni dei visitatori e inviarle a Meta Ads. In **Events Manager**, Meta ha unificato gli eventi web, app e offline dentro un contenitore chiamato **Dataset** (il *Dataset ID* coincide con il *Pixel ID*).

Un invio del Pixel trasporta tipicamente:
* **Evento:** `PageView` (automatico) più eventi standard (`ViewContent`, `AddToCart`, `InitiateCheckout`, `Purchase`, `Lead`, `CompleteRegistration`, `Contact`) o personalizzati.
* **Chiavi di abbinamento:** cookie proprietari `_fbp` (identificatore browser Meta) e `_fbc` (ID clic da annuncio), IP, User-Agent e — se attivo l'*Advanced Matching* — dati di prima parte hashati in **SHA-256** (es. email, telefono).
* **Parametri di contesto:** es. `value`, `currency`, `content_ids`, `content_type`.

A cosa alimenta questi dati dentro Meta Ads:
* **Ottimizzazione delle campagne** verso l'evento desiderato (`Lead`, `Purchase`, ecc.).
* **Custom Audiences** (retargeting di visitatori o chi ha abbandonato un form/carrello).
* **Lookalike Audiences** (nuovi utenti simili a chi ha già convertito).

---

## 2. Perché affiancare Pixel e Conversions API (CAPI)

La CAPI **non cattura né intercetta il Pixel**. Sono **due strade parallele e indipendenti** che inviano lo stesso evento a Meta:

1. **Strada 1 — Meta Pixel (Browser → Meta):** gira nel browser dell'utente; può essere bloccata da ad-blocker, restrizioni cookie (es. ITP su Safari) o limitazioni privacy (ATT su iOS).
2. **Strada 2 — CAPI (Server / n8n → Meta):** chiamata diretta server-to-server dietro le quinte; gli ad-blocker del browser non vedono questa comunicazione e non possono fermarla.

### Comportamento nei due casi reali
* **Se il Pixel viene bloccato:** Meta riceve comunque l'evento dalla **CAPI**.
* **Se il Pixel non viene bloccato:** Meta riceve entrambi gli invii; per evitare doppi conteggi usa la **deduplicazione**.

---

## 3. Regola della deduplicazione (`event_id`)

Per fare in modo che Meta riconosca e unisca i due invii in un'unica conversione:
* Entrambi devono usare lo **stesso `event_name`** (case-sensitive, es. `Lead`).
* Entrambi devono allegare lo **stesso `event_id`** univoco (lato Pixel si chiama `eventID`, lato CAPI si chiama `event_id`).
* I due invii devono arrivare entro la finestra di deduplicazione prevista da Meta (generalmente fino a 48 ore).

---

## 4. Siti statici (senza backend) e Privacy UE

### Siti statici (es. GitHub Pages)
Su un sito statico non è presente un server backend e **non si deve chiamare la CAPI dal browser**, sia perché si esporrebbe il token `META_ACCESS_TOKEN`, sia perché i blocchi del browser resterebbero attivi. Si utilizza un intermediario:
* **Webhook di n8n** (architettura scelta per il Marketing Lab).
* **Google Tag Manager Server-Side (sGTM + Stape)**.
* **Funzione serverless** (es. Cloudflare Workers o Netlify Functions).

### Consenso cookie (UE)
Per gli utenti europei, quando il consenso ai cookie marketing viene rifiutato nel banner, sia il Meta Pixel (incluso l'Advanced Matching) sia l'inoltro marketing verso la CAPI dovrebbero essere fermati in coerenza con la propria informativa privacy.

---

## 5. Documentazione ufficiale di riferimento

* **Meta Pixel (Developers):** [developers.facebook.com/documentation/meta-pixel](https://developers.facebook.com/documentation/meta-pixel)
* **Conversions API (Developers):** [developers.facebook.com/documentation/ads-commerce/conversions-api](https://developers.facebook.com/documentation/ads-commerce/conversions-api)
* **Marketing API Overview (Developers):** [developers.facebook.com/documentation/ads-commerce/marketing-api](https://developers.facebook.com/documentation/ads-commerce/marketing-api)
* **Meta Developer Documentation:** [developers.facebook.com/docs/](https://developers.facebook.com/docs/)
* **Guida installazione Pixel (Business Help):** [facebook.com/business/help/952192354843755](https://www.facebook.com/business/help/952192354843755)
* **Google Ads Certifications (Skillshop IT):** [Catalogo certificazioni Google Ads](https://skillshop.exceedlms.com/student/catalog/list?category_ids=2844-google-ads-certifications%3Fuse_local%3Dtrue&locale=it)