# Modulo 11 — GDPR, CMP & Google Consent Mode v2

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