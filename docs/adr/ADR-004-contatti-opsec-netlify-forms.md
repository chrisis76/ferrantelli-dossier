# ADR-004 — Contatti OPSEC: Form "Contattami" senza Email Pubblica (Netlify Forms)

* **Stato:** Accettato
* **Data:** 2026-12-06
* **Riferimento:** [`docs/04-privacy-opsec-normativa.md`](../04-privacy-opsec-normativa.md) · [`docs/02-architettura-tecnica.md`](../02-architettura-tecnica.md)

## Contesto
Per ridurre spam, scraping automatico e garantire una buona igiene OPSEC, non vogliamo esporre in chiaro l'indirizzo email né il numero di telefono nell'HTML pubblico del sito (i recapiti diretti restano riservati al CV PDF).

## Decisione
Utilizzare un **form "Contattami"** HTML pulito con protezione antispam *honeypot* gestito nativamente da **Netlify Forms** (piano gratuito), evitando di scrivere indirizzi email nel codice sorgente e senza dipendere da servizi esterni di terze parti.

## Alternative Valutate
* **`mailto:` in chiaro o offuscato in JS:** facilmente raccoglibile da scraper moderni e poco coerente con le regole OPSEC scelte.
* **Servizi form esterni (es. Formspree/Formsubmit):** validi, ma introducono un ulteriore intermediario di terze parti.
* **Vercel Serverless Function (`/api/contact`):** valida alternativa qualora si decidesse in futuro di migrare su Vercel, richiedendo però credenziali SMTP o API email lato server.

## Conseguenze
* **Positive:** zero email esposta nel codice, zero tracker di terze parti, antispam integrato e nessun backend da manutenere.
* **Compromessi:** la ricezione effettiva del form nativo è legata a Netlify (il markup HTML resta comunque standard e facilmente adattabile a una funzione `/api/contact` in caso di cambio piattaforma).
