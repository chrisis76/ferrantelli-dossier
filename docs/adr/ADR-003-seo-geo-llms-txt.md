# ADR-003 — SEO Tecnico + AI Search Optimization (`JSON-LD` e `llms.txt`)

* **Stato:** Accettato
* **Data:** 2026-12-06
* **Riferimento:** [`docs/05-seo-geo-ottimizzazione.md`](../05-seo-geo-ottimizzazione.md)

## Contesto
Oltre ai motori di ricerca classici (Google, Bing), sempre più utenti, recruiter e strumenti aziendali cercano profili e competenze tramite motori e assistenti AI (GEO — *Generative Engine Optimization*).

## Decisione
Affiancare ai file SEO classici (`robots.txt`, `sitemap.xml`, meta tag Open Graph, HTML5 semantico) due strumenti dedicati alla leggibilità automatica:
1. **Dati strutturati `JSON-LD` (`Schema.org` `ProfilePage` + `Person`)** nell'`<head>` di `index.html`.
2. **File `llms.txt`** nella root del sito, contenente una scheda sintetica in Markdown puro rivolta a crawler e agenti AI.

## Alternative Valutate
* **Solo meta tag base:** sufficiente per un'indicizzazione minima, ma non valorizza competenze di SEO tecnico moderno né facilita l'estrazione accurata da parte degli LLM.

## Conseguenze
* **Positive:** profilo professionale chiaro e privo di ambiguità sia per Google sia per assistenti AI; ottima prova pratica di competenze SEO/GEO in sede di colloquio.
* **Compromessi:** ogni modifica sostanziale a competenze o URL richiede di aggiornare anche `JSON-LD` e `llms.txt` (controllo automatizzabile tramite la skill `dossier-privacy-seo-audit`).
