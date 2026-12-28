# 01 — Token, Permessi e Differenze tra Facebook Pages API e Instagram API

> Approfondimento tecnico del **Modulo 16** sui requisiti di autenticazione e sui limiti operativi delle API organiche di Meta.

---

## 1. User Token vs Page Access Token vs System User Token

L'errore più frequente quando si passa dalla Marketing API (Modulo 14) alla pubblicazione organica è usare lo stesso token:

| Tipo di Token | A cosa serve | Scadenza tipica |
| :--- | :--- | :--- |
| **User Access Token** | Leggere l'elenco delle Pagine (`GET /me/accounts`), gestire campagne Ads (sandbox/reali). | Short-lived (~1-2 ore) o Long-lived (~60 giorni). |
| **Page Access Token** | Pubblicare post e leggere Insights **a nome di una specifica Pagina Facebook**. | Se ricavato da un User Token long-lived, non ha scadenza standard finché restano validi i permessi dell'utente. |
| **System User Token** | Automazioni stabili di produzione dentro un *Business Portfolio* (senza dipendere da un singolo utente). | Permanente (finché non revocato). |

### Come ottenere il Page Access Token
1. Apri il [Graph API Explorer](https://developers.facebook.com/tools/explorer/).
2. Seleziona la tua app Meta e aggiungi i permessi:
   * `pages_show_list`
   * `pages_read_engagement`
   * `pages_manage_posts`
   * `read_insights` (per visualizzazioni/copertura)
   * `publish_video` (solo se devi caricare video)
3. Esegui:
   ```text
   GET /me/accounts?fields=id,name,access_token
   ```
4. Copia `id` (`PAGE_ID`) e `access_token` (`PAGE_ACCESS_TOKEN`) relativi alla tua Pagina di test.

*(Nota: finché l'app resta in **Development Mode** e pubblichi solo sulle tue Pagine di test, non serve la App Review.)*

---

## 2. Facebook Pages API (Pubblicazione in 1 passaggio)

* **Post di testo o con link:** `POST https://graph.facebook.com/v27.0/{PAGE_ID}/feed`
  * Parametri: `message`, `link` (opzionale), `access_token`.
* **Post con immagine:** `POST https://graph.facebook.com/v27.0/{PAGE_ID}/photos`
  * Parametri: `url` (link pubblico all'immagine), `caption` (testo), `access_token`.
* **Post programmato:** aggiungi `published: false` e `scheduled_publish_time` (intero Unix timestamp in secondi, tra 10 minuti e 30 giorni nel futuro).

---

## 3. Instagram Content Publishing API (Pubblicazione in 2 passaggi)

### Requisiti account
* Non funziona su profili personali.
* Richiede un account **Creator** o **Business** (entrambi **gratuiti**; comportano solo che il profilo diventi pubblico).

### Flusso a 2 step
1. **Crea il contenitore multimediale:**
   ```text
   POST https://graph.facebook.com/v27.0/{IG_USER_ID}/media
   ```
   Parametri: `image_url` (URL pubblico **JPEG**), `caption`, `access_token` (oppure `media_type=REELS`/`VIDEO`/`CAROUSEL`). Restituisce `{"id": "<CREATION_ID>"}`.
2. **Pubblica il contenitore:**
   ```text
   POST https://graph.facebook.com/v27.0/{IG_USER_ID}/media_publish
   ```
   Parametri: `creation_id`, `access_token`.

### Limiti principali
* **Max 100 post via API ogni 24 ore** (finestra mobile), verificabile con `GET /{IG_USER_ID}/content_publishing_limit`.
* Carosello: conta come 1 singolo post (fino a 20 elementi).
* Immagini: solo formato **JPEG** accessibile pubblicamente (Meta scarica il file dai server).

---

## 4. Documentazione ufficiale
* [Pages API Overview](https://developers.facebook.com/documentation/pages-api/overview)
* [Pages API — Posts & Scheduling](https://developers.facebook.com/documentation/pages-api/posts)
* [Instagram Content Publishing API](https://developers.facebook.com/documentation/instagram-platform/content-publishing)