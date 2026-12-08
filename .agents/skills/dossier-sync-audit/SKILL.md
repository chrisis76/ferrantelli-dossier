---
name: dossier-sync-audit
description: Confronta automaticamente i contenuti delle tre viste del profilo in ferrantelli-dossier (Home Classica index.html, Lens 01 Aree Profilo, Lens 02 Per Settore) segnalando disallineamenti, argomenti mancanti e proposte di sincronizzazione.
---

# Skill: `dossier-sync-audit` — Audit di Allineamento tra Home e Dossier Lens

## Quando usarla
Usa questa skill ogni volta che:
- vengono modificati i testi o le card della sezione `02 // Aree di Intervento` in `index.html`;
- vengono aggiunti, rinominati o spostati nodi/foglie in `apps/lens/lens-data.js` (`competenze` o `settori`);
- l'utente chiede di confrontare *"cosa c'è nella Home vs Lens 01 vs Lens 02"*, *"verifica se manca qualcosa tra le viste"* oppure *"allinea la matrice contenuti"*.

## Principi inderogabili
1. **Non modificare automaticamente `apps/lens/lens-data.js` né `index.html`** durante l'audit: produci prima il report di confronto e attendi conferma dell'utente su cosa allineare.
2. **Rispetta la differenza di registro tra le viste:**
   - **Home Classica (`index.html`):** taglio narrativo orientato a *esigenze concrete e soluzioni* (niente muri di sigle).
   - **Lens 01 (`competenze`):** mappa analitica completa per aree di competenza (equivalente interattivo del CV).
   - **Lens 02 (`settori`):** raggruppamento trasversale per settore/campo d'uso.
3. **Zero perdita di contenuti:** prima di proporre la rimozione di testi dalla Home, verifica che siano salvati in `_private/archivio-testi-home.md`.

## Procedura passo-passo

### 1. Raccolta delle 3 sorgenti
Leggi i seguenti file del repository:
1. `index.html` — estrai tutte le `<article class="card">` e **ogni singolo `<li data-lens-ref="...">`** nella sezione `#interventi` (titolo punto, descrizione, riferimenti `data-lens-ref` multipli, eventuali tag visivi `.ps-tags`).
2. `apps/lens/lens-data.js` — estrai la struttura di:
   - `LENS_PERSPECTIVES.competenze.areas` (Livello 1, 2 e 3);
   - `LENS_PERSPECTIVES.settori.areas` (Livello 1, 2 e 3).
3. `docs/08-matrice-allineamento-contenuti.md` — verifica la baseline granulare punto-per-punto (18 voci).

### 2. Confronto incrociato (3-Way Diff granulare punto-per-punto)
Confronta ogni singolo punto `<li>` e i nodi di Lens su 4 dimensioni:
- **Integrità dei riferimenti `data-lens-ref` su ogni `<li>`:** controlla che ogni percorso `settore/figlio` citato esista davvero in `LENS_PERSPECTIVES.settori`.
- **Presente in Home ma assente in Lens 01 / Lens 02:** segnala nuovi servizi, tecnologie o casi d'uso introdotti in Home che potrebbero arricchire Lens (es. Odoo, WooCommerce, uso metadati PDF per studi professionali).
- **Presente in Lens 01 ma assente in Lens 02 (e viceversa):** verifica che non ci siano competenze chiave rimaste in una sola delle due viste di Lens.
- **Presente in Lens ma assente in Home:** distingui chiaramente tra:
  - *omissioni intenzionali* (Cultura/Hobby, sigle iper-tecniche, certificazioni di dettaglio già nelle sezioni 04–05);
  - *possibili mancanze reali* che meriterebbero un cenno in una delle card della Home.

### 3. Output richiesto
Presenta all'utente un report sintetico in italiano strutturato in 4 blocchi:
1. **Esito riferimenti `data-lens-ref`:** `[PASS]` o elenco ID non trovati.
2. **Tabella sinottica** (`Tema / Area` | `Home` | `Lens 01` | `Lens 02` | `Stato`).
3. **Gap rilevati** (Home → Lens, Lens 01 ↔ Lens 02, Lens → Home).
4. **Proposte concrete di allineamento** (massimo 3–5 azioni mirate, chiedendo conferma prima di modificare qualsiasi file).

### 4. Aggiornamento documentazione (solo dopo ok utente)
Se l'utente approva gli allineamenti, aggiorna `docs/08-matrice-allineamento-contenuti.md` e verifica che `python scripts/python/audit_site.py` restituisca `[PASS]`.
