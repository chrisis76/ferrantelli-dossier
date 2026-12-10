# Indice della Documentazione (`docs/INDEX.md`)

Questo file è la **mappa centrale** dell'archivio documentale di `ferrantelli-dossier`.  
Ogni documento ha una responsabilità precisa per mantenere il progetto leggibile, verificabile e facile da presentare in sede di colloquio.

---

## 0. Documento Maestro (Root)

| File | Descrizione | Stato |
| :--- | :--- | :--- |
| [`Master Blueprint`](../Master%20Blueprint%20-%20Sito%20Personale%20(VS%20Code%20&%20Antigravity).md) | Visione strategica, decisioni confermate e roadmap in 6 fasi | Approvato |
| [`README.md`](../README.md) | Panoramica del repository, stack tecnico e avvio rapido | Attivo |
| [`TODO.md`](../TODO.md) | Roadmap operativa dei prossimi sviluppi (navigazione, Dossier PDF, EN, app) | Attivo |

---

## 1. Documentazione Operativa (`docs/`)

| # | File | Ambito | Stato |
| :--- | :--- | :--- | :--- |
| `01` | [`01-posizionamento-contenuti.md`](01-posizionamento-contenuti.md) | Target, tono di voce, testi delle sezioni e bilanciamento IT / Investigazione | Attivo |
| `02` | [`02-architettura-tecnica.md`](02-architettura-tecnica.md) | Struttura file, separazione moduli JS/CSS, micro-app, script Python e deploy | Attivo |
| `03` | [`03-design-system.md`](03-design-system.md) | Palette colori (Light/Dark), tipografia self-hosted, componenti UI e stampa | Attivo |
| `04` | [`04-privacy-opsec-normativa.md`](04-privacy-opsec-normativa.md) | Privacy-by-design, OPSEC contatti, GDPR, T.U.L.P.S. (art. 134, 139) e D.M. 269/2010 | Attivo |
| `05` | [`05-seo-geo-ottimizzazione.md`](05-seo-geo-ottimizzazione.md) | Ottimizzazione motori di ricerca (SEO) e ricerca AI (GEO): JSON-LD, `llms.txt`, Core Web Vitals | Attivo |
| `06` | [`06-ai-workflow-guida.md`](06-ai-workflow-guida.md) | Metodologia di sviluppo AI-assisted, uso delle skill locali e convenzioni Git | Attivo |
| `07` | [`07-mappa-contenuti-lens.md`](07-mappa-contenuti-lens.md) | Studio e Matrice Master interconnessa dei contenuti di `Dossier Lens` (6 spicchi) | Attivo |
| `08` | [`08-matrice-allineamento-contenuti.md`](08-matrice-allineamento-contenuti.md) | Matrice granulare di allineamento tra `01 // DOSSIER DONUT` (`#donut-section`), `02 // AREE DI INTERVENTO` (`#interventi`) e le viste `01.1`/`01.2` | Attivo |
| `09` | [`09-riconcettualizzazione-ai-soluzioni.md`](09-riconcettualizzazione-ai-soluzioni.md) | Piano strategico: nuova Hero orientata al cliente, 5 dimensioni AI (inclusi sviluppo da zero ed editoria/e-book) e formato micro-blog/archivio | Bozza di lavoro |

---

## 2. Architecture Decision Records (`docs/adr/`)

Brevi schede che registrano **cosa** abbiamo scelto, **perché** e quali alternative sono state scartate:

| ID | File | Decisione registrata | Stato |
| :--- | :--- | :--- | :--- |
| `ADR-001` | [`ADR-001-vanilla-stack.md`](adr/ADR-001-vanilla-stack.md) | Uso di HTML5, CSS3 e Vanilla JS senza framework frontend pesanti | Accettato |
| `ADR-002` | [`ADR-002-font-self-hosted.md`](adr/ADR-002-font-self-hosted.md) | Self-hosting locale di `Inter` e `JetBrains Mono` per 0 richieste a terze parti | Accettato |
| `ADR-003` | [`ADR-003-seo-geo-llms-txt.md`](adr/ADR-003-seo-geo-llms-txt.md) | Affiancamento di JSON-LD (`Schema.org`) e `llms.txt` per SEO + AI Search | Accettato |
| `ADR-004` | [`ADR-004-contatti-opsec-netlify-forms.md`](adr/ADR-004-contatti-opsec-netlify-forms.md) | Form "Contattami" senza email esposta in chiaro (Netlify Forms / antispam) | Accettato |

---

## 3. Template Riutilizzabili ("Modelli d'Ufficio" — `docs/templates/`)

Modelli standardizzati per progettare nuove parti del sito o redigere documenti con ordine uniforme:

| File | Quando usarlo |
| :--- | :--- |
| [`template-pagina-web.md`](templates/template-pagina-web.md) | Prima di progettare una nuova sezione o pagina HTML |
| [`template-micro-app.md`](templates/template-micro-app.md) | Prima di sviluppare una nuova micro-app client-side in `apps/` |
| [`template-progetto-case.md`](templates/template-progetto-case.md) | Per aggiungere un nuovo progetto IT al portfolio ("Fascicolo Progetto") |
| [`template-report-investigativo.md`](templates/template-report-investigativo.md) | Struttura standard per relazioni operative, verifiche documentali/OSINT e verbali tecnici |

---

## Convenzioni di Manutenzione
* Ogni volta che si aggiunge un file `.md` in `docs/`, aggiornare questo `INDEX.md`.
* Ogni decisione tecnica rilevante (es. cambio libreria, cambio hosting, aggiunta dipendenze) va registrata come nuovo file `ADR-NNN-titolo.md` in `docs/adr/`.
