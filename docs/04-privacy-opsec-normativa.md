# 04 — Privacy-by-Design, OPSEC & Quadro Normativo

> **Ruolo del documento:** Raccoglie le regole di protezione dei dati, le precauzioni OPSEC applicate al sito e i riferimenti normativi di settore.  
> **Torna a:** [`docs/INDEX.md`](INDEX.md)

---

## 1. Principi Privacy-by-Design del Sito

Il sito `ferrantelli-dossier` applica la minimizzazione dei dati come requisito tecnico verificabile, non come semplice slogan:

* **0 Cookie di profilazione o terze parti:** nessuna necessità di banner invasivi; l'unico dato salvato localmente è la preferenza opzionale Light/Dark Mode in `localStorage` (dato puramente tecnico di interfaccia).
* **0 Tracker & 0 Chiamate CDN esterne:** nessuno script esterno di analytics, nessun pixel di terze parti, nessun font caricato da server remoti (vedi [`ADR-002`](adr/ADR-002-font-self-hosted.md)).
* **Micro-App 100% Client-Side:** file, immagini e bozze di report elaborati nelle app (`apps/`) non lasciano mai il dispositivo dell'utente.
* **Trasparenza verificabile:** il pannello `[ Ispeziona Sorgente & Privacy ]` consente a chiunque di verificare stack, policy e link al repository sorgente.

---

## 2. Regole OPSEC (Sicurezza Operativa) sui Contatti e Dati Pubblici

Un profilo attento all'informatica e al settore investigativo deve applicare l'igiene digitale prima di tutto su sé stesso:

* **Nessuna email o telefono in chiaro nell'HTML:** evita harvesting automatico da parte di bot, spam e correlazioni indesiderate.
* **Canale pubblico protetto:** il sito espone esclusivamente un **form "Contattami"** gestito lato piattaforma (es. Netlify Forms con campo *honeypot* antispam; vedi [`ADR-004`](adr/ADR-004-contatti-opsec-netlify-forms.md)).
* **Recapiti diretti mirati:** telefono ed email diretta vengono condivisi nel **CV PDF** o in sede di candidatura mirata.
* **Dati fittizi nei fac-simile:** tutti gli esempi di report, screenshot o casi studio pubblicati sul sito usano esclusivamente soggetti, targhe, indirizzi e aziende **100% fittizi**.

---

## 3. Quadro Normativo di Riferimento (Studio & Consapevolezza)

### Ambito Protezione Dati (Trasversale IT & Investigazioni)
* **GDPR — Regolamento (UE) 2016/679:** principi di liceità, minimizzazione, integrità e riservatezza (*art. 5*), *Privacy by Design e by Default* (*art. 25*).
* **Regole Deontologiche per investigazioni difensive e private:** limiti nella raccolta di informazioni in luogo pubblico e su fonti aperte.

### Ambito Investigativo Privato Italiano
* **T.U.L.P.S. — Art. 134 e seguenti (R.D. 773/1931):** disciplina delle licenze prefettizie per gli istituti di investigazione privata e requisiti di legalità dell'attività investigativa.
* **T.U.L.P.S. — Art. 139:** obbligo di riservatezza/segreto professionale e dovere di prestare la propria opera su richiesta dell'autorità di Pubblica Sicurezza.
* **D.M. 269/2010 (in particolare Art. 5, comma 1):** disciplina organizzativa, tipologie di indagine autorizzate (ambito privato, aziendale, commerciale, assicurativo, difensivo), requisiti dei collaboratori (**C.I.I.E.** — Collaboratori per gli Incarichi Investigativi Elementari) e uso lecito degli strumenti tecnici.
* **Integrità e valenza probatoria della documentazione:** cura della cronologia oggettiva, distinzione netta tra fatti osservati e valutazioni, conservazione dei metadati e delle impronte di integrità (es. SHA-256) per rendere i report solidi anche in sede giudiziaria.
