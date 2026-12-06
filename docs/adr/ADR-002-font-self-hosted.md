# ADR-002 — Font Self-Hosted in Locale (Zero Chiamate CDN Esterne)

* **Stato:** Accettato
* **Data:** 2026-12-06
* **Riferimento:** [`docs/03-design-system.md`](../03-design-system.md) · [`docs/04-privacy-opsec-normativa.md`](../04-privacy-opsec-normativa.md)

## Contesto
Il progetto promuove un approccio *Privacy-by-Design* con promessa esplicita di **0 tracker, 0 cookie e 0 chiamate a terze parti** (mostrata anche nel pannello `[ Ispeziona Sorgente & Privacy ]`).

## Decisione
Scaricare e ospitare localmente i file `.woff2` dei font `Inter` e `JetBrains Mono` dentro `assets/fonts/` e caricarli via `@font-face` locale con `font-display: swap`.

## Alternative Valutate
* **Google Fonts via CDN (`fonts.googleapis.com`):** più rapido da configurare, ma genera richieste HTTP verso server terzi trasmettendo l'IP del visitatore, contraddicendo l'obiettivo "0 terze parti".
* **Solo font di sistema:** massima velocità, ma minore coerenza visiva tra Windows, macOS e mobile.

## Conseguenze
* **Positive:** 100% GDPR/privacy-first verificabile nel tab Network di Chrome DevTools; nessuna dipendenza da servizi esterni; prestazioni prevedibili.
* **Compromessi:** è necessario aggiungere manualmente i file `.woff2` nella cartella `assets/fonts/` una sola volta in Fase 4.
