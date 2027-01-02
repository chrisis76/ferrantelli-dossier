# Modulo 19 — Osservatorio Paragoni Software: Marketing Lab vs Mercato SaaS

> **Ultimo aggiornamento:** 2 Gennaio 2027  
> **Database strutturato:** [`data/software_comparisons.json`](./data/software_comparisons.json) (alimenta la dashboard interattiva [`index.html`](./index.html))  
> **Riferimento collegato:** [`modulo_17_mappa_build_vs_buy.md`](../modulo-17-meta-competitor-intelligence/modulo_17_mappa_build_vs_buy.md)

Questo documento raccoglie e mantiene aggiornato il confronto sistematico tra i **18 moduli del Marketing Lab** (stack modulare proprietario basato su HTML/JS, Python, n8n, Google Sheets, Gemini AI, Meta API e GA4 Data API a **0 €/mese**) e i principali **software/servizi SaaS di mercato** paragonabili per una o più funzioni.

---

## 1. Focus Approfondito: Adspirer vs Adalysis vs Marketing Lab

### Adspirer (MCP AI Paid Media Manager)
* **Cos'è:** server MCP che collega assistenti AI (ChatGPT, Claude, Antigravity) a **Google Ads, Meta Ads, LinkedIn Ads, TikTok Ads, Amazon Ads, GA4, Google Search Console e Klaviyo**.
* **Piano Free:** 0 €/mese ma limitato a **15 tool call al mese** (una singola analisi complessa ne consuma spesso 4–6 → utile solo per testare lo strumento). Piani a pagamento da **\$49 a \$199/mese**.
* **Cosa fa in più del Marketing Lab:** connettori OAuth già pronti su 8+ piattaforme pubblicitarie e query cross-channel immediate senza scrivere script per ogni piattaforma.
* **Cosa fa in più il Marketing Lab:** nessun limite mensile a 0 €/mese, gestione completa social organico ed editoriale AI (Mod. 16 e 18), competitor intelligence Instagram con Gemini (Mod. 17), storico proprietario e automazioni schedulate Telegram.

### Adalysis (Co-pilota PPC per Agenzie)
* **Cos'è:** piattaforma verticale di audit, A/B testing e gestione **Google Ads**, **Microsoft Ads** (e **Meta Ads**) pensata per agenzie con budget elevati.
* **Piano Free:** **nessun piano gratuito permanente** (solo trial 30 giorni, in genere con requisito di almeno \$2.000/mese di spesa pubblicitaria storica). Piani a pagamento da **\$149/mese** (fino a \$50k/mese di ad spend, account e utenti illimitati).
* **Cosa fa in più del Marketing Lab:** 100+ audit automatici 24/7 su campagne Search/PMax (link rotti, sprechi budget, conflitti negative keyword, Quality Score), A/B testing statistico su annunci RSA, Budget Pacing e 50+ report white-label.
* **Cosa fa in più il Marketing Lab:** 0 €/mese senza spesa minima, tutto il mondo organico/editoriale/AI (Mod. 16–18), competitor intelligence Instagram (Mod. 17), tracking/GDPR e gestione fiscale IVA/ROI (Mod. 01–12).

---

## 2. Tabella Comparativa Generale (14 Software di Mercato)

