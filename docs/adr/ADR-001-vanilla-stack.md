# ADR-001 — Stack Vanilla (HTML5, CSS3, JavaScript ES6+) senza Framework Pesanti

* **Stato:** Accettato
* **Data:** 2026-12-06
* **Riferimento:** [`docs/02-architettura-tecnica.md`](../02-architettura-tecnica.md)

## Contesto
Il sito personale `ferrantelli-dossier` deve essere velocissimo, facile da ispezionare da codice sorgente durante un colloquio, privo di dipendenze fragili e direttamente compatibile con requisiti di sviluppo web core (`HTML5`, `CSS3`, `JavaScript`).

## Decisione
Sviluppare il sito principale e le micro-app client-side in **HTML5 semantico, CSS3 con Design Tokens e JavaScript ES6+ Vanilla**, senza bundler (Webpack/Vite) né framework SPA (React/Vue/Angular).

## Alternative Valutate
* **Next.js / Astro / React:** ottimi per siti multi-pagina complessi o app con stato pesante, ma introducono `node_modules`, step di build e complessità non giustificata per una One-Page con due micro-app locali.
* **CMS (WordPress):** richiede database, manutenzione sicurezza lato server e genera markup meno pulito.

## Conseguenze
* **Positive:** caricamento quasi istantaneo (Core Web Vitals altissimi), zero dipendenze da aggiornare, codice immediatamente leggibile da chiunque apra il repository.
* **Compromessi:** se in futuro nasceranno molte pagine statiche ripetute, bisognerà gestire manualmente header/footer o introdurre un piccolo script di generazione.
