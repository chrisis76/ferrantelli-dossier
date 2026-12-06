# 05 — Strategia SEO & AI Search Optimization (GEO)

> **Ruolo del documento:** Definisce tutte le specifiche tecniche e contenutistiche affinché `ferrantelli-dossier` sia ottimizzato sia per i **motori di ricerca tradizionali (SEO)** sia per i **motori e assistenti basati su Intelligenza Artificiale (GEO / AI Search Optimization)**.  
> **Torna a:** [`docs/INDEX.md`](INDEX.md)

---

## 1. Perché SEO + GEO sono un Requisito Centrale

Un sito personale tecnico oggi viene scoperto in due modi:
1. **Ricerca classica (Google, Bing, DuckDuckGo):** tramite parole chiave legate a nome, competenze (`HTML/CSS/JS`, `Python`, `automazione`, `Torino`, `reportistica`, `OSINT`, `C.I.I.E.`).
2. **Ricerca e sintesi tramite Intelligenza Artificiale (GEO — Generative Engine Optimization):** assistenti e motori AI (ChatGPT Search, Perplexity, Google AI Overviews, agenti di recruiting) estraggono entità, competenze e fatti strutturati per rispondere a domande dirette sul profilo professionale.

Curare bene questo aspetto dimostra concretamente competenze di **SEO tecnico, performance web e architettura dell'informazione** — utili sia in ambito IT generale sia per ruoli come *Marketing Technologist*.

---

## 2. Pilastro A — SEO Tecnico (Motori di Ricerca Tradizionali)

### Struttura HTML5 Semantica
* Un solo `<h1>` principale nella Hero Section (`Christian Ferrantelli`).
* Gerarchia ordinata `<h2>` per le 6 sezioni principali e `<h3>` per card e sotto-elementi (nessun salto di livello).
* Landmark ARIA/HTML5 espliciti: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby="...">`, `<article>`, `<footer>`.
* Testo alternativo (`alt`) descrittivo su tutte le immagini informative; `aria-hidden="true"` sulle icone puramente decorative.

### Meta Tag & Condivisione (Open Graph)
* `<title>` chiaro e mirato (max ~60 caratteri): es. `Christian Ferrantelli — Sviluppo Web, Automazione & Tecnologie Investigative`.
* `<meta name="description">` sintetica e informativa (145–160 caratteri).
* `<link rel="canonical" href="https://<dominio-finale>/">` per evitare duplicazioni di URL.
* Tag **Open Graph** (`og:title`, `og:description`, `og:type`, `og:url`, `og:locale="it_IT"`, `og:image`) e **Twitter/X Card** (`summary_large_image`) per anteprime pulite su LinkedIn, WhatsApp e social.

### File Tecnici di Indicizzazione (Root)
* `robots.txt`: autorizza l'indicizzazione delle pagine pubbliche e dichiara il percorso di `sitemap.xml`.
* `sitemap.xml`: elenca l'URL principale e le micro-app pubbliche (`apps/exif-inspector/`, `apps/report-builder/`) con `lastmod`.

### Performance & Core Web Vitals
* **LCP (Largest Contentful Paint) < 1.5s:** zero framework JS bloccanti, CSS leggero, font `.woff2` self-hosted con `font-display: swap` e preload del peso principale.
* **CLS (Cumulative Layout Shift) ≈ 0:** dimensioni esplicite su immagini e container, nessuna iniezione dinamica che sposta il layout.
* **INP (Interaction to Next Paint) minimo:** Vanilla JS modulare e leggero.

---

## 3. Pilastro B — AI Search Optimization / GEO (Motori & Agenti AI)

### Dati Strutturati JSON-LD (`Schema.org`)
Inserito in `<script type="application/ld+json">` nell'`<head>` di `index.html`, descrive in modo leggibile alle macchine:
* `@type: "ProfilePage"` collegata a `mainEntity: { "@type": "Person" }`.
* `name`: `"Christian Ferrantelli"`.
* `jobTitle`: sintesi chiara del profilo ibrido.
* `address` / `areaServed`: Area Metropolitana di Torino (senza via o dati privati — rispetto OPSEC).
* `knowsAbout`: elenco strutturato delle competenze reali (`HTML5`, `CSS3`, `JavaScript`, `Python`, `Web Performance`, `Technical SEO`, `OSINT`, `Metadata Analysis`, `Digital Privacy`, `Investigative Reporting`).
* `sameAs`: eventuali profili pubblici verificati (es. GitHub, LinkedIn, quando confermati).

### File `llms.txt` in Root
* Standard emergente in formato Markdown semplice ospitato su `/llms.txt` (vedi [`ADR-003`](adr/ADR-003-seo-geo-llms-txt.md)).
* Fornisce agli agenti AI e ai crawler LLM un riassunto autorevole, privo di rumore HTML, con:
  * chi è Christian Ferrantelli e in quale area opera;
  * competenze informatiche e investigative distinte con precisione;
  * link diretti alle micro-app dimostrative e alla documentazione pubblica del repository;
  * nota chiara sulle regole OPSEC e su come mettersi in contatto.

### Scrittura "AI-Friendly" (Chiarezza Fattuale)
* Definizioni dirette nelle prime 2 righe di ogni sezione (risposte chiare a *chi, cosa, dove, come*).
* Tabelle e liste ordinate per competenze e strumenti (facili da estrarre senza ambiguità).
* Nessuna informazione nascosta dietro interazioni JS complesse: tutti i contenuti chiave sono già presenti nell'HTML statico iniziale.

---

## 4. Checklist di Verifica Pre-Pubblicazione

- [ ] `<title>`, `meta description`, `canonical` e Open Graph completi e coerenti.
- [ ] Gerarchia heading (`h1` unico, `h2`/`h3` ordinati) verificata.
- [ ] JSON-LD `Schema.org` valido (nessun errore sintattico JSON, nessun dato sensibile esposto).
- [ ] `robots.txt`, `sitemap.xml` e `llms.txt` presenti in root e aggiornati con l'URL finale di produzione.
- [ ] Test Lighthouse (Chrome DevTools): punteggio **≥ 95** su Performance, Accessibilità, Best Practices e SEO.
- [ ] Verifica tramite la skill locale `.agents/skills/dossier-privacy-seo-audit/SKILL.md`.
