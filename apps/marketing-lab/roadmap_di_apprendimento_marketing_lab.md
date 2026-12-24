# Roadmap di Apprendimento — Digital Marketing, Tracking, Ads & Automazione

Documento di riferimento completo che raccoglie:
1. **Stato dell'arte del laboratorio** (moduli già realizzati e flussi attivi).
2. **Strategia per fare pratica su piattaforme reali** (sandbox ufficiali e ambienti sicuri).
3. **Roadmap progressiva di studio e pratica** per passare dalle simulazioni ai dati reali.

---

## Parte 1 — Cosa abbiamo già costruito (Moduli 01–09)

Il progetto **Marketing Lab** è un ambiente didattico e operativo modulare basato su HTML, CSS e JavaScript puro (ospitabile su GitHub Pages e testabile in locale con VS Code + Live Server), integrato con **n8n**.

### Mappa dei moduli
| Modulo | Focus | Stato | File principali |
| :--- | :--- | :--- | :--- |
| **01 - Tracking & Fondamenta** | Eventi base e `window.dataLayer` | In corso | `index.html`, `js/tracking.js`, `docs/01_modulo_tracking.md` |
| **02 - SEO, GEO & Dati Strutturati** | Ottimizzazione per motori e AI | In attesa | `docs/02_modulo_seo_geo.md` |
| **03 - Paid Media, UTM & Tool** | Parametri UTM e link tracciati | In attesa | `docs/03_modulo_utm_ads.md` |
| **04 - Dashboard Read-Only** | Visualizzazione sintetica dati | In attesa | `docs/04_modulo_dashboard.md` |
| **06 - Lead & Funnel** | Acquisizione lead, attribuzione `utm_*` e invio a n8n | Attivo | `modulo-06-lead-funnel/` (workflow `lead-demo`) |
| **07 - Monetizzazione & AdSense** | Calcolo **CTR**, **CPC**, **eCPM**, **RPM pagina** con **scorporo IVA** | Attivo | `modulo-07-monetizzazione-adsense/index.html`, `DOC.md`, `metriche-adsense.md` |
| **08 - Costi Campagne & Operativi** | Registro **Meta Ads**, **Google Ads**, **Tool/SaaS** con **scorporo IVA** e **CPL** | Attivo | `modulo-08-costi-campagne/index.html`, `DOC.md`, `metriche-costi-iva.md` |
| **09 - Report Costi/Ricavi & n8n** | Consolidamento Mod. 06/07/08, **Margine**, **ROI**, **ROAS**, **Saldo IVA** e invio a **Telegram** | Attivo | `modulo-09-report-costi-ricavi/index.html`, `DOC.md` |

### Architettura dati e automazioni attive
- **Persistenza locale (`localStorage`):**
  - `marketing_lab_mod06_leads` → lead e parametri UTM del Modulo 06.
  - `m07_adsense_snapshots` → snapshot ricavi (imponibile + aliquota IVA) del Modulo 07.
  - `m08_costs_entries` → spese campagne e operative (imponibile + aliquota IVA, clic e lead) del Modulo 08.
- **Gestione fiscale uniforme:** scorporo IVA automatico (`Imponibile = Totale ÷ (1 + Aliquota/100)`) con default `22%`; tutte le metriche di marketing (**CPC**, **eCPM**, **RPM**, **CPL**, **ROI**, **ROAS**) sono calcolate sull'imponibile netto, mentre il **Saldo IVA** è gestito separatamente.
- **Navigazione incrociata:** header compatti allineati su desktop per saltare direttamente tra **Mod. 07**, **Mod. 08** e **Mod. 09**.
- **Workflow n8n separati:**
  1. **`lead-demo` (Modulo 06):** real-time per ogni singolo lead inviato.
  2. **`Report Costi-Ricavi Mod. 09`:** `Webhook (POST)` → `Code` (didascalia + grafico a barre QuickChart) → `Telegram (Send Photo)`.
     - *Regola di sicurezza:* il Bot Token di Telegram resta sempre solo nelle credenziali di n8n, mai nel codice front-end.

---

## Parte 2 — Stack modulare vs Software "tutto in uno"

Per imparare davvero come funziona il digital marketing moderno conviene mantenere uno **stack modulare** invece di affidarsi subito a un singolo gestionale *all-in-one*:

