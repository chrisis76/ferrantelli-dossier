---
name: dossier-new-section
description: Guida passo-passo per progettare e aggiungere una nuova sezione o pagina al sito ferrantelli-dossier nel rispetto del Design System, della semantica HTML5, di SEO/GEO e delle regole OPSEC.
---

# Skill: Aggiunta Nuova Sezione o Pagina (`dossier-new-section`)

Usa questa routine ogni volta che devi aggiungere una nuova sezione in `index.html`, una nuova pagina HTML o un nuovo blocco portfolio in `ferrantelli-dossier`.

## 1. Documenti da Leggere Prima di Scrivere Codice
1. `docs/01-posizionamento-contenuti.md` — verifica tono di voce e coerenza con il profilo ibrido (IT generale + taglio investigativo).
2. `docs/03-design-system.md` — usa esclusivamente i Design Token in `css/tokens.css` (nessun colore hardcoded).
3. `docs/05-seo-geo-ottimizzazione.md` — rispetta gerarchia heading, landmark HTML5 e sintesi AI-friendly.
4. `docs/templates/template-pagina-web.md` — usa la scheda come checklist di progettazione.

## 2. Regole Obbligatorie di Implementazione
* **Semantica HTML5:** usa `<section id="..." aria-labelledby="...">`, un solo `<h1>` per pagina e `<h2>`/`<h3>` ordinati.
* **Stile "Dossier Operativo":** intestazione numerata in `JetBrains Mono` (es. `07 // TITOLO`), bordi sottili, layout responsive mobile-first.
* **Light & Dark Mode:** verifica che tutti i colori usino variabili CSS (`var(--bg-surface)`, `var(--text-primary)`, `var(--accent)`, ecc.).
* **Accessibilità:** contrasto WCAG AA, `:focus-visible` visibile, attributi `alt` su tutte le immagini informative.
* **Privacy & OPSEC:** zero CDN esterne, zero script di terze parti, nessun recapito personale diretto in chiaro nell'HTML.

## 3. Passi Finali (Chiusura)
1. Se la sezione introduce nuove competenze o URL pubblici, aggiorna il blocco `JSON-LD` in `index.html`, `sitemap.xml` e `llms.txt`.
2. Esegui la routine `dossier-privacy-seo-audit` per verificare assenza di regressioni.
3. Esegui `dossier-update-docs` se hai aggiunto nuovi file o cambiato l'architettura.
