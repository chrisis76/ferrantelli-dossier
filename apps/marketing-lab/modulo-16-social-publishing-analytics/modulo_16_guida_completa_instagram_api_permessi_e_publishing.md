# 04 — Instagram API: Setup Completo, Permessi, Publishing & Insights

> Guida di riferimento completa del **Modulo 16** dedicata a **Instagram Graph API** per pubblicare contenuti (foto, Reels, Storie, caroselli), leggere metriche organiche e ottenere tutti i permessi necessari in modo gratuito con un account **Creator** o **Business**.

---

## 1. Requisiti preliminari (costo zero)
1. **Account Instagram professionale:** deve essere **Creator** o **Business** (non funziona su profili personali). Il passaggio è gratuito e rende il profilo pubblico.
   * Da app Instagram: *Impostazioni e attività → Tipo di account e strumenti → Passa a un account professionale*.
2. **App su Meta for Developers:** puoi riutilizzare la stessa app creata per il Modulo 14 (`Development Mode` è sufficiente per i tuoi account di test senza App Review).
3. **Aggiungere il prodotto Instagram:** nel pannello dell'app su Meta for Developers vai su *Add Product → Instagram* e scegli una delle due modalità di login (vedi sotto).

---

## 2. Le due modalità di autenticazione (Instagram Login vs Facebook Login)

Oggi Meta offre **due strade ufficiali** per usare le API di Instagram:

| Aspetto | **Instagram API with Instagram Login** (Consigliata per solo IG) | **Instagram API with Facebook Login** (Classica, ideale con FB + IG) |
| :--- | :--- | :--- |
| **Pagina Facebook richiesta?** | **No.** Funziona direttamente con l'account IG professionale. | **Sì.** L'account IG deve essere collegato a una Pagina Facebook. |
| **Endpoint base** | `https://graph.instagram.com/v27.0/` | `https://graph.facebook.com/v27.0/` |
| **Tipo di token** | Instagram User Access Token (da rinnovare a 60 gg via API). | User / Page Access Token o System User Token (Business Portfolio). |
| **Business Discovery (Competitor)** | Limitata rispetto al flusso FB Login. | **Completa** (consigliata per il Modulo 17). |
| **Permessi (Scopes)** | `instagram_business_basic`<br>`instagram_business_content_publish`<br>`instagram_business_manage_insights`<br>`instagram_business_manage_comments`<br>`instagram_business_manage_messages` | `instagram_basic`<br>`instagram_content_publish`<br>`instagram_manage_insights`<br>`instagram_manage_comments`<br>`pages_show_list`<br>`pages_read_engagement` |

*(Per il **Marketing Lab**, se vuoi gestire insieme **Facebook Pages + Instagram + Competitor Analysis del Modulo 17**, la scelta più comoda è **Instagram API with Facebook Login**, così usi lo stesso token e la stessa chiamata `graph.facebook.com/v27.0/`.)*

---

## 3. Come ottenere l'`IG_USER_ID` e il Token passo dopo passo

