# Pattern: Come Creare una "Guida Perfetta Evergreen" (Riutilizzabile)

> **Obiettivo:** progettare guide tecniche e pagine di onboarding che **non invecchiano** anche quando Meta, Google, AWS, Stripe o GitHub spostano i pulsanti e cambiano le schermate ogni 6 mesi.

---

## 1. Il Principio Fondamentale: Separa il *COSA* dal *DOVE CLICCARE*

- **Il *COSA* è stabile nel tempo:** quali credenziali servono (`CLIENT_ID`, `API_KEY`, `WEBHOOK_SECRET`), quali permessi/scope vanno abilitati e cosa fa il sistema una volta ottenuti. Questo va scritto in modo chiaro nella tua guida.
- **Il *DOVE CLICCARE* è volatile:** i menu delle console esterne cambiano continuamente. Non conviene fare decine di screenshot destinati a diventare obsoleti: conviene dare il **link diretto alla console** + **2 pulsanti di aggiornamento live** (*Google Search con anno dinamico* e *Prompt pronto per Gemini*).

---

## 2. Architettura in 4 Strati (Single Source of Truth)

Per evitare di aggiornare lo stesso link in 15 file diversi, struttura sempre la guida così:

1. **Un unico file dati (`data/platform_links.json`):** contiene l'elenco delle console ufficiali, gli step manuali, le query di ricerca, i prompt AI e la mappa `variabili .env → moduli`.
2. **Un documento Markdown master (`GUIDA_SETUP_DA_ZERO.md`):** leggibile offline e su GitHub, diviso in:
   - **Parte A — Setup manuale obbligatorio** (cosa deve fare l'umano sui siti esterni).
   - **Parte B — Cosa fa in automatico il progetto** (cosa non va fatto a mano).
   - **Parte C — Mappa Chiavi `.env` → Moduli** (per capire cosa è obbligatorio vs opzionale).
3. **Una pagina HTML interattiva (`setup-e-link/index.html`):** legge il JSON e offre checklist salvabile in `localStorage`, filtri per piattaforma/modulo e i 3 pulsanti anti-obsolescenza.
4. **Un micro-widget condiviso (`shared/platform-links.js`):** iniettato solo nelle pagine che usano console esterne (`<div data-module="Mod. XX">`), così aggiornando il JSON si aggiornano tutte le pagine insieme.

---

## 3. Il Pattern dei 3 Pulsanti "Anti-Obsolescenza" (0 € · 0 consumo API)

Su ogni operazione manuale della pagina HTML, inserisci sempre questi **3 pulsanti**:

1. **`↗ Apri console`** — porta direttamente alla URL ufficiale della sezione (es. `https://console.cloud.google.com/apis/credentials`).
2. **`🔍 Guida Google (ANNO)`** — apre Google Search accodando automaticamente `new Date().getFullYear()` in JavaScript:
   ```js
   const year = new Date().getFullYear();
   const url = `https://www.google.com/search?q=${encodeURIComponent(step.search_query + ' ' + year)}`;
   ```
3. **`✨ Chiedi a Gemini (Copia + Apri)`** — copia negli appunti un prompt calibrato con l'anno corrente (`{YEAR}`) e apre `https://gemini.google.com/app` in una nuova scheda:
   - **Vantaggio 1:** costo **0 €** e **0 consumo** della tua `GEMINI_API_KEY` anche se la pagina è pubblica online.
   - **Vantaggio 2:** l'utente sfrutta direttamente Gemini web con ricerca live aggiornata al giorno stesso.

---

## 4. Regole OPSEC Obbligatorie per ogni Guida Pubblica

- **Solo URL ufficiali generici delle console** (mai URL con token, session ID o `act=` / ID privati se il progetto è pubblico).
- **Solo nomi delle variabili `.env`** (es. `META_CAPI_ACCESS_TOKEN`), mai valori reali.
- **0 tracker e 0 CDN esterne** nella pagina della guida.

---

## 5. Template JSON Riutilizzabile (Copia-Incolla per Nuovi Progetti)

```json
{
  "id": "step_1",
  "platform": "NomePiattaforma",
  "title": "Azione chiara da compiere (il COSA)",
  "details": "Breve contesto di 1-2 righe sui permessi o sul perché serve.",
  "keys": "NOME_CHIAVE_ENV_1, NOME_CHIAVE_ENV_2",
  "url": "https://console.esempio.com/settings/api",
  "search_query": "come creare chiave API NomePiattaforma",
  "gemini_prompt": "Guidami passo passo con l'interfaccia aggiornata al {YEAR} di NomePiattaforma per fare [azione] e ottenere [NOME_CHIAVE_ENV_1]."
}
```

### Checklist rapida quando crei una nuova guida
- [ ] Ho separato chiaramente **Setup manuale** vs **Automatizzato dal codice**?
- [ ] Ogni step manuale indica **esattamente** quale variabile `.env` riempire?
- [ ] Ogni step ha **Apri console + Google (anno dinamico) + Copia Prompt Gemini**?
- [ ] I link vivono in un **unico JSON** letto sia dalla pagina centrale sia dai singoli moduli?
- [ ] Ho verificato che non ci siano token, password o ID privati nel file JSON/HTML/MD?
