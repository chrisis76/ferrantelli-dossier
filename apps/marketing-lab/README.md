# Marketing Lab — Demo Operativa & Didattica

Progetto pratico ospitato su GitHub Pages per testare e dimostrare flussi di **Digital Marketing, Tracking, SEO/GEO, Analytics, Costi/Ricavi e Automazione n8n** in modalità trasparente e riproducibile.

## Convenzione di documentazione
Ogni file di codice contiene nelle prime righe un riferimento diretto (`@doc`) al relativo documento nella cartella `/docs` (per i moduli 01–04) o al file `DOC.md` interno alla cartella del modulo (per i moduli 07–09).

## Struttura del progetto

```text
.
├── index.html                          # Indice principale con le card dei moduli
├── README.md                           # Documentazione generale del laboratorio
├── docs/                               # Documentazione dei moduli 01–04
├── js/tracking.js                      # Gestione tracking di base (Modulo 01)
├── modulo-06-lead-funnel/              # Acquisizione lead e attribuzione UTM (workflow lead-demo)
├── modulo-07-monetizzazione-adsense/
│   ├── index.html                      # Calcolatore CTR, CPC, eCPM, RPM con scorporo IVA
│   ├── DOC.md                          # Documentazione del modulo
│   └── metriche-adsense.md             # Appunti su metriche display, ads.txt e GDPR/CMP
├── modulo-08-costi-campagne/
│   ├── index.html                      # Registro spese Ads e tool con scorporo IVA e CPL
│   ├── DOC.md                          # Documentazione del modulo
│   └── metriche-costi-iva.md           # Appunti su imponibile, IVA, scorporo e CPL
└── modulo-09-report-costi-ricavi/
    ├── index.html                      # Report consolidato (Margine, ROI, ROAS, Saldo IVA) + n8n
    └── DOC.md                          # Documentazione del modulo
```

## Indice dei Moduli e dei File

| Modulo | File di codice | File di documentazione | Stato |
| :--- | :--- | :--- | :--- |
| **01 - Tracking & Fondamenta** | `index.html`, `js/tracking.js` | `docs/01_modulo_tracking.md` | In corso |
| **02 - SEO, GEO & Dati Strutturati** | *(da creare)* | `docs/02_modulo_seo_geo.md` | In attesa |
| **03 - Paid Media, UTM & Tool** | *(da creare)* | `docs/03_modulo_utm_ads.md` | In attesa |
| **04 - Dashboard Read-Only** | *(da creare)* | `docs/04_modulo_dashboard.md` | In attesa |
| **06 - Lead & Funnel** | `modulo-06-lead-funnel/` | Workflow n8n `lead-demo` | Attivo |
| **07 - Monetizzazione & AdSense** | `modulo-07-monetizzazione-adsense/index.html` | `DOC.md`, `metriche-adsense.md` | Attivo |
| **08 - Costi Campagne & Operativi** | `modulo-08-costi-campagne/index.html` | `DOC.md`, `metriche-costi-iva.md` | Attivo |
| **09 - Report Costi/Ricavi & n8n** | `modulo-09-report-costi-ricavi/index.html` | `DOC.md` | Attivo |

## Persistenza dati (`localStorage`)

I moduli 06–09 lavorano in locale senza database esterni, comunicando tramite chiavi condivise nel browser:

- `marketing_lab_mod06_leads` — elenco lead del **Modulo 06**
- `m07_adsense_snapshots` — snapshot ricavi (imponibile + aliquota IVA) del **Modulo 07**
- `m08_costs_entries` — voci di costo (imponibile + aliquota IVA, clic e lead) del **Modulo 08**

I valori di esempio predefiniti sono tarati con **IVA `22%`** e margine leggermente positivo (**Ricavi netti `560,00 €`** vs **Costi netti `509,00 €`** → **Margine `+51,00 €`**, **ROI `10,0%`**, **ROAS `1,15x`**, **Saldo IVA `11,22 €`**).

## Workflow n8n collegati

Il laboratorio utilizza due workflow separati su **n8n** per mantenere pulita la cronologia delle esecuzioni:

1. **Workflow Modulo 06 (`lead-demo`):** si attiva in tempo reale ad ogni singolo lead inviato dal form.
2. **Workflow Modulo 09 (`Report Costi-Ricavi Mod. 09`):**
   - **`Webhook` (`POST`)** — Path `report-costi-ricavi`, `Respond: Immediately`, CORS `*`.
     - Test URL: `[http://127.0.0.1:5678/webhook-test/report-costi-ricavi](http://127.0.0.1:5678/webhook-test/report-costi-ricavi)`
     - Production URL: `[http://127.0.0.1:5678/webhook/report-costi-ricavi](http://127.0.0.1:5678/webhook/report-costi-ricavi)`
   - **`Code` (JavaScript)** — formatta la didascalia riepilogativa (`caption`) e genera l'URL del grafico a barre scuro tramite QuickChart (`chartUrl`).
   - **`Telegram`** — `Send Photo` con `chartUrl`, didascalia `caption` e `Parse Mode: Markdown`.

*(Nota sicurezza: il Bot Token di Telegram va salvato solo nelle credenziali di n8n, mai nel codice HTML/JS del sito.)*

## Come testare in locale (VS Code)
1. Apri la cartella `marketing-lab` in VS Code.
2. Avvia `index.html` con l'estensione **Live Server** (oppure apri la console del browser con `F12` -> scheda *Console*).
3. Verifica i log degli eventi in `window.dataLayer` prima di collegare gli ID reali di GTM/GA4.
4. Naviga tra **Mod. 07**, **Mod. 08** e **Mod. 09** usando i pulsanti di navigazione in alto a destra (premi `Ctrl + F5` e **Ripristina esempi** se nel browser sono rimasti vecchi dati in `localStorage`).
5. Nel **Modulo 09**, controlla i badge verdi `live`, imposta **Modalità invio** su `Invia POST a n8n (Webhook)` e clicca **Invia report** con n8n attivo.