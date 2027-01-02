# Modulo 17 — Competitor Intelligence (Facebook & Instagram), Tool di Mercato & Strategia Ads

## Obiettivo
Costruire un sistema leggero di **monitoraggio passivo dei competitor su Facebook e Instagram** (simile alla funzione base di software come **Metricool**), sapere quando conviene usare un tool pronto rispetto a n8n (**Build vs Buy**) e completare la preparazione strategica sulle piattaforme pubblicitarie (**Meta Blueprint** e **Google Skillshop**).

---

## Cosa studiare
1. **Competitor Analysis via API ufficiali (Instagram & Facebook):**
   * **Instagram Business Discovery API** (`business_discovery.username(...)`): richiede il proprio `IG_USER_ID` professionale (Creator o Business) e i permessi `instagram_basic` + `pages_show_list` (flusso Facebook Login) per leggere follower, bio, numero post, like e commenti di altri account pubblici Business/Creator.
   * **Dati pubblici Facebook** e **Meta Ad Library**: per osservare frequenza di pubblicazione, interazioni pubbliche, creatività e testi degli annunci attivi dei concorrenti.
   * **Visibilità e privacy:** il monitoraggio passivo via API o tool esterni **non invia notifiche al competitor** e non lascia tracce nei suoi Insights.
2. **Mappa "Build vs Buy" (software pronti vs n8n):**
   * *Gratis / nativo:* Meta Business Suite.
   * *Multi-social e reportistica:* Metricool, Buffer, Later, PostPickr, Hootsuite, Sprout Social.
   * *Automazione DM e commenti:* Manychat.
3. **Percorso di studio parallelo (ex Fase 3 della Roadmap):**
   * **Meta Blueprint:** logica *Discovery*, aste Meta, *Learning Phase*, *Creative Strategy*, attribuzione *click-through* vs *view-through* e *Special Ad Categories*.
   * **Google Skillshop:** logica *Intent (Search)*, keyword/match type, *Quality Score*, *Smart Bidding*, *GA4* e attribuzione *data-driven*.

---

## Piano di attuazione pratica — Completato (Gennaio 2027)
1. **Step 1 — Tracker Competitor Instagram su `MarketingLab_Meta_DB` + n8n (`Modulo17_Competitor_Monitor`, ID `voxFcxPHsc3JVavK`):**
   * Create le schede `4_Competitor_Target` (3 benchmark pubblici italiani: `@giallozafferano`, `@will_ita`, `@geopop`) e `5_Competitor_Storico` (18 colonne).
   * Interrogazione reale tramite **Business Discovery API `v27.0`** sugli ultimi **25 post pubblici** per profilo (`followers_count`, `media_count`, `like_count`, `comments_count`, `media_type`, `timestamp`, `caption`, `permalink`).
2. **Step 2 — Analisi Ritmo, Temi & Tag Gemini AI + Report Telegram:**
   * Calcolo automatico di `followers_delta`, `engagement_rate_est`, `posts_per_day`, `posts_per_week`, `avg_hours_between_posts` e `top_format`.
   * Nodo **Gemini AI (`gemini-3-flash-preview`)** che legge le caption per estrarre argomenti ricorrenti e hashtag strategici, con riepilogo settimanale su **Telegram**.
3. **Step 3 — Dashboard Web Live/Statica & Test Competitor al volo con PIN:**
   * Pagina [`index.html`](./index.html) con diagramma SVG a 6 passaggi, grafici, tabella, card editoriali AI, elenco espandibile degli ultimi 10 post (titolo e caption) e **form di test solo sessione** protetto da **PIN** + **tetto 10 analisi/giorno** + **cache giornaliera** (`Modulo17_Competitor_Preview_Webhook (POST)`, ID `eGiftAiCx8i5qwJf`).

---

## Struttura della documentazione del Modulo 17
* [`DOC.md`](./DOC.md) — Documentazione operativa completa (workflow n8n, database, dashboard, sicurezza OPSEC).
* [`modulo_17_competitor_analysis_instagram_facebook_api.md`](./modulo_17_competitor_analysis_instagram_facebook_api.md) — Funzionamento tecnico della **Business Discovery API (Instagram)** e dei dati pubblici **Facebook**, permessi richiesti, dati visibili vs privati e flusso n8n/Sheets.
* [`modulo_17_mappa_build_vs_buy.md`](./modulo_17_mappa_build_vs_buy.md) — Confronto tra software pronti (Metricool, Buffer, Manychat, ecc.) e automazioni custom n8n/Python.
* [`modulo_17_piano_studio_blueprint_e_skillshop.md`](./modulo_17_piano_studio_blueprint_e_skillshop.md) — Scaletta mirata di studio parallelo Meta Blueprint vs Google Skillshop con link ufficiali.