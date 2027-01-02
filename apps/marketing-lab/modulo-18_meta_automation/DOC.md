# Modulo 18 — Meta Editorial Automation Pipeline (n8n + AI + Sheets)

Sistema editoriale end-to-end **human-in-the-loop** per la gestione completa di contenuti su **Facebook** e **Instagram**, costruito su **n8n**, **Google Gemini**, **Telegram**, **GitHub Media (`chrisis76/marketinglab-media`)**, **Google Sheets (`MarketingLab_Meta_DB`)** e **Meta Graph API**.

## Architettura dei 3 Workflow n8n

| Workflow | ID n8n | Stato | Ruolo |
| :--- | :--- | :--- | :--- |
| **`Modulo18_Meta_Intake_AI_Telegram`** (WF #0) | `KtLggnWIUyH8ZjQ0` | `Active` (19 nodi) | Intake multi-formato da Telegram (`PHOTO`, `VIDEO <= 20 MB`, `VIDEO_TOO_LARGE`, `URL`, `TEXT`), upload media su GitHub, generazione 3 varianti AI con Gemini, salvataggio in `1_Calendario` (`DRAFT`) e approvazione inline (`1️⃣`, `2️⃣`, `3️⃣`, `❌ Scarta`). |
| **`Modulo18_Meta_Publisher_Auto`** (WF #1) | `ydpWFk23p9vMXDdL` | `Bozza` (9 nodi) | Legge le righe `APPROVED` da `1_Calendario` e smista su FB/IG. Tutti i 5 nodi di scrittura/pubblicazione (`4a`, `4b`, `5a`, `5b`, `5c`) sono creati `disabled: true` per sicurezza. |
| **`Modulo18_Meta_Analytics_Sync`** (WF #2) | `D5vfFLISWEM0MfDI` | `Bozza` (30 nodi) | Sola lettura (`GET`) in 2 rami paralleli: log metriche post multi-riga in `2_Metrics_Log` (23 colonne, scale `0–1`, `Europe/Rome`) e audit audience IG/FB in `3_Audience_Audit` (11 colonne, conversione fuso `America/Los_Angeles` → `Europe/Rome`). |

## Sicurezza & OPSEC
- Nessun token, API key o credenziale è presente nel front-end o nei file committati su Git.
- Tutti i segreti risiedono in `x.env` (escluso da `.gitignore`) e nelle credenziali criptate di n8n (`Telegram account`, `Google Sheets account`, `Google Gemini(PaLM) Api account 2`, `Meta Page Token`, `GitHub account (chrisis76)`).

## Prossime implementazioni pianificate
- Collaudo end-to-end di tutti i formati su WF #0 e verifica multi-run di WF #2 (`2_Metrics_Log` + `followers_delta` in `3_Audience_Audit`).
- Evoluzione WF #1: sostituzione placeholder `{{PAGE_ID}}`/`{{IG_USER_ID}}`, allineamento `v27.0`, supporto completo `BOTH`, Reels con polling, `external_link`, filtro `publish_at` e `Schedule Trigger`.
- WF #3 (opzionale): report settimanale AI su Telegram basato su `2_Metrics_Log` e `3_Audience_Audit`.
- Esportazione snapshot JSON anonimizzato (`data/mod18_snapshot.json`) per mostrare statistiche reali/aggregate in `index.html`.
