# Modulo 13 — Studio & Certificazioni (Google Skillshop, Meta Blueprint, LinkedIn Marketing Labs)

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Un percorso di studio guidato e interattivo sui 3 ecosistemi pubblicitari principali (Google Skillshop, Meta Blueprint, LinkedIn Marketing Labs), collegato ai moduli pratici che hai già costruito, con progressi salvati, quiz stile esame e tutor Gemini aggiornato all'anno corrente.

## Come ricrearlo passo passo (Guida Didattica)

1. Struttura i corsi, la tabella comparativa e le domande quiz in un unico file `data/study_plan.json`.
2. Crea la dashboard HTML con filtro per piattaforma e salvataggio progressi in `localStorage`.
3. Aggiungi i 3 pulsanti evergreen (Apri corso, Google con anno dinamico, Copia prompt Tutor Gemini).
4. Completa i 3 percorsi e usa il quiz a 12 domande per verificare la preparazione.
<!-- MKLAB:DIDACTIC:END -->

---

Hub interattivo di formazione e certificazioni ufficiali sui **3 ecosistemi pubblicitari principali**:
- **Google Skillshop** (*Intent* — GA4 Certification, Google Ads Measurement, Google Ads Search)
- **Meta Blueprint** (*Discovery B2C* — Media Buying, Creative Strategy, Marketing Science & CAPI, Policy / DSA UE)
- **LinkedIn Marketing Labs** (*Professional B2B* — Marketing Fundamentals, Strategy/ABM, Insight Tag & LinkedIn CAPI)

## Componenti del Modulo
- **[`data/study_plan.json`](./data/study_plan.json):** catalogo strutturato di **10 corsi ufficiali**, tabella comparativa strategica a 3 piattaforme e **12 domande di autovalutazione stile esame** (4 per piattaforma) con spiegazione.
- **[`index.html`](./index.html):** dashboard interattiva client-side (0 tracker, 0 CDN) con barra avanzamento salvata in `localStorage`, collegamento esplicito ai moduli pratici del Marketing Lab (`Mod. 01`–`Mod. 19`), **pulsanti evergreen** (*Apri corso*, *Google con anno dinamico*, *Tutor Gemini Copia + Apri*) e quiz interattivo con salvataggio del miglior punteggio.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Google Skillshop (Corsi ufficiali)](https://skillshop.withgoogle.com/)** — Certificazioni gratuite ufficiali su Google Analytics 4, Google Ads Search e Measurement.
- **[Meta Blueprint (Corsi ufficiali)](https://www.facebookblueprint.com/student/catalog/list?locale=it)** — Corsi gratuiti ufficiali su Media Buying, Creative Strategy, Marketing Science e Policy/DSA.
- **[LinkedIn Marketing Labs](https://training.marketing.linkedin.com/)** — Corsi e certificazioni gratuite ufficiali su LinkedIn Ads B2B, ABM, Insight Tag e Conversions API.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Hub interattivo di studio con KPI e barra di avanzamento (`localStorage`), filtro per 3 piattaforme, pulsanti evergreen (Google anno dinamico + Tutor Gemini), confronto a 3 colonne e quiz a 12 domande + `../shared/consent.js` e `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Catalogo corsi, tabella comparativa e domande quiz caricati da `data/study_plan.json`; progressi e miglior punteggio salvati nel `localStorage` del browser.
- **Perché l'abbiamo costruito così:** Trasforma una semplice lista di link in un percorso interattivo anti-obsolescenza (0 consumo API Gemini, sempre aggiornato all'anno corrente).
- **Alternative possibili:** Gestire il piano di studio su Notion, Trello o un LMS esterno.