### Strada A — Flusso classico con Pagina Facebook (usando il Graph API Explorer)
1. Collega il tuo account Instagram Creator/Business alla tua Pagina Facebook di test (da *Meta Business Suite → Impostazioni → Account Instagram*).
2. Apri il [Graph API Explorer](https://developers.facebook.com/tools/explorer/), seleziona la tua app Meta e aggiungi i permessi:
   * `pages_show_list`
   * `pages_read_engagement`
   * `instagram_basic`
   * `instagram_content_publish`
   * `instagram_manage_insights`
   * `instagram_manage_comments`
3. Genera lo User Token e lancia:
   ```text
   GET https://graph.facebook.com/v27.0/me/accounts?fields=id,name,access_token,instagram_business_account{id,username}
   ```
4. Nella risposta JSON troverai:
   * `id` → il tuo **`PAGE_ID`** (Facebook)
   * `access_token` → il tuo **`PAGE_ACCESS_TOKEN`**
   * `instagram_business_account.id` → il tuo **`IG_USER_ID`** (Instagram)

### Strada B — Come ottenere un Token che dura 60 giorni (Long-Lived)
Nel flusso **Facebook Login**, puoi scambiare il token breve in uno da 60 giorni con:
```text
GET https://graph.facebook.com/v27.0/oauth/access_token
  ?grant_type=fb_exchange_token
  &client_id={APP_ID}
  &client_secret={APP_SECRET}
  &fb_exchange_token={SHORT_LIVED_USER_TOKEN}
```
Se invece usi un **System User** dentro un Business Portfolio, puoi generare un token che non scade.

---

## 4. Pubblicare su Instagram via API (Workflow n8n in 2 passaggi)

A differenza di Facebook, Instagram **richiede sempre 2 chiamate** (e l'immagine/video deve trovarsi su un **URL HTTPS pubblico**, perché è Meta a scaricarlo).

### Caso 1: Foto singola (solo JPEG)
1. **Step 1 — Crea contenitore (`POST`):**
   ```text
   POST https://graph.facebook.com/v27.0/{IG_USER_ID}/media
   ```
   Body JSON:
   ```json
   {
     "image_url": "https://tuo-sito-lab.github.io/assets/demo.jpg",
     "caption": "Post di test pubblicato su Instagram da n8n #marketinglab",
     "access_token": "{{ $env.META_PAGE_ACCESS_TOKEN }}"
   }
   ```
   Restituisce `{"id": "<CREATION_ID>"}`.

2. **Step 2 — Pubblica contenitore (`POST`):**
   ```text
   POST https://graph.facebook.com/v27.0/{IG_USER_ID}/media_publish
   ```
   Body JSON:
   ```json
   {
     "creation_id": "{{ $json.id }}",
     "access_token": "{{ $env.META_PAGE_ACCESS_TOKEN }}"
   }
   ```

### Caso 2: Reel (Video MP4)
1. **Step 1 — Crea contenitore Reel (`POST /{IG_USER_ID}/media`):**
   ```json
   {
     "media_type": "REELS",
     "video_url": "https://tuo-server-pubblico.it/demo-reel.mp4",
     "caption": "Reel di prova via API",
     "share_to_feed": true,
     "access_token": "{{ $env.META_PAGE_ACCESS_TOKEN }}"
   }
   ```
2. **Step 2 — Attesa elaborazione video (nodo `Wait` in n8n + check stato):**
   I video richiedono qualche secondo/minuto di elaborazione. Controlla lo stato finché `status_code` diventa `"FINISHED"`:
   ```text
   GET https://graph.facebook.com/v27.0/{CREATION_ID}?fields=status_code&access_token={{ $env.META_PAGE_ACCESS_TOKEN }}
   ```
3. **Step 3 — Pubblica (`POST /{IG_USER_ID}/media_publish`):** con il `creation_id`.

### Caso 3: Carosello (da 2 a 20 elementi)
1. Crea un contenitore per **ogni** foto/video aggiungendo `"is_carousel_item": true` (senza `caption`).
2. Crea un contenitore padre con `"media_type": "CAROUSEL"`, `"children": ["ID_1", "ID_2", ...]` e la `"caption"`.
3. Chiama `POST /{IG_USER_ID}/media_publish` con l'ID del contenitore padre.

### Controllare il limite giornaliero (100 post / 24h)
```text
GET https://graph.facebook.com/v27.0/{IG_USER_ID}/content_publishing_limit?fields=config,quota_usage&access_token={{ $env.META_PAGE_ACCESS_TOKEN }}
```

---

## 5. Leggere le statistiche di un post Instagram (Insights)

1. **Dati base del post (like e commenti):**
   ```text
   GET https://graph.facebook.com/v27.0/{IG_MEDIA_ID}?fields=id,caption,media_type,like_count,comments_count,timestamp,permalink&access_token={{ $env.META_PAGE_ACCESS_TOKEN }}
   ```
2. **Metriche approfondite (reach, saved, shares, views):**
   ```text
   GET https://graph.facebook.com/v27.0/{IG_MEDIA_ID}/insights?metric=reach,saved,shares,total_interactions&access_token={{ $env.META_PAGE_ACCESS_TOKEN }}
   ```
   *(I nomi delle metriche disponibili cambiano in base al `media_type` — es. foto vs Reel — e alla versione della Graph API.)*

---

## 6. Nodi n8n consigliati per il workflow Instagram
1. **`Manual Trigger`** o **`Google Sheets`** (riga con `stato = pronto`, `piattaforma = instagram`, `image_url`, `caption`).
2. **`HTTP Request 1` (`POST /{IG_USER_ID}/media`)** → ottiene `creation_id`.
3. **`Wait` (10 secondi per foto / 30-60s + loop check `status_code` per Reel)**.
4. **`HTTP Request 2` (`POST /{IG_USER_ID}/media_publish`)** → pubblica e ottiene `ig_media_id`.
5. **`Google Sheets (Update Row)`** → salva `ig_media_id` e aggiorna `stato = pubblicato`.