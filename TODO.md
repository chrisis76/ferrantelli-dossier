# TODO — Roadmap Prossimi Sviluppi (`ferrantelli-dossier`)

Elenco operativo delle prossime attività pianificate per far evolvere il sito e le sue micro-app.

---

## 1. Contatti, OPSEC & Compatibilità Hosting
- [ ] **Form di contatto su GitHub Pages & Netlify:** valutare se affiancare al form Netlify (`data-netlify="true"`) una soluzione compatibile anche con **GitHub Pages** (es. backend form privacy-friendly senza tracker) oppure mettere **LinkedIn** ancora più in evidenza come canale primario a identità verificata.
- [ ] **Igiene email lato proprietario:** configurare un indirizzo email dedicato / alias "cuscinetto" (es. SimpleLogin / Proton) per le risposte dal sito, separato dall'email personale principale.
- [ ] **Allineamento URL canonico definitivo:** una volta scelto il dominio finale (Netlify rinnovato o GitHub Pages), aggiornare `canonical`, `og:url`, `JSON-LD` in `index.html`, `robots.txt`, `sitemap.xml` e `llms.txt`.
- [ ] **CV PDF finale:** caricare il PDF definitivo in `assets/docs/cv-profilo.pdf` per rendere attivo il pulsante di download.

## 2. Navigazione, Menu & Pulsanti
- [ ] **Revisione menu principale (Header):** valutare se mantenere il menu attuale in alto o semplificarlo/eliminarlo in favore di una navigazione più essenziale (soprattutto tra Home, `percorso.html` e `apps/lens/`).
- [ ] **Posizionamento freccia ancora floating (`#section-next-btn`):** nell'angolo in basso a destra copre parzialmente gli elementi proprio in fondo alla pagina (es. footer); valutare in seguito una posizione o un comportamento alternativo (es. nasconderla sul footer o integrarla diversamente).
- [ ] **Uniformazione pulsanti e CTA:** rivedere gerarchia visiva, etichette e collegamenti di tutti i pulsanti (Hero, card cliccabili di `04 Percorso`, footer e pulsanti di ritorno).

## 3. Nuova Micro-App: Generatore di "Dossier" del Profilo
- [ ] **Progettare e sviluppare il Generatore di Dossier scaricabile (PDF/stampa):**
  - alimentato direttamente da `apps/lens/lens-data.js` (*Single Source of Truth*);
  - selezione modulare delle sezioni da includere (Aree di Intervento, Tech/Web/AI, Gestionali/Ufficio, Investigativo/OSINT, Titoli & piano di studi IFTS 1.800 ore, Cultura);
  - generazione 100% lato browser (zero upload, privacy-first) di un fascicolo impaginato pronto da scaricare o portare a colloquio.

## 4. Versione Multilingua (Italiano / Inglese)
- [ ] **Versione in lingua inglese (EN) del sito:** valutare la struttura più pulita e manutenibile (es. `/en/` statica o selettore lingua leggero) per Home, `percorso.html` e Dossier Lens, mantenendo SEO/GEO allineati (`hreflang`).

## 5. Micro-App del Laboratorio (`apps/` e Sezione `02` in Home)
- [ ] **Layout a carosello per i Progetti (Sezione `02`):** valutare un piccolo carosello pulito nella sezione `02 // Laboratorio & Progetti` per ridurre lo scroll verticale della Home.
- [ ] **Illustrazioni / loghi identificativi sulle card progetto:** inserire un elemento grafico riconoscibile (SVG medio-grande o logo) su ciascuna app/progetto:
  - *Generatore di Report Standardizzato:* illustrazione SVG in stile *cappello e pipa di Sherlock Holmes* (richiamo immediato al contesto d'indagine);
  - *App Nautikos:* inserimento del **logo ufficiale di Nautikos**;
  - *Ferrantelli Dossier / Audit CLI:* emblema dedicato in stile fascicolo/dossier.
- [ ] **Sostituzione / evoluzione di `exif-inspector`:** poiché l'analisi EXIF/ELA è già integrata dentro il *Generatore di Report*, valutare la sostituzione con una nuova micro-app più distintiva (es. utility d'ufficio, controllo/diff documenti PDF, ecc.).
- [ ] **SEO dedicato per singola micro-app:** aggiungere `JSON-LD` (`WebApplication`) specifico sulle pagine dentro `apps/`.
- [ ] **Marketing Lab — Approfondimento Modulo 13 (`modulo-13-studio_da_eseguire`):** sviluppare e completare l'approfondimento su Studio & Certificazioni (Google Skillshop GA4/Search e Meta Blueprint) partendo da `apps/marketing-lab/modulo-13-studio_da_eseguire/DOC.md`.

## 6. Elementi Grafici & Rifinitura Visiva
- [ ] **Accenti grafici mirati:** valutare l'inserimento di qualche elemento grafico sobrio in più (icone leggere, divisori o micro-visualizzazioni in stile *dossier*) per arricchire la pagina senza appesantirla o rompere lo stile pulito.

## 7. Documentazione & Skill AI
- [ ] **Rivedere la skill di paragone dei contenuti (`.agents/skills/dossier-sync-audit/SKILL.md`):** aggiornarla alla nuova architettura della Sezione `01` (dove il Donut è ora integrato direttamente in Home con le 2 viste `01 // Cosa vuoi realizzare?` e `02 // Mappa Competenze`).

---

## Note di Archiviazione
- I testi rimossi o riformulati dalla Home (3 pilastri originali, vecchia matrice competenze, blocco normativa T.U.L.P.S./D.M. 269, citazione introduttiva percorso) sono conservati integralmente in `_private/archivio-testi-home.md`.
- La raccolta di aforismi e frasi personali su logica, processi e IA è conservata in `_private/aforismi-e-frasi-contesto.md`.
