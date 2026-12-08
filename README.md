# Ferrantelli Dossier — Christian Ferrantelli

> **Sito Web Personale, Laboratorio Micro-App & Repository Dimostrativa AI-Assisted**  
> *Sviluppo Web, Automazione Python, Analisi Dati, SEO/GEO & Tecnologie Investigative (Privacy-First)*

[![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-1D4ED8)](#stack-tecnico)
[![Privacy](https://img.shields.io/badge/Privacy-0%20Tracker%20%7C%200%20CDN-0F766E)](docs/04-privacy-opsec-normativa.md)
[![Docs](https://img.shields.io/badge/Docs-Docs--as--Code%20%2B%20ADR-475569)](docs/INDEX.md)

---

## Obiettivo del Progetto

Questo repository ospita il sito personale e il laboratorio tecnico di **Christian Ferrantelli** (Area Metropolitana di Torino / Remoto). È progettato con una **doppia finalità**:

1. **Vetrina Professionale Ibrida:** unire competenze informatiche generali (sviluppo web, tool interni, automazione Python, performance, SEO/GEO) con una specializzazione distintiva in **reportistica rigorosa, integrità documentale, metadati, OSINT e supporto operativo (C.I.I.E.)**.
2. **Archivio Dimostrativo da Colloquio:** mostrare dal vivo un'organizzazione *Docs-as-Code* ordinata, decisioni architetturali tracciate (**ADR**), template riutilizzabili e **skill AI versionate** (`.agents/skills/`).

---

## Mappa Rapida del Repository

| Percorso | Contenuto e Responsabilità |
| :--- | :--- |
| [`Master Blueprint - Sito Personale (VS Code & Antigravity).md`](Master%20Blueprint%20-%20Sito%20Personale%20(VS%20Code%20&%20Antigravity).md) | Documento maestro iniziale con visione, decisioni e roadmap |
| [`docs/INDEX.md`](docs/INDEX.md) | **Indice completo** della documentazione, degli ADR e dei template |
| [`TODO.md`](TODO.md) | Roadmap operativa delle prossime evoluzioni pianificate |
| [`.agents/skills/`](.agents/skills/README.md) | Routine e istruzioni ripetibili per agenti AI usate nel progetto |
| `index.html`, `percorso.html`, `css/`, `js/` | Core del sito (Home snella + pagina dedicata Percorso) in HTML5, CSS3 e Vanilla JS |
| `robots.txt`, `sitemap.xml`, `llms.txt` | File tecnici per indicizzazione motori di ricerca (SEO) e agenti AI (GEO) |
| [`apps/`](apps/README.md) | Micro-app client-side autonome (`exif-inspector`, `report-builder`, `lens`) |
| [`scripts/python/`](scripts/python/README.md) | Utility e script di automazione Python separati dal frontend (`audit_site.py`) |
| [`assets/`](assets/README.md) | Font locali self-hosted (`.woff2`), ritratto, documenti PDF e risorse statiche |
| `.gitignore`, `netlify.toml` | Protezione `_private/` su Git e Security Headers HTTP (`CSP`, `Referrer-Policy`) |

---

## Stack Tecnico

* **Frontend Core:** `HTML5` semantico, `CSS3` (Design Tokens + Grid/Flexbox + Light/Dark mode), `JavaScript` ES6+ Vanilla.
* **Privacy & Sicurezza:** 0 cookie di profilazione, 0 tracker, 0 chiamate CDN esterne (font `Inter` e `JetBrains Mono` ospitati in locale), elaborazione micro-app 100% lato client.
* **SEO & AI Search (GEO):** Dati strutturati JSON-LD (`Schema.org`), `robots.txt`, `sitemap.xml` e `llms.txt`.
* **Automazione & Utility:** `Python 3` (cartella dedicata `scripts/python/`).
* **Hosting previsto:** Deploy statico automatico via GitHub su **Netlify** (con supporto nativo a Netlify Forms per contatti senza email pubblica in chiaro) o **Vercel**.

---

## Avvio in Locale (Sviluppo)

Non è richiesta alcuna fase di build o installazione di framework pesanti:

1. Aprire la cartella `ferrantelli-dossier` in **VS Code**.
2. Avviare un server locale statico (es. estensione **Live Server** oppure `python -m http.server 8080`).
3. Aprire `http://localhost:8080` nel browser.

---

## Stato Avanzamento Progetto

- [x] **Fase 1:** Master Blueprint e decisioni strategiche confermate
- [x] **Fase 2:** Impalcatura repository, `docs/INDEX.md`, documentazione modulare, ADR e template
- [x] **Fase 3:** Creazione skill AI locali in `.agents/skills/`
- [x] **Fase 4:** Sviluppo core One-Page, Design System, font locali e SEO/GEO
- [x] **Fase 5:** Sviluppo micro-app (`exif-inspector`, `report-builder`, `lens`) e utility Python
- [x] **Fase 6:** Audit finale (privacy, SEO/GEO, accessibilità), Security Headers, pagina `percorso.html`, matrice allineamento (`docs/08`), skill `dossier-sync-audit` e deploy GitHub Pages / Netlify
