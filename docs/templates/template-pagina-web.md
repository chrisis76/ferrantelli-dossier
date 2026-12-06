# Template — Scheda Pagina o Sezione Web

> **Uso:** Compilare questa scheda prima di aggiungere una nuova pagina HTML o una nuova sezione in `index.html`.  
> **Riferimenti:** [`03-design-system.md`](../03-design-system.md) · [`05-seo-geo-ottimizzazione.md`](../05-seo-geo-ottimizzazione.md)

---

## 1. Anagrafica Sezione / Pagina
* **Nome / ID sezione:** `es. #progetti` oppure `percorso/pagina.html`
* **Numero dossier (se One-Page):** `es. 07 // TITOLO`
* **Obiettivo principale:** *(cosa deve capire o fare l'utente in 10 secondi?)*
* **Target:** `IT Generale` / `Investigativo` / `Entrambi`

## 2. Struttura Contenuti & Semantica HTML
* **Heading:** `<h2>` *(o `<h1>` se pagina autonoma)*
* **Sottotitolo / Sintesi AI-friendly (max 2 righe):**
* **Blocchi / Componenti previsti:** *(card, tabella, lista, modale, form)*

## 3. Requisiti SEO, GEO & Accessibilità
* **Parole chiave naturali:**
* **Dati da riflettere in `JSON-LD` / `llms.txt`:** `Sì` / `No`
* **Contrasto & Tastiera:** verificati sia in Light Mode che in Dark Mode
* **Immagini:** dimensioni esplicite (`width`/`height`) e `alt` descrittivo

## 4. Verifica Privacy & OPSEC
- [ ] Nessun link a CDN esterne o script di terze parti
- [ ] Nessun dato personale sensibile (email/telefono/indirizzi privati) in chiaro
