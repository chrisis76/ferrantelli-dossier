# 06 — Metodologia di Sviluppo & Guida AI Workflow

> **Ruolo del documento:** Spiega *come* viene sviluppato e mantenuto questo progetto con l'ausilio dell'Intelligenza Artificiale in VS Code / Antigravity. Utile sia come guida personale di apprendimento sia come riferimento da mostrare in un colloquio.  
> **Torna a:** [`docs/INDEX.md`](INDEX.md)

---

## 1. Filosofia di Lavoro: "Prima il Metodo, Poi il Codice"

Usare l'IA in modo professionale non significa chiedere "fammi un sito" in un solo prompt, ma governare il processo con le stesse buone pratiche dell'ingegneria del software:

1. **Progettazione scritta (`Master Blueprint` + `docs/`):** ogni scelta viene prima discussa e fissata in Markdown.
2. **Docs-as-Code:** la documentazione vive nello stesso repository Git del codice ed è indicizzata da [`docs/INDEX.md`](INDEX.md).
3. **Decisioni tracciate (`docs/adr/`):** ogni scelta importante (stack, font, SEO/GEO, form contatti) ha un breve documento che spiega *il contesto, la decisione e i compromessi*.
4. **Template riutilizzabili (`docs/templates/`):** standardizzano il modo in cui si progettano pagine, micro-app, progetti portfolio e report.
5. **Routine AI versionate (`.agents/skills/`):** le istruzioni ricorrenti per l'agente AI non restano nella chat, ma diventano file `SKILL.md` chiari, ispezionabili e ripetibili.

---

## 2. Le 6 Fasi del Progetto

| Fase | Obiettivo | Concetti Metodologici Appresi |
| :--- | :--- | :--- |
| **Fase 1** | Revisione Blueprint & Decisioni | Analisi requisiti, posizionamento, trade-off tecnici |
| **Fase 2** | Impalcatura Repository & `docs/` | Docs-as-Code, indice documentale, ADR, template d'ufficio |
| **Fase 3** | Creazione Skill AI in `.agents/skills/` | Prompt engineering strutturato, automazione controlli qualità |
| **Fase 4** | Sviluppo Core Sito + SEO/GEO | Design Tokens, HTML semantico, self-hosting, JSON-LD, `llms.txt` |
| **Fase 5** | Micro-App JS (`apps/`) & Utility Python | Elaborazione client-side (`Web Crypto API`), separazione script CLI |
| **Fase 6** | Audit, Git Workflow & Deploy | Lighthouse/Privacy audit, Conventional Commits, CI/CD statico |

---

## 3. Convenzioni Git (Conventional Commits)

Quando inizializzeremo il repository Git, ogni commit seguirà un prefisso chiaro per rendere leggibile la cronologia del lavoro:

* `docs:` — modifiche o aggiunte alla documentazione (`docs/`, `README.md`, ADR)
* `feat:` — nuova funzionalità o nuova sezione/micro-app
* `style:` — modifiche puramente estetiche o CSS senza cambio di logica
* `fix:` — correzione di un bug o di un problema di accessibilità/SEO
* `chore:` — manutenzione, configurazioni, skill AI, pulizia file

*Esempio:* `docs: create docs index, core guides, ADRs and office templates`

---

## 4. Come Usare le Skill di Progetto (Fase 3)

Le skill locali in `.agents/skills/` definiranno 3 procedure standard:
1. **`dossier-new-section`:** aggiunge una sezione o pagina seguendo `03-design-system.md` e `template-pagina-web.md`.
2. **`dossier-privacy-seo-audit`:** verifica automaticamente l'assenza di tracker/CDN esterne, il rispetto delle regole OPSEC e la correttezza di SEO/JSON-LD/`llms.txt`.
3. **`dossier-update-docs`:** mantiene allineati `README.md`, `docs/INDEX.md` e gli ADR dopo modifiche strutturali.
