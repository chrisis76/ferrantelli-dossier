# Prompt Antigravity — Creazione WF #2 (`Modulo18_Meta_Analytics_Sync`)

Copia e incolla il blocco seguente in Antigravity:

~~~text
Crea un nuovo workflow n8n nell'istanza locale con le seguenti specifiche esatte:

- Nome workflow: Modulo18_Meta_Analytics_Sync
- Timezone (Settings): Europe/Rome
- Stato del workflow: NON pubblicare/attivare (lascialo in bozza per il primo test manuale)
- Database Google Sheets: documento "MarketingLab_Meta_DB" (usa la stessa credenziale Google Sheets già configurata in `Modulo18_Meta_Intake_AI_Telegram`, senza modificarla)
- Credenziale Meta: usa il Page Access Token permanente già configurato nelle credenziali Meta di n8n (oppure un placeholder chiaro `{{META_PAGE_ACCESS_TOKEN}}` se devi referenziarlo in HTTP Request)
- NON modificare i workflow esistenti (`Modulo18_Meta_Intake_AI_Telegram` e `Modulo18_Meta_Publisher_Auto`).

OBIETTIVO:
Workflow in SOLA LETTURA (`GET` verso Meta Graph API v21.0) con due rami paralleli:
- Ramo A: raccoglie le metriche dei post `PUBLISHED` da `1_Calendario` e aggiunge una riga snapshot in `2_Metrics_Log` (23 colonne A1:W1).
- Ramo B: raccoglie follower, delta crescita, fasce orarie online convertite in ora di Roma e demografiche per IG e FB, aggiungendo 2 righe (una `IG`, una `FB`) in `3_Audience_Audit` (11 colonne A1:K1).

STRUTTURA DEI NODI DA CREARE:

=== BLOCCO INIZIALE (COMUNE) ===
1. `Manual Trigger` (`When clicking 'Execute workflow'`)
2. `Google Sheets` — `Get row(s) in sheet` su `MarketingLab_Meta_DB` → scheda `0_Config`
3. `Code` (`Parse Config`): trasforma le righe chiave/valore di `0_Config` in un unico item JSON con `page_id` e `ig_user_id`.

Da `Parse Config` partono in parallelo il RAMO A e il RAMO B.

=== RAMO A — METRICHE POST (`2_Metrics_Log`) ===
A1. `Google Sheets` — `Get row(s) in sheet` su `1_Calendario` filtrato per `status = PUBLISHED` (abilita `alwaysOutputData: true`).
A2. `If` (`Has Published Posts`): verifica che `$json.post_id` non sia vuoto, così il ramo si ferma pulito se non ci sono ancora post pubblicati.
A3. Due rami in parallelo (così un post `BOTH` genera sia la riga IG che la riga FB):
   - Sotto-ramo IG (controllo `If` su `ig_media_id` non vuoto):
     - `HTTP Request` GET `https://graph.facebook.com/v21.0/{{ $json.ig_media_id }}?fields=id,media_type,media_product_type,timestamp,like_count,comments_count,permalink`
     - `HTTP Request` GET `https://graph.facebook.com/v21.0/{{ $json.ig_media_id }}/insights?metric=reach,views,saved,shares,total_interactions,profile_visits,follows` (`onError: "continueRegularOutput"`)
     - `If` (`Is Video/Reel`): se `media_product_type === 'REELS'` o `media_type === 'VIDEO'`, chiama `HTTP Request` GET `https://graph.facebook.com/v21.0/{{ $json.ig_media_id }}/insights?metric=ig_reels_avg_watch_time,ig_reels_video_view_total_time` (`onError: "continueRegularOutput"`).
   - Sotto-ramo FB (controllo `If` su `fb_post_id` non vuoto):
     - `HTTP Request` GET `https://graph.facebook.com/v21.0/{{ $json.fb_post_id }}?fields=id,created_time,shares,reactions.summary(total_count),comments.summary(total_count)`
     - `HTTP Request` GET `https://graph.facebook.com/v21.0/{{ $json.fb_post_id }}/insights?metric=post_impressions_unique,post_clicks` (`onError: "continueRegularOutput"`)
     - Se `fb_video_id` è presente, chiama `HTTP Request` GET `https://graph.facebook.com/v21.0/{{ $json.fb_video_id }}/video_insights?metric=total_video_avg_time_watched,total_video_view_total_time,total_video_10s_views,total_video_complete_views` (`onError: "continueRegularOutput"`).
