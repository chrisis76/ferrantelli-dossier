# Modulo 02 — SEO, GEO & Dati Strutturati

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