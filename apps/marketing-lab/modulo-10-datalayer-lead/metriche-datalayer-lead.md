# Metriche & Definizioni — Modulo 10 (`generate_lead`)

## Evento tracciato
- **Nome evento GA4 / dataLayer:** `generate_lead`
- **Attivatore GTM:** `Evento - Generate Lead` (Evento personalizzato)
- **Tag GTM:** `GA4 - Event - Generate Lead`

## Mappatura Parametri GTM → Dimensioni Personalizzate GA4

| Chiave `dataLayer` | Variabile GTM (DLV v2) | Parametro evento GA4 | Nome dimensione GA4 | Ambito |
| :--- | :--- | :--- | :--- | :--- |
| `form_id` | `{{DLV - form_id}}` | `form_id` | `Form ID` | Evento |
| `lead_interest` | `{{DLV - lead_interest}}` | `lead_interest` | `Lead Interest` | Evento |
| `utm_source` | `{{DLV - utm_source}}` | `utm_source` | `UTM Source` | Evento |
| `modulo_provenienza` | `{{DLV - modulo_provenienza}}` | `modulo_provenienza` | `Modulo Provenienza` | Evento |

## Esito verifiche
- [x] `generate_lead` visibile nella colonna *Summary* di **Tag Assistant**.
- [x] `GA4 - Event - Generate Lead` presente sotto **Tag attivati**.
- [x] Variabili `DLV` valorizzate correttamente (es. `modulo_10_lead`, `meta` simulando campagna UTM).
- [x] Evento `generate_lead` e relativi parametri verificati in **GA4 DebugView**.
- [x] Contenitore GTM `GTM-PJKKCC4V` pubblicato (`Live`).
- [x] Dimensioni personalizzate registrate in **Amministrazione → Visualizzazione dati → Definizioni personalizzate**.
- [ ] Verifica storica nei report standard (`Report → Coinvolgimento → Eventi → generate_lead` o **Esplora**) dopo 24–48 ore.

## Separazione dati (Analytics vs CRM)
- **In GA4 (`In tempo reale` / Report):** utenti attivi, conteggio eventi `generate_lead`, parametri tecnici non personali.
- **In n8n / EspoCRM (solo backend):** dati di contatto inseriti dall'utente (nome, cognome, email). Non tracciati in GA4 in conformità con GDPR e policy Google.