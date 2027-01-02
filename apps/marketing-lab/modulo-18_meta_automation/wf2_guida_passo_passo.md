# WF #2 — `Modulo18_Meta_Analytics_Sync` (Guida Passo-Passo)

## 1. Obiettivo e sicurezza
Il workflow **WF #2 (`Modulo18_Meta_Analytics_Sync`)** opera interamente in **sola lettura (`GET`)** verso le Meta Graph API: non pubblica né modifica nulla sugli account reali, quindi può essere testato subito in sicurezza.

È strutturato in **due rami paralleli**:
- **Ramo A — Metriche Post (`2_Metrics_Log`)**: legge i post `PUBLISHED` da `1_Calendario` e salva uno snapshot storico delle performance (inclusi watch time video, commenti, `profile_visits` e `follows_from_post`).
- **Ramo B — Audience Audit (`3_Audience_Audit`)**: interroga i profili IG e FB (tramite gli ID in `0_Config`) per tracciare follower totali, delta di crescita, ore di picco convertite in ora di Roma e dati demografici.

---

## 2. Setup iniziale e lettura `0_Config`
1. Crea un nuovo workflow in n8n chiamato **`Modulo18_Meta_Analytics_Sync`**.
2. Imposta **`Settings → Timezone → Europe/Rome`**.
3. Aggiungi un **`Manual Trigger`** per i test (da affiancare o sostituire a regime con uno **`Schedule Trigger`** giornaliero, es. alle `09:00`).
4. Collega **`Google Sheets` → `Get row(s) in sheet`** su **`MarketingLab_Meta_DB` → `0_Config`**.
5. Aggiungi un nodo **`Code`** (`Parse Config`) che trasforma le righe chiave/valore di `0_Config` in un unico oggetto JSON contenente `page_id` e `ig_user_id`.

---

## 3. Ramo A — Metriche Post (`2_Metrics_Log`)

### 3.1 Lettura post pubblicati
- **Nodo `Google Sheets` (`Get row(s) in sheet`)** su **`1_Calendario`** con filtro `status = PUBLISHED`.
- Attivare **`Always Output Data`** (oppure un nodo `If` che verifica la presenza di `post_id`) per evitare errori quando non ci sono ancora post pubblicati.
- Smistamento su due controlli in parallelo (`If`):
  - **Sotto-ramo IG:** se `ig_media_id` non è vuoto.
  - **Sotto-ramo FB:** se `fb_post_id` o `fb_video_id` non è vuoto.

### 3.2 Chiamate Meta Graph API — Instagram (`GET`)
1. **Dati base media:**

~~~text
GET https://graph.facebook.com/v21.0/{{ $json.ig_media_id }}?fields=id,media_type,media_product_type,timestamp,like_count,comments_count,permalink
~~~

2. **Insights base** *(impostare `On Error: Continue`)*:

~~~text
GET https://graph.facebook.com/v21.0/{{ $json.ig_media_id }}/insights?metric=reach,views,saved,shares,total_interactions,profile_visits,follows
~~~

3. **Insights video/Reels** *(solo se `media_product_type == 'REELS'` o `media_type == 'VIDEO'`, con `On Error: Continue`)*:

~~~text
GET https://graph.facebook.com/v21.0/{{ $json.ig_media_id }}/insights?metric=ig_reels_avg_watch_time,ig_reels_video_view_total_time
~~~

### 3.3 Chiamate Meta Graph API — Facebook (`GET`)
1. **Dati base + conteggio commenti** *(richiede Page Access Token permanente + `pages_read_engagement`)*:

~~~text
GET https://graph.facebook.com/v21.0/{{ $json.fb_post_id }}?fields=id,created_time,shares,reactions.summary(total_count),comments.summary(total_count)
~~~

2. **Insights post** *(con `On Error: Continue`)*:

~~~text
GET https://graph.facebook.com/v21.0/{{ $json.fb_post_id }}/insights?metric=post_impressions_unique,post_clicks
~~~

3. **Insights video** *(solo se `fb_video_id` è valorizzato, con `On Error: Continue`)*:

~~~text
GET https://graph.facebook.com/v21.0/{{ $json.fb_video_id }}/video_insights?metric=total_video_avg_time_watched,total_video_view_total_time,total_video_10s_views,total_video_complete_views
~~~

### 3.4 Normalizzazione KPI (`Code`) e scrittura su `2_Metrics_Log`
Un nodo **`Code`** normalizza i dati (IG o FB) nelle **23 colonne (`A1:W1`)** di **`2_Metrics_Log`**, calcolando in sicurezza (evitando divisioni per zero):
- `log_id`: `LOG_{post_id}_{platform}_{YYYYMMDD_HHmm}`
- `collected_at`: timestamp `Europe/Rome`
- `snapshot_window`: `24h`, `72h`, `7d`, `30d` oppure `manual`
- `engagement_rate`: `reach > 0 ? total_interactions / reach : 0`
- `save_rate`: `reach > 0 ? saved / reach : 0`
- `share_rate`: `reach > 0 ? shares / reach : 0`
- `watch_time_pct`: `duration_sec > 0 ? (avg_watch_time_ms / 1000) / duration_sec : 0`
- `profile_visits` e `follows_from_post` mappati direttamente dagli insights IG (0 su FB se non disponibili).

