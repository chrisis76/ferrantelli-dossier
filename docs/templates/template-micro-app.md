# Template — Scheda Progettazione Micro-App (`apps/`)

> **Uso:** Compilare prima di creare una nuova micro-app client-side dentro `apps/<nome-app>/`.  
> **Riferimento:** [`02-architettura-tecnica.md`](../02-architettura-tecnica.md)

---

## 1. Scheda Identificativa
* **Nome Micro-App:**
* **Cartella:** `apps/<slug-app>/`
* **Scopo pratico:** *(quale problema reale risolve?)*
* **Competenze dimostrate:** *(es. Web Crypto API, parsing binario, manipolazione DOM, stampa PDF)*

## 2. Flusso Input → Elaborazione → Output
* **Input utente:** *(file, testo, campi form)*
* **Elaborazione (100% locale nel browser):** *(descrivere i passaggi principali)*
* **Output prodotto:** *(tabella, alert privacy, export Markdown/JSON, stampa PDF)*

## 3. Sicurezza, Privacy & Limiti Noti
* **Invio dati a server esterni:** `ZERO (100% client-side)`
* **Dipendenze esterne:** `Nessuna (Vanilla JS)` *(se necessarie, aprire un ADR)*
* **Casi limite / gestione errori:** *(file non valido, campo vuoto, file troppo grande)*

## 4. Checklist di Chiusura
- [ ] Stessi Design Token del sito (`../../css/tokens.css`)
- [ ] Card nel carosello Home conforme alla Sezione 5 di [`03-design-system.md`](../03-design-system.md) (testata full-width, emblema `108×108` a sinistra, barra azioni, tab menu)
- [ ] Link di ritorno alla Home (`../../index.html`)
- [ ] Aggiunta a `sitemap.xml` e `llms.txt`
- [ ] Testata su desktop e mobile
