# Modulo 19 — Osservatorio Paragoni Software (Marketing Lab vs SaaS)

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Un osservatorio aggiornabile che confronta tutti i 18 moduli del tuo Marketing Lab (0 €/mese) con 14 software SaaS famosi (Adspirer, Adalysis, Metricool, Sprout Social, Zapier, Supermetrics, Stape, Semrush, ecc.) per sapere sempre quando conviene costruire e quando comprare.

## Come ricrearlo passo passo (Guida Didattica)

1. Raccogli i software di mercato da confrontare in `data/software_comparisons.json` (prezzi, piano free, punti di forza SaaS vs Lab, verdetto).
2. Mappa ogni modulo del Marketing Lab (01–18) ai servizi equivalenti.
3. Usa `index.html` per filtrare per categoria/modulo o fare un confronto diretto Testa a Testa.
4. Ogni volta che nasce un nuovo tool, aggiungi 1 record nel JSON e la dashboard si aggiorna da sola.
<!-- MKLAB:DIDACTIC:END -->

---

Modulo dedicato al confronto strutturato e aggiornabile tra tutti i **18 moduli del Marketing Lab** e i principali **software/servizi SaaS di mercato** (Ads AI/MCP, PPC Audit, Social Media Management, Competitor Intelligence, Automation, BI, Tracking/CAPI, GDPR, CRM e SEO).

## Componenti del Modulo
- **[`data/software_comparisons.json`](./data/software_comparisons.json):** database JSON unico con la mappa dei moduli (`Mod. 01`–`Mod. 18`) e le schede dettagliate di **14 software/categorie SaaS** (inclusi **Adspirer**, **Adalysis**, **Metricool**, **Meta Business Suite**, **Buffer/Later/PostPickr**, **Sprout Social/Hootsuite**, **Manychat**, **Zapier/Make**, **Supermetrics/Funnel.io**, **Triple Whale/Hyros**, **Stape/Elevar**, **Cookiebot/Iubenda**, **HubSpot/ActiveCampaign**, **Semrush/Ahrefs**).
- **[`index.html`](./index.html):** dashboard interattiva client-side (0 tracker, 0 CDN esterne, 0 segreti) con KPI di risparmio stimato, filtri per **Categoria**, **Modulo Marketing Lab** e **ricerca testuale**, comparatore diretto **"Testa a Testa"** (SaaS vs Marketing Lab) e matrice completa Moduli 01–18.
- **[`paragoni_software_report.md`](./paragoni_software_report.md):** report analitico in Markdown con approfondimento dedicato ad Adspirer e Adalysis, tabella comparativa completa e guida all'aggiornamento.

## Manutenzione
Ogni volta che emerge un nuovo strumento di mercato (o cambia un piano prezzi), basta aggiungere/aggiornare il record in `data/software_comparisons.json` e la dashboard `index.html` riflette automaticamente il confronto aggiornato.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Meta Ad Library (Libreria Inserzioni)](https://www.facebook.com/ads/library/)** — Ispezione pubblica e gratuita delle inserzioni attive dei competitor su Facebook e Instagram.
- **[Google Looker Studio](https://lookerstudio.google.com/)** — Creazione dashboard BI visuali collegate a GA4 e Google Sheets.
- **[Netlify Dashboard (Deploy sito)](https://app.netlify.com/)** — Pubblicazione automatica da GitHub del sito statico e delle pagine Marketing Lab.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Osservatorio interattivo Build vs Buy con KPI di risparmio stimato, comparatore diretto 'Testa a Testa' (SaaS vs Marketing Lab), filtri per categoria/modulo/ricerca e matrice cliccabile Moduli 01–18 + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Database JSON unico `data/software_comparisons.json` (14 software SaaS + mappa 18 moduli), facilmente aggiornabile senza toccare l'HTML.
- **Perché l'abbiamo costruito così:** Fornisce una bussola oggettiva per decidere quando costruire con il Marketing Lab e quando acquistare un software di mercato.
- **Alternative possibili:** Mantenere una tabella comparativa su Notion, Airtable o Google Sheets.
