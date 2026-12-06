---
name: dossier-update-docs
description: Mantiene sincronizzati README.md, docs/INDEX.md, i documenti modulari in docs/ e gli ADR in docs/adr/ dopo qualsiasi modifica strutturale o tecnica al repository ferrantelli-dossier.
---

# Skill: Allineamento Documentazione (`dossier-update-docs`)

Usa questa routine ogni volta che aggiungi, rinomini o modifichi file chiave, micro-app, script Python o decisioni architetturali in `ferrantelli-dossier`.

## 1. Verifica File Impattati
Controlla cosa è cambiato nel repository e individua i documenti corrispondenti:
* **Nuovi file `.md` o rinomine:** aggiorna `docs/INDEX.md` e verifica che non esistano link rotti in `README.md`.
* **Nuova decisione tecnica** (es. aggiunta libreria, cambio hosting, cambio strategia form/font): crea un nuovo `docs/adr/ADR-NNN-titolo.md` e registralo in `docs/INDEX.md`.
* **Nuova micro-app in `apps/`:** aggiorna `apps/README.md`, `docs/02-architettura-tecnica.md`, `sitemap.xml` e `llms.txt`.
* **Nuovo script in `scripts/python/`:** aggiorna `scripts/python/README.md`.
* **Avanzamento fase di progetto:** aggiorna la checklist "Stato Avanzamento Progetto" in `README.md`.

## 2. Regole di Stile Documentale
* Mantieni il principio **Single Source of Truth**: non duplicare interi paragrafi in più file; usa invece link relativi tra documenti.
* Usa un linguaggio asciutto, oggettivo e leggibile in sede di colloquio.

## 3. Controllo Finale Link
Verifica con una rapida ricerca che tutti i link relativi presenti in `README.md` e `docs/INDEX.md` puntino a file realmente esistenti.