A4. `Code` (`Normalize Post Metrics`): costruisce l'oggetto con tutte le 23 colonne esatte di `2_Metrics_Log` (`log_id`, `post_id`, `platform`, `collected_at`, `snapshot_window`, `reach`, `views`, `likes`, `comments`, `shares`, `saves`, `total_interactions`, `engagement_rate`, `save_rate`, `share_rate`, `clicks`, `avg_watch_time_ms`, `total_watch_time_ms`, `video_10s_views`, `video_complete_views`, `watch_time_pct`, `profile_visits`, `follows_from_post`).
    - Usa `Europe/Rome` per `collected_at`.
    - Evita divisioni per zero per `engagement_rate`, `save_rate`, `share_rate` e `watch_time_pct`.
A5. `Google Sheets` — `Append row in sheet` su `MarketingLab_Meta_DB` → scheda `2_Metrics_Log`.

=== RAMO B — AUDIENCE AUDIT (`3_Audience_Audit`) ===
B1. `Google Sheets` — `Get row(s) in sheet` su `3_Audience_Audit` (abilita `alwaysOutputData: true`) per leggere l'ultimo `followers_total` di `IG` e `FB` e calcolare `followers_delta` (0 se il foglio è vuoto).
B2. Chiamate Instagram (usando `ig_user_id` da `Parse Config`, tutte le `/insights` con `onError: "continueRegularOutput"`):
   - GET `https://graph.facebook.com/v21.0/{{ $('Parse Config').item.json.ig_user_id }}?fields=followers_count,media_count`
   - GET `https://graph.facebook.com/v21.0/{{ $('Parse Config').item.json.ig_user_id }}/insights?metric=online_followers&period=lifetime`
   - GET `https://graph.facebook.com/v21.0/{{ $('Parse Config').item.json.ig_user_id }}/insights?metric=follower_demographics&period=lifetime&metric_type=total_value&breakdown=city`
   - GET `https://graph.facebook.com/v21.0/{{ $('Parse Config').item.json.ig_user_id }}/insights?metric=follower_demographics&period=lifetime&metric_type=total_value&breakdown=country`
   - GET `https://graph.facebook.com/v21.0/{{ $('Parse Config').item.json.ig_user_id }}/insights?metric=follower_demographics&period=lifetime&metric_type=total_value&breakdown=age,gender`
B3. Chiamate Facebook (usando `page_id` da `Parse Config`, `/insights` con `onError: "continueRegularOutput"`):
   - GET `https://graph.facebook.com/v21.0/{{ $('Parse Config').item.json.page_id }}?fields=followers_count,fan_count`
   - GET `https://graph.facebook.com/v21.0/{{ $('Parse Config').item.json.page_id }}/insights?metric=page_follows_city,page_follows_country&period=day`
B4. `Code` (`Build Audience Audit Rows`):
   - Genera 2 item (uno per `platform: "IG"`, uno per `platform: "FB"`) con le 11 colonne esatte di `3_Audience_Audit`:
     `audit_id`, `collected_at`, `platform`, `followers_total`, `followers_delta`, `peak_hours_rome`, `top_cities`, `top_countries`, `top_age_gender`, `online_hours_json`, `demographics_json`.
   - Converte le 24 ore di `online_followers` (da Pacific Time `America/Los_Angeles` a `Europe/Rome`) e calcola `peak_hours_rome` (Top 3 ore di picco, es. `12:00, 18:00, 21:00`).
   - Formatta Top 5 per `top_cities`, `top_countries`, `top_age_gender` e salva i JSON integrali in `online_hours_json` e `demographics_json`.
   - Gestisce in modo sicuro risposte vuote (es. account sotto i 100 follower) senza generare errori.
B5. `Google Sheets` — `Append row in sheet` su `MarketingLab_Meta_DB` → scheda `3_Audience_Audit`.

Verifica alla fine che:
- Il fuso orario del workflow sia `Europe/Rome`.
- Tutti i nodi `/insights` abbiano `onError: "continueRegularOutput"`.
- I nomi delle colonne mappate corrispondano esattamente alle intestazioni di `2_Metrics_Log` e `3_Audience_Audit`.
Restituiscimi il riepilogo dei nodi creati e segnalami eventuali credenziali o placeholder da verificare prima di premere Execute workflow.
~~~