| Software / Servizio | Categoria | Piano Free | Prezzo Indicativo | Moduli Lab Equivalenti | Verdetto Build vs Buy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Adspirer** | PPC & Ads AI | Sì (15 call/mese) | da \$49/mese | Mod. 03, 08, 09, 12, 14 | **Build** per uso continuo; Buy solo per 4+ canali Ads |
| **Adalysis** | PPC & Ads AI | No (trial 30gg) | da \$149/mese | Mod. 03, 08, 14 | **Buy** solo per agenzie con alto budget Search/PPC |
| **Metricool** | Social & Competitor | Sì (1 brand) | da ~18–22 €/mese | Mod. 16, 17, 18 | **Ibrido** (UI clienti vs AI custom Lab a 0 €) |
| **Meta Business Suite** | Social & Publishing | Sì (100% gratis) | 0 €/mese | Mod. 16, 18 | **Complementare** (inbox/storie manuali) |
| **Buffer / Later / PostPickr** | Social & Publishing | Sì (limitato) | da ~15–25 €/mese | Mod. 16, 18 | **Build** (Lab più ricco con AI e senza limiti post) |
| **Sprout Social / Hootsuite** | Social & Competitor | No (trial) | da \$99–\$199/mese | Mod. 16, 17, 18 | **Build** (enterprise sproporzionato per PMI/solo) |
| **Manychat** | CRM & Automation | Sì (1.000 contatti) | da \$15/mese | Mod. 16, 18 | **Complementare** (DM automatici su commenti IG) |
| **Zapier / Make** | CRM & Automation | Sì (100–1.000 op/m) | da ~10–29 €/mese | Mod. 05, 06, 09, 12, 16–18 | **Build** (n8n locale illimitato a 0 €/mese) |
| **Supermetrics / Funnel.io** | BI & Reporting | No (trial 14gg) | da ~39–99 €/mese | Mod. 04, 07, 08, 09, 12 | **Build** (n8n + GA4 + Sheets copre bene a 0 €) |
| **Triple Whale / Hyros** | Tracking & Attribution | No | da \$129–\$199/mese | Mod. 06, 08, 09, 15 | **Buy** solo su e-commerce ad alta spesa Ads |
| **Stape.io / Elevar** | Tracking & Attribution | Sì (10k req/m) | da ~20–150 €/mese | Mod. 01, 10, 15 | **Ibrido** (n8n per lead CAPI; Stape se serve sGTM) |
| **Cookiebot / Iubenda** | Tracking & Attribution | Sì (base) | da ~6–15 €/mese | Mod. 01, 11 | **Buy** in produzione se usi cookie di profilazione |
| **HubSpot / ActiveCampaign** | CRM & Automation | Sì (CRM base) | da ~20–45 €/mese | Mod. 05, 06, 10 | **Ibrido** (HubSpot Free ottimo per team vendite) |
| **Semrush / Ahrefs** | SEO & Competitor | Molto limitato | da \$129–\$139/mese | Mod. 02, 17 | **Complementare** (Buy per SEO/backlink su larga scala) |

---

## 3. Matrice Moduli Marketing Lab (01–18) → Servizi Paragonabili

| Modulo | Funzione nel Marketing Lab | Servizi di Mercato Paragonabili |
| :--- | :--- | :--- |
| **Mod. 01** | Fondamenta, `dataLayer`, opt-in GDPR | Stape / Elevar, Cookiebot / Iubenda |
| **Mod. 02** | SEO, GEO, JSON-LD, `sitemap.xml`, `llms.txt` | Semrush / Ahrefs |
| **Mod. 03** | UTM Builder & calcolatori CPC/CPA/ROAS | Adalysis, Adspirer |
| **Mod. 04** | Dashboard analitica read-only | Supermetrics / Funnel.io |
| **Mod. 05** | CRM, lead capture, email & automation | HubSpot / ActiveCampaign, Zapier / Make |
| **Mod. 06** | Lead Funnel & attribuzione UTM | Triple Whale / Hyros, HubSpot, Zapier / Make |
| **Mod. 07** | Monetizzazione AdSense & scorporo IVA | Supermetrics / Funnel.io |
| **Mod. 08** | Costi campagne Ads & operativi (IVA) | Adspirer, Adalysis, Supermetrics, Triple Whale |
| **Mod. 09** | Report Costi/Ricavi, ROI/ROAS & Telegram | Supermetrics, Triple Whale, Zapier / Make |
| **Mod. 10** | DataLayer `generate_lead` & GTM/GA4 | Stape / Elevar, HubSpot / ActiveCampaign |
| **Mod. 11** | GDPR, CMP & Consent Mode v2 | Cookiebot / Iubenda |
| **Mod. 12** | Automazione n8n schedulata + GA4 Data API | Zapier / Make, Supermetrics, Adspirer |
| **Mod. 14** | Meta Ads Sandbox, MCP Server (12 tool) & What-If | Adspirer, Adalysis |
| **Mod. 15** | Meta Pixel, Dataset, CAPI & POS/Stripe | Stape / Elevar, Triple Whale / Hyros |
| **Mod. 16** | Social Publishing FB/IG & Organic Analytics | Meta Business Suite, Metricool, Buffer/Later, Sprout Social |
| **Mod. 17** | Competitor Intelligence IG + Gemini AI + Test PIN | Metricool, Sprout Social / Hootsuite, Semrush |
| **Mod. 18** | Pipeline Editoriale AI (Telegram + Gemini + GitHub + Smart Schedule) | Metricool, Buffer/Later, Sprout Social, Zapier/Make, Manychat |

---

## 4. Come aggiornare questo osservatorio
Per aggiungere un nuovo software o aggiornare prezzi e funzionalità:
1. Aggiungi o modifica un oggetto nell'array `"software"` di [`data/software_comparisons.json`](./data/software_comparisons.json).
2. Ricarica [`index.html`](./index.html): KPI, filtri per modulo/categoria, confronto testa-a-testa e matrice si aggiorneranno automaticamente.
3. Aggiorna la riga corrispondente in questo file Markdown per mantenere allineata la documentazione testuale.
