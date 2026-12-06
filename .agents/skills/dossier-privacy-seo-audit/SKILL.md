---
name: dossier-privacy-seo-audit
description: Esegue un audit completo di privacy-by-design (0 tracker, 0 CDN esterne), sicurezza OPSEC sui contatti e qualità SEO/GEO (meta tag, JSON-LD Schema.org, robots.txt, sitemap.xml, llms.txt) sul progetto ferrantelli-dossier.
---

# Skill: Audit Privacy, OPSEC & SEO/GEO (`dossier-privacy-seo-audit`)

Usa questa routine prima di ogni commit importante, prima del deploy o dopo aver modificato `index.html`, `css/`, `js/` o `apps/`.

## 1. Controllo Privacy & Zero Dipendenze Esterne
Scansiona tutti i file `.html`, `.css` e `.js` del progetto e verifica che:
- [ ] Non esistano chiamate a CDN esterne (`fonts.googleapis.com`, `fonts.gstatic.com`, `cdnjs`, `unpkg`, `jsdelivr`, ecc.).
- [ ] Non esistano script di analytics, pixel o tracker di terze parti.
- [ ] I font `Inter` e `JetBrains Mono` siano caricati esclusivamente da `assets/fonts/`.
- [ ] Le micro-app in `apps/` non eseguano `fetch()` o `XMLHttpRequest` verso domini esterni.

## 2. Controllo OPSEC (Sicurezza Operativa)
Verifica nei file HTML e nei fac-simile pubblici che:
- [ ] Non siano presenti indirizzi email personali o numeri di telefono in chiaro (`mailto:`, `tel:`, o testo grezzo).
- [ ] Il form "Contattami" includa protezione antispam (`honeypot`) e non esponga endpoint con email in chiaro.
- [ ] Tutti i nomi, aziende, indirizzi e targhe nei fac-simile siano chiaramente fittizi.

## 3. Controllo SEO Tecnico & AI Search (GEO)
Verifica in `index.html` e nella root del progetto:
- [ ] `<title>`, `<meta name="description">`, `<link rel="canonical">` e meta Open Graph presenti e coerenti.
- [ ] Un solo `<h1>` in `index.html` e gerarchia `<h2>`/`<h3>` senza salti.
- [ ] Blocco `<script type="application/ld+json">` sintatticamente valido e coerente con `Schema.org` (`ProfilePage` + `Person`).
- [ ] Presenza e coerenza di `robots.txt`, `sitemap.xml` e `llms.txt` in root.

## 4. Formato del Report di Audit
Restituisci sempre una tabella sintetica con:
* **Area verificata** (Privacy/CDN, OPSEC, SEO Tecnico, GEO/AI Search)
* **Esito** (`PASS` / `WARN` / `FAIL`)
* **File e azione correttiva** (se presenti anomalie).
