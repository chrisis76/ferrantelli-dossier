# Modulo 02 — SEO, GEO & Dati Strutturati

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Spiega come rendere una pagina web facile da capire sia per Google (SEO classica) sia per i motori di risposta AI come ChatGPT e Gemini (GEO), usando meta tag puliti, FAQ e dati strutturati JSON-LD.

## Come ricrearlo passo passo (Guida Didattica)

1. Imposta correttamente `&lt;title&gt;`, `meta description`, Open Graph e gerarchia semantica `h1/h2/h3`.
2. Aggiungi un blocco `&lt;script type='application/ld+json'&gt;` con schema Schema.org (Article / FAQPage).
3. Verifica la presenza di `robots.txt`, `sitemap.xml` e `llms.txt` nella root del sito.
4. Valida la pagina con Google Rich Results Test e invia la sitemap su Google Search Console.
<!-- MKLAB:DIDACTIC:END -->

---

## Obiettivo
Rendere una landing page comprensibile, indicizzabile e citabile sia dai **motori di ricerca tradizionali (SEO — Google, Bing)** sia dai **motori generativi / AI (GEO — ChatGPT, Perplexity, AI Overviews)**, mantenendo attivo anche il livello di tracciamento del Modulo 01.

## File coinvolti
* `modulo-02-seo-geo/index.html`: landing page completa con meta tag SEO, tag Open Graph (anteprime social), blocco JSON-LD (`Schema.org` `FAQPage`) e sezione FAQ visibile.
* `../robots.txt` (nella root): autorizza i crawler a leggere il sito e indica l'indirizzo della sitemap.
* `../sitemap.xml` (nella root): elenco strutturato delle pagine pubblicate per Google Search Console.

## Differenza pratica tra SEO e GEO
* **SEO (Search Engine Optimization):** struttura HTML semantica (`<h1>`, `<h2>`, `<main>`, `<header>`), `<title>`, `<meta name="description">`, URL canonico, velocità e file tecnici (`robots.txt`, `sitemap.xml`).
* **GEO (Generative Engine Optimization):** risposte dirette, sintetiche e strutturate (FAQ visibili allineate al JSON-LD `FAQPage`) affinché un motore AI possa estrarre e citare esattamente ciò che fai.

## Come verificare il risultato (gratis)
1. **Lighthouse (Chrome):** apri `modulo-02-seo-geo/index.html` con Live Server → `F12` → scheda **Lighthouse** → seleziona **SEO** e **Best Practices** → *Analyze page load*.
2. **Rich Results Test di Google:** verifica il JSON-LD su `search.google.com/test/rich-results` (incollando il codice o l'URL pubblico).
3. **Google Search Console:** dopo la pubblicazione su GitHub Pages, verifica la proprietà e invia `sitemap.xml`.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Google Search Console](https://search.google.com/search-console)** — Invio sitemap.xml, verifica indicizzazione, query organiche e copertura SEO.
- **[Google Rich Results Test (JSON-LD)](https://search.google.com/test/rich-results)** — Validazione dati strutturati Schema.org / JSON-LD e FAQ per SEO e motori AI (GEO).
- **[Netlify Dashboard (Deploy sito)](https://app.netlify.com/)** — Pubblicazione automatica da GitHub del sito statico e delle pagine Marketing Lab.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Pagina dimostrativa HTML5 semantica con meta tag SEO/Open Graph, blocco JSON-LD Schema.org, FAQ strutturate per motori AI (GEO), `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Dati statici nel markup HTML (e file `robots.txt` / `sitemap.xml` del repository).
- **Perché l'abbiamo costruito così:** Mostra come strutturare una pagina leggibile sia dai crawler classici (Google) sia dai modelli AI (GEO) con zero plugin.
- **Alternative possibili:** Usare plugin SEO come Yoast/RankMath su WordPress o generare meta/JSON-LD lato server con Next.js/Astro; per analisi avanzate affiancare Semrush/Ahrefs.