- **Raccolta e tracciamento:** `window.dataLayer` → **Google Tag Manager (GTM)** → **GA4** (+ Pixel / CAPI Meta).
- **Acquisizione e CRM:** form/landing page → **n8n** → CRM (es. EspoCRM) o Google Sheets.
- **Reportistica e BI:** **Looker Studio** collegato a GA4, fogli Google o esportazioni CSV.
- **Automazione e notifiche:** **n8n** + **Telegram** / email.

Comprendere come i dati fluiscono tra questi strumenti rende facile adattarsi a qualsiasi software aziendale in futuro.

---

## Parte 3 — Come testare su piattaforme reali senza rischi

Evita account falsi o "usa e getta" (spesso bloccati da Google e Meta). Usa invece questi ambienti ufficiali:

1. **Google Analytics 4 — Demo Account (gratuito, dati reali):**
   - Accesso in sola lettura a due proprietà reali (*Google Merchandise Store* e *Flood-It!*).
   - Ideale per esercitarsi su funnel, segmentazione, attribution e collegamenti a **Looker Studio**.
2. **Meta Ads — Sandbox Mode (ufficiale per API):**
   - Da *Meta for Developers* → prodotto *Marketing API* → attiva la **Sandbox Mode**.
   - Crea un account pubblicitario di test senza metodo di pagamento per provare chiamate API da **n8n** senza spendere soldi né erogare annunci.
3. **Interfacce Ads (Meta Business Suite & Google Ads):**
   - Usa il tuo account reale creando campagne **in bozza o in pausa** per prendere confidenza con strutture, pubblici, keyword e offerte.
   - Su Meta puoi testare la *Conversions API (CAPI)* tramite la scheda **Test Events** del Pixel/Dataset.

---

## Parte 4 — Roadmap progressiva per continuare ad apprendere

### Fase 1 — Analytics & Dashboard (GA4 + Looker Studio)
- [ x] Attiva il **GA4 Demo Account**.
- [ x] Esplora i report di *Acquisizione traffico* (sorgente/mezzo, campagne UTM) e crea una *Esplorazione funnel*.
- [x ] Collega GA4 a **Looker Studio** e costruisci una dashboard con KPI principali (utenti, sessioni, conversioni, ricavi).

### Fase 2 — Tag Management & Tracking Reale (GTM + GDPR)
- [ x] Crea un container gratuito su **Google Tag Manager**.
- [x ] Collegalo al tuo **Marketing Lab** su GitHub Pages e usa la modalità **Preview (Tag Assistant)**.
- [ x] Configura attivatori e tag per clic, invii form e lettura dei parametri `utm_*` da `window.dataLayer`.
- [ ] Approfondisci la logica del **Consenso GDPR / CMP** (*Consent Mode*).

### Fase 3 — Piattaforme Ads & Certificazioni Gratuite
- [ ] **Google Skillshop:** segui i corsi gratuiti su *Google Ads Search*, *Measurement* e *GA4*.
- [ ] **Meta Blueprint:** studia le basi di *Ads Manager*, struttura delle campagne (Campagna → Gruppo di inserzioni → Inserzione) e *Media Buying*.
- [ ] Riprendi e completa i moduli teorici rimasti in attesa nel laboratorio (**02 SEO/GEO**, **03 Paid Media/UTM**, **04 Dashboard Read-Only**).

### Fase 4 — Test reale con micro-budget (opzionale)
- [ ] Lancia una piccola campagna reale (es. 20–50 € su un contenuto o progetto personale) per osservare:
  - approvazione annunci e tempi di erogazione;
  - aste, CPC, CTR e CPM reali rispetto alle simulazioni;
  - discrepanze tra i dati della piattaforma Ads e quelli di GA4;
  - fatturazione reale (IVA vs *reverse charge*).

### Fase 5 — Automazione avanzata (n8n + API reali)
- [ ] Aggiungi un ramo parallelo al workflow del Modulo 09 per salvare uno storico mensile su **Google Sheets**.
- [ ] Passa dal *Test URL* al **Production URL** del Webhook n8n e sperimenta uno **Schedule Trigger** per report periodici automatici.
- [ ] Prova a leggere dati reali in n8n tramite **GA4 Data API** o **Meta Marketing API (Sandbox)**.

---

## Checklist rapida per la manutenzione del progetto
- Quando modifichi i dati di esempio nel codice, fai `Ctrl + F5` e clicca **Ripristina esempi** per sovrascrivere i vecchi dati rimasti in `localStorage`.
- Tieni sempre separati i workflow n8n per funzioni diverse (lead in tempo reale vs report economici periodici).
- Aggiorna il `README.md` principale man mano che attivi i moduli **02**, **03** e **04**.