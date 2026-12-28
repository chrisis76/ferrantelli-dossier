# 02 — Workflow n8n: Pubblicazione Post & Lettura Metriche (Insights)

> Specifiche operative dei due workflow n8n del **Modulo 16**, più i due tool Python da aggiungere a `meta_mcp_server.py`.

---

## 1. Workflow A — `Social Publish Demo` (Facebook Pages)

### Architettura dei nodi
1. **`Manual Trigger`** (oppure `Schedule Trigger` / `Google Sheets Trigger` che legge le righe con `stato = pronto`).
2. **`HTTP Request` (`POST`):**
   * **URL:** `https://graph.facebook.com/v27.0/{{ $env.META_PAGE_ID }}/feed`
   * **Send Body:** `JSON`
   * **Body di esempio (immediato):**
     ```json
     {
       "message": "Post di test pubblicato automaticamente dal Marketing Lab tramite n8n.",
       "link": "https://tuo-sito-lab.github.io/",
       "access_token": "{{ $env.META_PAGE_ACCESS_TOKEN }}"
     }
     ```
   * **Body di esempio (programmato):**
     ```json
     {
       "message": "Post programmato via API.",
       "published": false,
       "scheduled_publish_time": 1767225600,
       "access_token": "{{ $env.META_PAGE_ACCESS_TOKEN }}"
     }
     ```
3. **`Google Sheets (Append / Update Row)`:** salva `post_id` (restituito da Meta come `{{ $json.id }}`), data/ora e aggiorna `stato = pubblicato`.

---

## 2. Workflow B — `Post Stats Monitor` (Lettura Insights + Telegram)

Ricorda che per leggere like, commenti e visualizzazioni **dentro Facebook** il Pixel non c'entra nulla: si usano solo le API `GET`.

### Architettura dei nodi
1. **`Schedule Trigger`:** ogni giorno alle `20:00` (`Europe/Rome`).
2. **`Google Sheets (Get Rows)`:** recupera i `post_id` pubblicati negli ultimi 7 giorni.
3. **`HTTP Request 1` (`GET` Engagement):**
   ```text
   https://graph.facebook.com/v27.0/{{ $json.post_id }}?fields=reactions.summary(true),comments.summary(true),shares&access_token={{ $env.META_PAGE_ACCESS_TOKEN }}
   ```
4. **`HTTP Request 2` (`GET` Insights aggregati):**
   ```text
   https://graph.facebook.com/v27.0/{{ $json.post_id }}/insights?metric=post_impressions_unique,post_clicks&access_token={{ $env.META_PAGE_ACCESS_TOKEN }}
   ```
   *(Nota: Meta aggiorna occasionalmente i nomi delle metriche Insights tra versioni diverse della Graph API; in caso di errore verifica l'elenco aggiornato nella documentazione ufficiale.)*
5. **`Code` (JavaScript):** formatta i numeri in HTML leggibile.
6. **`Telegram (Send Message)`:** invia il riepilogo serale sullo stesso bot usato nei Moduli 12 e 14.

### Cosa puoi sapere vs cosa resta privato
* **Accessibile:** numero di *impressions*, *reach*, reazioni/like, commenti, condivisioni, clic sui link e testo dei commenti pubblici.
* **Inaccessibile (privacy):** **chi** ha letto/visualizzato il post senza lasciare un'interazione esplicita.

---

## 3. Estensione opzionale del server MCP (`meta_mcp_server.py`)

Da affiancare ai 12 tool già presenti nel Modulo 14:
* **`publish_page_post(page_id, message, link=None, scheduled_time=None)`** — effettua il `POST` su `/{page_id}/feed` usando il `PAGE_ACCESS_TOKEN` letto da `x.env`.
* **`get_page_post_stats(post_id)`** — interroga `reactions.summary(true),comments.summary(true),shares` e `/insights` restituendo un dizionario compatto leggibile da VS Code / Antigravity.