Infine, **`Google Sheets` → `Append row in sheet`** scrive la nuova riga su **`2_Metrics_Log`**.

---

## 4. Ramo B — Audience Audit (`3_Audience_Audit`)

### 4.1 Lettura storico precedente
- **`Google Sheets` → `Get row(s) in sheet`** su **`3_Audience_Audit`** (con `Always Output Data` attivo) per recuperare l'ultimo `followers_total` di `IG` e `FB` e calcolare `followers_delta` (alla prima esecuzione vale `0`).

### 4.2 Chiamate Meta Graph API — Instagram (`ig_user_id` da `0_Config`)
*(Tutte le chiamate `/insights` devono avere `On Error: Continue` per gestire account sotto i 100 follower senza bloccare il flusso.)*
1. **Follower totali:** `GET /v21.0/{ig_user_id}?fields=followers_count,media_count`
2. **Orari utenti online (24h):** `GET /v21.0/{ig_user_id}/insights?metric=online_followers&period=lifetime`
3. **Demografiche** (`metric=follower_demographics&period=lifetime&metric_type=total_value`):
   - `breakdown=city`
   - `breakdown=country`
   - `breakdown=age,gender`

### 4.3 Chiamate Meta Graph API — Facebook (`page_id` da `0_Config`)
1. **Follower / Fan Pagina:** `GET /v21.0/{page_id}?fields=followers_count,fan_count`
2. **Demografiche Pagina** *(con `On Error: Continue`)*: `GET /v21.0/{page_id}/insights?metric=page_follows_city,page_follows_country&period=day`

### 4.4 Conversione fuso orario (`Code`) e scrittura su `3_Audience_Audit`
Il nodo **`Code`** elabora le risposte per generare 2 righe (una `IG`, una `FB`) con le **11 colonne (`A1:K1`)** di **`3_Audience_Audit`**:
1. Converte le 24 ore di `online_followers` da **Pacific Time (`America/Los_Angeles`)** a **`Europe/Rome`** (tipicamente +9 ore, gestendo l'ora legale).
2. Estrae `peak_hours_rome` (Top 3 ore di picco, es. `12:00, 18:00, 21:00`).
3. Formatta in testo leggibile `top_cities`, `top_countries` e `top_age_gender` (Top 5).
4. Salva i JSON integrali in `online_hours_json` e `demographics_json`.
5. **`Google Sheets` → `Append row in sheet`** scrive le due righe su **`3_Audience_Audit`**.

---

## 5. Verifica rapida
1. **Ramo B:** premi **Execute workflow**; anche senza post in `1_Calendario`, controlla che compaiano subito 2 righe (`IG` e `FB`) in `3_Audience_Audit`.
2. **Ramo A:** per un test immediato senza pubblicare nulla di nuovo, puoi inserire una riga temporanea in `1_Calendario` con `status = PUBLISHED` e l'ID di un tuo vecchio post IG/FB già online.


---

## 6. Aggiornamenti & Fix Applicati in Produzione (`D5vfFLISWEM0MfDI` — 30 nodi, `v27.0`)
1. **Ramo B anti-duplicazione (`Extract Last Followers`):** inserito tra `Get Previous Audit` e `IG Profile (GET)` in modalità `runOnceForAllItems`; tutti i 7 nodi HTTP del Ramo B usano `$('Parse Config').first().json`.
2. **Allineamento colonne `2_Metrics_Log`:** rinominate `saves` → `saved` e `clicks` → `post_clicks` su entrambe le piattaforme.
3. **Supporto multi-post:** `Normalize Post Metrics (IG)` e `(FB)` impostati in modalità `runOnceForEachItem` con `.item.json`.
4. **Timezone & percentuali:** `collected_at = $now.setZone('Europe/Rome').toISO()` (ora solare/legale automatica) e `safePct` in scala decimale `0–1` (`toFixed(4)`).
5. **Fix metriche Reel `v27.0` (sbloccate `461` views reali):**
   - `IG Media Insights (GET)` aggiornato a `v27.0` con le 7 metriche valide sui Reel (`views,reach,likes,comments,shares,saved,total_interactions`, rimuovendo `profile_visits,follows` che invalidavano la chiamata).
   - `FB Video Insights (GET)` aggiornato a `v27.0` includendo `fb_reels_total_plays` mappata su `views` in `Normalize Post Metrics (FB)`.
