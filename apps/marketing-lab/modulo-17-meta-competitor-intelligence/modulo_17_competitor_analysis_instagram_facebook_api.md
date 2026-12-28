# 01 — Competitor Analysis (Instagram & Facebook): Come Funziona via API

> Approfondimento tecnico del **Modulo 17** sui meccanismi ufficiali con cui software come Metricool raccolgono metriche pubbliche dei concorrenti su **Instagram** e **Facebook**, e su come replicare la stessa pipeline in **n8n + Google Sheets**.

---

## 1. Requisiti e permessi per interrogare Instagram (`Business Discovery API`)
Per leggere i dati pubblici di un altro account Instagram **Business o Creator** non serve l'approvazione del competitor, ma serve una configurazione minima sul tuo lato:
* Un tuo **account Instagram professionale** (Creator o Business, gratuito) collegato a una Pagina Facebook.
* Il tuo **`IG_USER_ID`** (recuperabile da `GET /me/accounts?fields=instagram_business_account`).
* Un token con i permessi **`instagram_basic`**, **`pages_show_list`** e **`pages_read_engagement`** (con app in *Development Mode* basta per testare i propri account/workflow).

### Endpoint Instagram Business Discovery API
```text
GET https://graph.facebook.com/v27.0/{IG_USER_ID}?fields=business_discovery.username(NOME_COMPETITOR){username,name,followers_count,follows_count,media_count,media.limit(10){caption,like_count,comments_count,timestamp,media_type,permalink}}&access_token={ACCESS_TOKEN}
```
*(Nota: l'endpoint funziona **solo** se l'account interrogato `NOME_COMPETITOR` è un account pubblico **Business o Creator**. Se è un profilo personale o privato, l'API restituisce errore.)*

---

## 2. Dati pubblici Facebook & Meta Ad Library
* **Facebook — Dati pubblici:** follower/like della Pagina, frequenza di pubblicazione, testo dei post e interazioni pubbliche visibili.
* **Meta Ad Library:** archivio pubblico dove è possibile vedere annunci attivi, testi, creatività e piattaforme (Facebook + Instagram) dei competitor (non mostra budget né conversioni).

---

## 3. Cosa vedi davvero vs cosa resta invisibile

| Dati accessibili (pubblici) | Dati inaccessibili (privati del proprietario) |
| :--- | :--- |
| Numero di **follower** e crescita nel tempo (tramite snapshot salvati). | **Reach e Impressions** reali dei singoli post. |
| **Frequenza di pubblicazione** e formati usati (Foto, Reels, Caroselli). | **Clic sui link**, salvataggi privati e visite al profilo. |
| **Like/reazioni** e **commenti** pubblici. | Dati demografici dettagliati dei follower altrui. |
| **Engagement rate stimato** e *top post* del periodo. | Spesa pubblicitaria, CPC, CPA e ROAS delle campagne Ads. |

---

## 4. I competitor sanno che stai guardando le loro statistiche?
**No.** Né Facebook né Instagram inviano notifiche o mostrano elenchi di chi consulta dati pubblici via API o tramite strumenti esterni (Metricool, n8n, Python). L'unico modo per rendersi visibili è compiere un'interazione esplicita (like, commento o follow).

---

## 5. Pipeline `Competitor Snapshot` in n8n + Google Sheets (Instagram + Facebook)

1. **Google Sheets (`Target`):** elenco di 3–5 username Instagram pubblici (es. `competitor_ig`) e/o ID Pagina Facebook.
2. **`Schedule Trigger` (n8n):** ogni giorno (o ogni lunedì alle 08:00 `Europe/Rome`).
3. **`HTTP Request` (`GET`):** chiamata alla *Business Discovery API* di Instagram per ciascuno username (oppure mock JSON durante il test locale).
4. **`Code` (JavaScript):** calcola `avg_likes`, `avg_comments` e `engagement_rate_stimato` (`(avg_likes + avg_comments) / followers_count * 100`) e identifica il *top post*.
5. **Google Sheets (`Storico_Competitor`):** accoda la riga `data, canale, username, follower, post_count, avg_likes, avg_comments, eng_rate_stimato`.
6. **Report Telegram:** invia il riepilogo settimanale con le variazioni (`delta_follower`) rispetto allo snapshot precedente.