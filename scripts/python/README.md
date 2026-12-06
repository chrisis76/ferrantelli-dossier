# Script & Utility Python (`scripts/python/`)

Questa cartella ospita gli script **Python 3** di automazione, verifica tecnica e utilità da terminale collegati al progetto `ferrantelli-dossier`, mantenuti rigorosamente separati dal codice frontend (`index.html`, `css/`, `js/`).

## Script Disponibili

### `audit_site.py` — Audit Automatico Privacy, OPSEC, SEO/GEO & SHA-256
Script in Python 3 (solo libreria standard, zero dipendenze esterne) che controlla:
1. Assenza di chiamate a CDN esterne o tracker in tutti i file `.html`, `.css` e `.js`.
2. Rispetto delle regole OPSEC (nessun `mailto:` o `tel:` in chiaro nei file HTML).
3. Presenza dei file SEO/GEO (`robots.txt`, `sitemap.xml`, `llms.txt`) e validità del blocco `JSON-LD` in `index.html`.
4. Calcolo opzionale del manifest **SHA-256** dei file web principali.

#### Utilizzo da Terminale
```bash
# Esegue i controlli Privacy, OPSEC e SEO/GEO
python scripts/python/audit_site.py

# Esegue i controlli e stampa anche le impronte SHA-256 dei file web
python scripts/python/audit_site.py --manifest
```
