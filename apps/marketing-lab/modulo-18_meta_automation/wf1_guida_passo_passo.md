# WF #1 — `Modulo18_Meta_Publisher_Auto` (Guida Passo-Passo)

## 1. Obiettivo e strategia di sicurezza
Costruire il workflow che legge le righe approvate (`status = APPROVED`) da `1_Calendario` e le instrada verso Facebook/Instagram, **tenendo disattivati i nodi di pubblicazione reale e di aggiornamento a `PUBLISHED`** finché non saranno pronti i contenuti definitivi (immagini/video o link).

- **Come disattivare un nodo in n8n:** seleziona il nodo sul canvas e premi **`D`** (oppure `⋮ → Deactivate`). Il nodo resta salvato e configurato ma viene saltato in esecuzione.

---

## 2. Creazione del workflow e impostazioni iniziali
1. In n8n clicca **`Create Workflow`** e nominalo **`Modulo18_Meta_Publisher_Auto`**.
2. Apri **`⋮ → Settings → Timezone`** e imposta **`Europe/Rome`**.
3. Salva subito il workflow (`Ctrl + S`).

---

## 3. Passo 1 — Trigger manuale (per test sicuri)
1. Aggiungi il nodo **`Manual Trigger`** (`When clicking 'Execute workflow'`).
2. *(In produzione, a sistema finito, verrà sostituito o affiancato da uno `Schedule Trigger`.)*

---

## 4. Passo 2 — Lettura delle righe pronte da Google Sheets
1. Aggiungi **`Google Sheets` → `Get row(s) in sheet`** a destra del trigger.
2. Configura:
   - **Credential:** la stessa credenziale Google Sheets del WF #0.
   - **Document:** `MarketingLab_Meta_DB`
   - **Sheet:** `1_Calendario`
   - **Filter (`Add Filter`):**
     - **Column:** `status`
     - **Value:** `APPROVED`
3. Premi **`Execute step`** per verificare che vengano estratte **solo** le righe approvate con la loro `caption_final`.
*(Questo nodo resta **attivo**.)*

---

## 5. Passo 3 — Smistamento per canale (Facebook / Instagram)
1. Aggiungi un nodo **`Switch`** (oppure un nodo `If`) dopo `Get row(s) in sheet`.
2. Definisci due uscite in base al canale/formato (ad esempio leggendo la colonna `platforms` o `format` di `1_Calendario`):
   - **Ramo Facebook** (es. contiene `FB` o `FACEBOOK`)
   - **Ramo Instagram** (es. contiene `IG` o `INSTAGRAM`)

---

## 6. Passo 4 — Nodi di pubblicazione Meta *(DA DISATTIVARE con `D`)*
Su ciascun ramo aggiungi un nodo **`HTTP Request`** (o il nodo Meta già collaudato) e **premi subito `D` per disattivarlo** fino al test finale:
- **Ramo Facebook (`POST`):** endpoint Pagina Meta Graph API per pubblicare testo (`message` = `{{ $json.caption_final }}`).
  - *Nota futura per link esterni:* aggiungere il campo opzionale `link` (es. da una futura colonna `external_link`) per generare l'anteprima cliccabile di pagine web o video esterni.
- **Ramo Instagram (`POST`):** flusso in due passaggi (creazione container media con `image_url`/`video_url` da `media_urls` + `caption` = `{{ $json.caption_final }}`, poi `media_publish`).
  - *Nota:* Instagram richiede obbligatoriamente un media pubblico raggiungibile da URL e non rende cliccabili i link nel testo del post.

---

## 7. Passo 5 — Aggiornamento stato su Google Sheets *(DA DISATTIVARE con `D`)*
A destra dei nodi Meta (o dopo un nodo `Merge`), aggiungi **`Google Sheets` → `Update row in sheet`** e **disattivalo con `D`**:
- **Document:** `MarketingLab_Meta_DB` → **Sheet:** `1_Calendario`
- **Column to match on:** `post_id`
- **Campi da aggiornare quando sarà attivo:**
  - `post_id`: `{{ $('Get row(s) in sheet').item.json.post_id }}`
  - `status`: `PUBLISHED`
  - `fb_post_id` / `ig_media_id`: ID restituito dalla risposta di Meta Graph API

*(Tenere disattivato questo nodo insieme a quelli Meta evita che le righe `APPROVED` vengano marcate come pubblicate per finta.)*

---

## 8. Idea da integrare in fase successiva: contenuti con link esterni
- Prevedere nel database `1_Calendario` una colonna dedicata (es. `external_link`) oppure gestire `format = LINK`.
- **Facebook:** usa il parametro `link` nativo di Graph API.
- **Instagram:** usare media + testo con rimando al link in bio (o sticker link nelle Storie).


---

## 8. Versione Finale Implementata in n8n (`ydpWFk23p9vMXDdL` — 25 nodi, `v27.0`)
- **ID reali & versione API:** sostituiti tutti i placeholder con `540894953024301` (*Labradoors*), `17841476275229230` (*`@ferrantellichristian`*) e `/v27.0/` con credenziale `Meta Page Token`.
- **Filtro temporale intelligente:** legge le righe `status = SCHEDULED`, applica `Filter Due Posts (publish_at <= now)` (non salta mai nessun post anche dopo riavvii) e include `Schedule (15 min)` in standby accanto al `Manual Trigger`.
- **Supporto `BOTH` parallelo e multi-formato:**
  - **Facebook (`Switch FB Format`):** `VIDEO/REEL` (`graph-video.facebook.com/v27.0/540894953024301/videos`), `IMAGE` (`/photos`), `LINK` (`/feed` con `link = external_link`), `TEXT` (`/feed`).
  - **Instagram (`IG Is Reel`):** `REEL` con ciclo di polling (`Wait 20s` → `status_code` → `FINISHED` / `ERROR` o `EXPIRED` → `Stop and Error` dinamico) e `IMAGE` (`/media` → `/media_publish`).
- **Sicurezza attiva:** workflow `active=False` e tutti gli **11 nodi HTTP e Update Sheets** mantenuti **`disabled: true`** fino al go-live.
