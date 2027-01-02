# Modulo 19 — Osservatorio Paragoni Software (Marketing Lab vs SaaS)

Modulo dedicato al confronto strutturato e aggiornabile tra tutti i **18 moduli del Marketing Lab** e i principali **software/servizi SaaS di mercato** (Ads AI/MCP, PPC Audit, Social Media Management, Competitor Intelligence, Automation, BI, Tracking/CAPI, GDPR, CRM e SEO).

## Componenti del Modulo
- **[`data/software_comparisons.json`](./data/software_comparisons.json):** database JSON unico con la mappa dei moduli (`Mod. 01`–`Mod. 18`) e le schede dettagliate di **14 software/categorie SaaS** (inclusi **Adspirer**, **Adalysis**, **Metricool**, **Meta Business Suite**, **Buffer/Later/PostPickr**, **Sprout Social/Hootsuite**, **Manychat**, **Zapier/Make**, **Supermetrics/Funnel.io**, **Triple Whale/Hyros**, **Stape/Elevar**, **Cookiebot/Iubenda**, **HubSpot/ActiveCampaign**, **Semrush/Ahrefs**).
- **[`index.html`](./index.html):** dashboard interattiva client-side (0 tracker, 0 CDN esterne, 0 segreti) con KPI di risparmio stimato, filtri per **Categoria**, **Modulo Marketing Lab** e **ricerca testuale**, comparatore diretto **"Testa a Testa"** (SaaS vs Marketing Lab) e matrice completa Moduli 01–18.
- **[`paragoni_software_report.md`](./paragoni_software_report.md):** report analitico in Markdown con approfondimento dedicato ad Adspirer e Adalysis, tabella comparativa completa e guida all'aggiornamento.

## Manutenzione
Ogni volta che emerge un nuovo strumento di mercato (o cambia un piano prezzi), basta aggiungere/aggiornare il record in `data/software_comparisons.json` e la dashboard `index.html` riflette automaticamente il confronto aggiornato.
