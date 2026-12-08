# Skill AI di Progetto (`.agents/skills/`)

Questa cartella contiene le **routine operative per agenti AI** specifiche del repository `ferrantelli-dossier`.

## Perché sono versionate nel repository?
Invece di riscrivere ogni volta prompt lunghi in chat, le regole di qualità del progetto vengono salvate come file `SKILL.md` standard (con metadati YAML `name` e `description`). In questo modo:
* qualsiasi sessione con Antigravity / agenti compatibili applica automaticamente gli stessi standard;
* in sede di colloquio è immediatamente visibile **come viene governata l'Intelligenza Artificiale** nel ciclo di sviluppo.

## Skill Disponibili

| Skill | File | Scopo |
| :--- | :--- | :--- |
| `dossier-new-section` | [`dossier-new-section/SKILL.md`](dossier-new-section/SKILL.md) | Progettare e aggiungere nuove sezioni/pagine rispettando Design System, SEO e OPSEC |
| `dossier-privacy-seo-audit` | [`dossier-privacy-seo-audit/SKILL.md`](dossier-privacy-seo-audit/SKILL.md) | Verificare 0 tracker, 0 CDN esterne, OPSEC contatti, SEO tecnico, JSON-LD e `llms.txt` |
| `dossier-update-docs` | [`dossier-update-docs/SKILL.md`](dossier-update-docs/SKILL.md) | Tenere allineati `README.md`, `docs/INDEX.md`, guide e ADR dopo modifiche strutturali |
| `dossier-sync-audit` | [`dossier-sync-audit/SKILL.md`](dossier-sync-audit/SKILL.md) | Confrontare i contenuti tra Home (`index.html`), Lens 01 e Lens 02 segnalando gap e proposte di allineamento |
