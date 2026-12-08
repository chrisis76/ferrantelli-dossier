# 03 — Design System ("Dossier Operativo / Tactical Minimal")

> **Ruolo del documento:** Definisce le regole visive, i token CSS, la tipografia e l'accessibilità affinché tutte le pagine e micro-app abbiano la stessa identità grafica.  
> **Torna a:** [`docs/INDEX.md`](INDEX.md)

---

## 1. Principi Visivi

* **Estetica "Dossier Operativo":** interfaccia pulita, strutturata come una scheda tecnica o un fascicolo digitale ad alta leggibilità.
* **Gerarchia netta:** numeri di sezione in monospaziato (`01 //`, `02 //`), bordi sottili, spaziature regolari, zero animazioni dispersive.
* **Mobile-first & Print-friendly:** leggibile su smartphone, desktop e stampabile in modo ordinato (`@media print`, utile soprattutto per il Report Builder e il fac-simile).

---

## 2. Token Colore (`css/tokens.css`)

### Tema di Default: Chiaro (`Light Mode`)
| Variabile CSS | Valore | Utilizzo |
| :--- | :--- | :--- |
| `--bg-primary` | `#F8FAFC` | Sfondo pagina principale (bianco ghiaccio) |
| `--bg-surface` | `#FFFFFF` | Sfondo card, pannelli, modali |
| `--bg-subtle` | `#F1F5F9` | Sfondo badge, campi codice, righe alternate |
| `--border-default` | `#E2E8F0` | Bordi sottili card e separatori |
| `--text-primary` | `#0F172A` | Titoli e testo principale ad alto contrasto |
| `--text-secondary` | `#475569` | Sottotitoli, metadati, didascalie |
| `--accent` | `#1D4ED8` | Blu cobalto istituzionale (link, CTA, focus, badge attivi) |
| `--accent-hover` | `#1E40AF` | Stato hover sui pulsanti primari |
| `--status-ok` | `#0F766E` | Indicatori di stato positivo / privacy ok |
| `--status-warn` | `#B45309` | Avvisi tecnici (es. GPS rilevato in EXIF) |

### Tema Alternativo: Scuro (`Dark Mode` — `[data-theme="dark"]`)
| Variabile CSS | Valore | Utilizzo |
| :--- | :--- | :--- |
| `--bg-primary` | `#0F172A` | Sfondo pagina (ardesia scuro) |
| `--bg-surface` | `#1E293B` | Sfondo card e modali |
| `--bg-subtle` | `#334155` | Badge e blocchi secondari |
| `--border-default` | `#334155` | Bordi sottili |
| `--text-primary` | `#F8FAFC` | Testo principale |
| `--text-secondary` | `#94A3B8` | Metadati e sottotitoli |
| `--accent` | `#3B82F6` | Blu cobalto schiarito per garantire contrasto WCAG AA su sfondo scuro |

---

## 3. Tipografia (Self-Hosted)

* **Font Primario (testi, UI, paragrafi):** `Inter` (pesi `400`, `500`, `600`, `700`).
* **Font Tecnico (numeri sezione, codici, hash SHA-256, tag, pannello ispezione):** `JetBrains Mono` (pesi `400`, `600`).
* **Caricamento:** file `.woff2` ospitati in `assets/fonts/` con `font-display: swap;` e fallback di sistema (`system-ui, sans-serif` e `ui-monospace, monospace`). Vedi [`ADR-002`](adr/ADR-002-font-self-hosted.md).

---

## 4. Accessibilità (WCAG 2.1 AA)

* Contrasto minimo `4.5:1` per il testo normale e `3:1` per titoli grandi e bordi interattivi, sia in Light Mode che in Dark Mode.
* Navigazione completa da tastiera con `:focus-visible` ben evidenziato (`2px solid var(--accent)`).
* Link "Salta al contenuto principale" (`skip-link`) in testa al documento.
* Modale `[ Ispeziona Sorgente & Privacy ]` chiudibile con tasto `Esc`, clic esterno e gestione del focus.
* Rispetto di `@media (prefers-reduced-motion: reduce)`.

---

## 5. Anatomia Card Micro-App & Carosello (`#laboratorio`)

Standard grafico obbligatorio per tutte le card presenti nel carosello della sezione `02 // LABORATORIO & FASCICOLI PROGETTO` in `index.html` (così da mantenere coerenza visiva sia su desktop sia su smartphone):

### Struttura HTML / Visiva (3 blocchi verticali)
1. **Testata a tutta larghezza (`.lab-slide-header`):**
   - Riga `.lab-meta`: codice in monospaziato (`.card-kicker`, es. `TOOL 01 // ...` o `FASCICOLO PRJ-001 // ...`) + badge di stato (`.badge-phase.badge-live`).
   - Titolo `<h3>` a piena larghezza (mai affiancato all'immagine, per evitare a capo forzati su smartphone).
2. **Corpo editoriale (`.lab-slide-body` con `display: flow-root`):**
   - **Emblema / Logo (`.lab-emblem`):** flottato a sinistra (`float: left`), dimensione **`108×108 px`** su desktop e **`84×84 px`** su smartphone (`<= 520px`), bordo `1px solid var(--border-default)`, sfondo `var(--bg-subtle)`, raggio `var(--radius-md)`.
   - **Formato icona/logo:** SVG monocolore `stroke` (`viewBox="0 0 48 48"`, `72×72 px` desktop / `56×56 px` mobile, colore `var(--accent)`) oppure PNG/WebP ottimizzato `256×256 px` (`object-fit: contain`, peso target `< 65 KB`).
   - **Testo `<p>`:** scorre naturalmente a destra dell'emblema e prosegue sotto a tutta larghezza (massimo 3–4 righe).
3. **Barra azioni (`.lab-slide-actions`):**
   - Separata da un filetto superiore `1px solid var(--border-default)`.
   - Contiene la CTA primaria (`.btn.btn-primary.btn-mono`) ed eventuale secondaria (`.btn.btn-mono`), oppure i tag tecnici (`.tag`) per i progetti esterni.

### Navigazione del Carosello (`.lab-carousel-nav`)
* **Tab Menu (`.lab-tabs`):** pillole numerate (`01 · Nome Breve`, `02 · ...`) con stato attivo `.is-active` sincronizzato via JS (`initLabCarousel()` in `js/main.js`).
* **Frecce + Contatore (`.lab-arrows`):** pulsanti `←` / `→` + indicatore `N / Totale`.
* **Swipe Mobile:** pista `.lab-track` con `overflow-x: auto` e `scroll-snap-type: x mandatory` (zero librerie esterne).
