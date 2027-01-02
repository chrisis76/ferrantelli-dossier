# Guida ai Database Google Sheets del Marketing Lab (Schema & Template Scaricabili)

> Tutto il Marketing Lab si appoggia a **soli 2 fogli Google Sheets** su Google Drive, progettati per funzionare come un vero database relazionale leggero a **0 €/mese**, condiviso tra tutti i workflow n8n e le dashboard HTML.

---

## Download Rapido Template Puliti (Pronti per Google Drive)

Scarica i template `.xlsx` (contengono **solo le intestazioni esatte + 1 riga di esempio anonima**, zero dati privati):

1. **[⬇ Scarica `MarketingLab_Meta_DB_template.xlsx`](./setup-e-link/templates/MarketingLab_Meta_DB_template.xlsx)** *(7 schede · Moduli 15, 16, 17, 18)*
2. **[⬇ Scarica `MarketingLab_Storico_Mod09_template.xlsx`](./setup-e-link/templates/MarketingLab_Storico_Mod09_template.xlsx)** *(2 schede · Moduli 09 e 12)*

### Come ricrearli identici su Google Drive (30 secondi)
1. Apri [Google Sheets](https://docs.google.com/spreadsheets/) → **Foglio di lavoro vuoto**.
2. Menu **File → Importa → Carica** → trascina il file `.xlsx` scaricato → scegli **"Sostituisci foglio di lavoro"** → **Importa dati**.
3. Rinomina il file (`MarketingLab_Meta_DB` oppure `Marketing Lab - Storico Mod 09`).
4. Controlla in **File → Impostazioni**:
   - **Impostazioni internazionali:** `Italia`
   - **Fuso orario:** `(GMT+01:00) Roma` (`Europe/Rome`)
5. Copia lo **`SPREADSHEET_ID`** dall'URL (`https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`) e inseriscilo nei nodi Google Sheets dei tuoi workflow n8n.

---

## 1. Foglio Principale: `MarketingLab_Meta_DB` (7 Schede)

### Scheda `0_Config` (Parametri globali AI & GitHub · Mod. 18)
Struttura chiave-valore (`key`, `value`, `notes`):
- `github_owner`, `github_repo`, `github_branch`, `github_media_folder`
- `brand_tone`, `max_hashtags`, `allowed_pillars`, `allowed_hooks`, `allowed_ctas`
- `page_id`, `ig_user_id` *(solo ID pubblici, mai token!)*

### Scheda `1_Calendario` (26 colonne · Piano Editoriale · Mod. 18)
`post_id`, `created_at`, `status` (`DRAFT` / `APPROVED` / `SCHEDULED` / `PUBLISHED` / `REJECTED`), `channel` (`FB` / `IG` / `BOTH`), `format` (`TEXT` / `LINK` / `IMAGE` / `REEL`), `media_urls`, `duration_sec`, `external_link`, `caption_opt_1`, `caption_opt_2`, `caption_opt_3`, `caption_final`, `pillar`, `hook_type`, `cta`, `tags`, `publish_at` *(ISO `Europe/Rome`)*, `published_at`, `fb_post_id`, `ig_media_id`, `ig_permalink`, `fb_permalink`, `notes`, `ai_model`, `source_msg_id`, `chat_id`.

### Scheda `2_Metrics_Log` (23 colonne · Performance Post · Mod. 18)
`log_id`, `post_id`, `platform` (`IG`/`FB`), `snapshot_window`, `collected_at`, `reach`, `views`, `likes`, `comments`, `shares`, `saved`, `total_interactions`, `avg_watch_time_ms`, `total_watch_time_ms`, `video_10s_views`, `video_complete_views`, `post_clicks`, `engagement_rate`, `save_rate`, `share_rate`, `watch_time_pct`, `profile_visits`, `follows_from_post`.
> **Nota formattazione:** formatta le 4 colonne percentuali (`engagement_rate`, `save_rate`, `share_rate`, `watch_time_pct`) come **Percentuale (`0,00%`)**: n8n scrive i rapporti in scala decimale `0–1` (es. `0,0452` → `4,52%`).

### Scheda `3_Audience_Audit` (11 colonne · Follower & Orari Migliori · Mod. 18)
`audit_id`, `collected_at`, `platform` (`IG`/`FB`), `followers_total`, `followers_delta`, `top_cities`, `top_countries`, `top_age_gender`, `best_hours_rome`, `best_days`, `notes`.
> **Nota:** `best_hours_rome` viene usato dal **Smart Schedule** del Modulo 18 per consigliare gli orari ottimali separati per Instagram e Facebook.

### Scheda `4_Competitor_Target` (4 colonne · Lista Competitor · Mod. 17)
`username`, `category`, `active` (`TRUE`/`FALSE`), `notes`.
- Modificando gli `@username` in questa scheda cambi i profili monitorati senza toccare una riga di codice.

### Scheda `5_Competitor_Storico` (18 colonne · Benchmark & Tag AI · Mod. 17)
`snapshot_id`, `collected_at`, `username`, `name`, `followers_count`, `followers_delta`, `media_count`, `avg_likes`, `avg_comments`, `engagement_rate_est`, `top_post_likes`, `top_post_permalink`, `posts_per_day`, `posts_per_week`, `avg_hours_between_posts`, `top_format`, `topics`, `generated_tags`.

### Scheda `6_CAPI_Log` (12 colonne · Audit Server-Side · Mod. 15)
`logged_at`, `event_id`, `event_name`, `action_source` (`website`/`physical_store`), `consent_marketing`, `em_sha256`, `ph_sha256`, `value`, `currency`, `meta_status`, `ga4_status`, `test_event_code`.

---

## 2. Foglio Economico: `Marketing Lab - Storico Mod 09` (2 Schede)

### Scheda `Storico` (Log invii dal Modulo 09)
`timestamp`, `periodo`, `lead_totali`, `ricavi_imponibile`, `ricavi_iva`, `costi_ads_imponibile`, `costi_tool_imponibile`, `costi_iva`, `margine_netto`, `roi_pct`, `roas`, `saldo_iva`, `note`.

### Scheda `Riepilogo` (Aggregazione letta dal Modulo 12)
Tabella sintetica con formule (`SOMMA` / `MEDIA` sulla scheda `Storico`) letta il 1° del mese dal workflow schedulato `Riepilogo Mensile Mod. 09` e unita ai dati reali di **GA4 Data API**.
