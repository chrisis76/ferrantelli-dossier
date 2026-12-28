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

## Piano di attuazione pratica (3 step)
1. **Step 1 — Tracker Competitor Instagram & Facebook su Google Sheets + n8n (`Competitor Snapshot`):**
   * Creare una scheda `Target` su Google Sheets con 3–5 username di account Instagram pubblici (Business/Creator) e/o Pagine Facebook di nicchia.
   * Creare un workflow schedulato (giornaliero o settimanale) che interroga la **Business Discovery API** di Instagram (o usa un mock JSON finché non è collegato un account IG) e salva una riga su `Storico_Competitor`.
2. **Step 2 — Confronto e Report Settimanale:**
   * Aggiungere un nodo `Code` in n8n che calcola il **delta settimanale** (crescita follower e media interazioni per canale) e segnala i *top post* su **Telegram**.
3. **Step 3 — Scheda di studio incrociata (Blueprint + Skillshop):**
   * Completare lo studio teorico parallelo collegando le metriche Meta (FB + IG) a quelle GA4 / Google Ads per spiegare le normali discrepanze di attribuzione.

---

## Struttura della documentazione del Modulo 17
* [`docs/01-competitor-analysis-api-vs-tool.md`](docs/01-competitor-analysis-api-vs-tool.md) — Funzionamento tecnico della **Business Discovery API (Instagram)** e dei dati pubblici **Facebook**, permessi richiesti, dati visibili vs privati e flusso n8n/Sheets.
* [`docs/02-mappa-tool-build-vs-buy.md`](docs/02-mappa-tool-build-vs-buy.md) — Confronto tra software pronti (Metricool, Buffer, Manychat, ecc.) e automazioni custom n8n/Python.
* [`docs/03-piano-studio-blueprint-skillshop.md`](docs/03-piano-studio-blueprint-skillshop.md) — Scaletta mirata di studio parallelo Meta Blueprint vs Google Skillshop con link ufficiali.