# 03 — Checklist di Collaudo, Errori Tipici e Sicurezza (Modulo 16)

> Guida rapida per verificare i workflow di pubblicazione e diagnosticare gli errori più comuni restituiti dalla Graph API.

---

## 1. Checklist di collaudo
- [ ] Pagina Facebook di test creata (anche in bozza/non pubblicata).
- [ ] `PAGE_ACCESS_TOKEN` salvato solo in `x.env` o nelle credenziali/variabili d'ambiente di n8n (mai committato su Git).
- [ ] Permessi attivi verificati nel *Graph API Explorer* (`pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `read_insights`).
- [ ] Test pubblicazione immediata riuscito (`{"id": "<page_post_id>"}`).
- [ ] Test pubblicazione programmata riuscito (`published: false` + `scheduled_publish_time`).
- [ ] Test `GET` metriche riuscito e inviato correttamente su Telegram.
- [ ] Eventuale profilo Instagram convertito in **Creator** gratuito (consapevole che diventa pubblico).

---

## 2. Errori tipici della Graph API e cosa controllare

| Codice errore | Significato comune | Cosa controllare per primo |
| :--- | :--- | :--- |
| **190** (`OAuthException`) | Token scaduto, non valido o malformattato. | Rigenera il token nel Graph API Explorer; verifica di non aver lasciato spazi o virgolette in n8n. |
| **200 / 10** (`Permissions error`) | Permessi insufficienti oppure stai usando uno User Token al posto del Page Token. | Verifica che il token sia quello specifico restituito da `GET /me/accounts` e che includa `pages_manage_posts` (per pubblicare) o `read_insights` (per gli insights). |
| **100** (`Invalid parameter`) | Campo mancante/errato, `scheduled_publish_time` fuori finestra (min 10 min, max 30 giorni) o metrica Insights deprecata. | Controlla il payload JSON, il timestamp in **secondi** (non millisecondi) e i nomi esatti dei parametri per la versione `v27.0`. |
| **Instagram URL error** | Meta non riesce a scaricare l'immagine per `/media`. | Assicurati che l'URL sia pubblico (HTTPS), diretto al file e in formato **JPEG**. |