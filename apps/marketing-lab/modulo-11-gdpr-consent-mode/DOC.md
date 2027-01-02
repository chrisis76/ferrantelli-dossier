# Modulo 11 — GDPR, CMP & Google Consent Mode v2

<!-- MKLAB:DIDACTIC:START -->
## In parole semplici: cos'è e a cosa serve

Spiega in modo pratico come funziona il GDPR sui cookie: mostra i 4 segnali di Google Consent Mode v2 (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`) e la differenza tra bloccare tutto prima del consenso (Basic Mode) e inviare ping anonimi (Advanced Mode).

## Come ricrearlo passo passo (Guida Didattica)

1. Imposta tutti e 4 i segnali di consenso su `denied` di default all'apertura della pagina.
2. Mostra un banner chiaro (come `../shared/consent.js`) con pulsanti Accetta, Rifiuta e Personalizza.
3. Al salvataggio, aggiorna `localStorage` e invia `consent_updated` al `dataLayer`.
4. Verifica in Tag Assistant che nessun cookie di profilazione venga scritto prima dell'ok esplicito.
<!-- MKLAB:DIDACTIC:END -->

---

Modulo didattico dedicato alla simulazione del consenso cookie e alla verifica in **Google Tag Manager (Tag Assistant)** della differenza tra **Basic Consent Mode** e **Advanced Consent Mode**.

## Obiettivo
- Impostare `gtag('consent', 'default', ...)` con tutti i 4 segnali su `denied` **prima** del caricamento del container GTM.
- Simulare una CMP con scelte granulari: **Accetta tutto**, **Rifiuta tutto**, **Personalizza**.
- Confrontare in locale il comportamento di **Basic Mode** (script GTM bloccato finché tutto è `denied`) e **Advanced Mode** (script GTM caricato subito anche con `denied` per consentire ping anonimi e modellazione in GA4).

## Segnali gestiti (Consent Mode v2)
| Parametro | Funzione |
| :--- | :--- |
| `analytics_storage` | Cookie statistici / misurazione (GA4) |
| `ad_storage` | Cookie pubblicitari |
| `ad_user_data` | Invio dati utente per scopi pubblicitari |
| `ad_personalization` | Personalizzazione annunci e remarketing |

## Persistenza locale (`localStorage`)
- `m11_consent_mode_type`: modalità tecnica selezionata (`basic` oppure `advanced`).
- `m11_consent_choice`: oggetto JSON con l'ultima scelta dell'utente sui 4 segnali.

## Come testare in Tag Assistant
1. Sostituire `GTM-XXXXXXX` in `index.html` con lo stesso ID container GTM del Modulo 10.
2. Aprire `modulo-11-gdpr-consent-mode/index.html` con **Live Server**.
3. Avviare **Anteprima (Tag Assistant)** da GTM sull'URL locale.
4. Verificare in **Advanced Mode** che l'evento iniziale `Consent` mostri tutti i 4 segnali su `Denied`.
5. Cliccare **Accetta tutto** (o **Personalizza**) e verificare che l'evento `Consent Update` aggiorni i segnali su `Granted`.
6. Passare a **Basic Mode**, cliccare **Reset scelta e ricarica** e verificare che lo stato mostri *GTM bloccato* finché non viene dato almeno un consenso.

---

## Link diretti alle console e impostazioni esterne

> Guida completa di preparazione da zero: [`GUIDA_SETUP_DA_ZERO.md`](../GUIDA_SETUP_DA_ZERO.md) · Rubrica interattiva: [`setup-e-link/index.html`](../setup-e-link/index.html)

- **[Google Analytics 4 (GA4)](https://analytics.google.com/)** — Proprietà GA4, Stream Web (Measurement ID & MP API Secrets), DebugView, Report in tempo reale e Property ID. *(chiavi `x.env`: `GA4_MEASUREMENT_ID`, `GA4_PROPERTY_ID`, `GA4_MP_API_SECRET`)*
- **[Google Tag Manager (GTM)](https://tagmanager.google.com/)** — Gestione container GTM, attivatori window.dataLayer, tag GA4/Pixel e configurazione Consent Mode v2.
- **[Google Tag Assistant (Preview)](https://tagassistant.google.com/)** — Debug in tempo reale di dataLayer, eventi generate_lead e segnali Consent Mode v2.

---

## Sotto il cofano: Anatomia di `index.html`

- **Cosa c'è dentro `index.html`:** Laboratorio interattivo GDPR con simulazione dei 4 segnali Consent Mode v2 (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`), confronto Basic vs Advanced e `../shared/consent.js` + `../shared/platform-links.js`.
- **Da dove arrivano i dati:** Stato del consenso gestito in `localStorage` (`mklab_consent_v1`) con push dell'evento `consent_updated` nel `dataLayer`.
- **Perché l'abbiamo costruito così:** Permette di capire visivamente cosa cambia tra consenso negato e concesso e di testare il rispetto GDPR senza pagare una CMP esterna.
- **Alternative possibili:** In produzione commerciale con cookie di profilazione: usare una CMP certificata Google come Cookiebot, Iubenda o CookieYes.
