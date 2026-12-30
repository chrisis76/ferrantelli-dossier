# Guida Completa: Pubblicazione Automatica Reel Instagram & Video Facebook con n8n

Questo documento raccoglie l'intero percorso tecnico per pubblicare automaticamente e simultaneamente un video su **Instagram (Reel)** e sulla **Pagina Facebook** tramite **n8n in locale** e le **Graph API di Meta**.

---

## 1. A cosa serve n8n in questo flusso

n8n trasforma le chiamate API manuali (come quelle eseguite nel Graph API Explorer) in una **catena automatica e riutilizzabile**:
* Avvia il processo da un unico punto (**Trigger** manuale, programmato o da foglio esterno).
* Esegue in parallelo la pubblicazione verso **Instagram** e verso la **Pagina Facebook**.
* Gestisce automaticamente l'attesa di elaborazione video richiesta da Instagram (`Wait` → controllo `status_code` → `IF` → `media_publish`).
* Invia notifiche di conferma (es. **Telegram**).

> **Nota fondamentale:** tramite le API di Meta è possibile pubblicare **solo su Pagine Facebook** e account **Instagram Business / Creator**, non sui profili Facebook personali.  
> **Nota sull'hosting:** n8n orchestra le chiamate ma **non ospita il file video**. Il `.mp4` deve trovarsi su un **URL pubblico HTTPS diretto** (es. GitHub Pages, Cloudinary, Cloudflare R2) raggiungibile dai server di Meta.

---

## 2. Configurazione Meta: Permessi e Token Permanente

### 2.1 I 7 permessi (scope) richiesti
Prima di generare il token, verifica che tutti e 7 gli scope siano abilitati nella tua app **Meta for Developers** (in **Casi d'uso → Personalizza** e poi in **Facebook Login per le aziende → Configurazioni**):

* `pages_show_list`
* `pages_read_engagement`
* `pages_manage_posts`
* `read_insights`
* `instagram_basic`
* `instagram_content_publish`
* `instagram_manage_insights`

### 2.2 Credenziali base dall'app Meta
In **Impostazioni app → Di base** (*App settings → Basic*), recupera:
* **`META_APP_ID`** (`App ID`)
* **`META_APP_SECRET`** (`App Secret`, visibile cliccando *Mostra*)

### 2.3 Differenza tra i token e gli ID
* **`META_USER_ACCESS_TOKEN`**: token breve (1–2 ore) generato dal **Graph API Explorer** con i 7 scope.
* **`META_PAGE_ACCESS_TOKEN`**: token permanente (senza scadenza) ricavato via Python. **Questo singolo token funziona sia per Facebook sia per Instagram.**
* **`META_PAGE_ID`**: ID numerico della Pagina Facebook.
* **`META_IG_USER_ID`**: ID numerico dell'account Instagram Business/Creator collegato alla Pagina (campo `instagram_business_account.id` restituito da `me/accounts`; **non** è lo `@username`).

### 2.4 File ambiente (`.env` / `x.env`)
> **Sicurezza:** aggiungi sempre `.env` / `x.env` al `.gitignore` per non esporre `META_APP_SECRET` e i token su GitHub.

```env
META_APP_ID=il_tuo_app_id
META_APP_SECRET=la_tua_app_secret
META_USER_ACCESS_TOKEN=il_token_breve_del_graph_api_explorer
```

### 2.5 Script Python per ottenere il `META_PAGE_ACCESS_TOKEN` permanente
Installa le dipendenze se necessario:
```bash
pip install requests python-dotenv
```

Esegui lo script:
```python
import os
import requests
from dotenv import load_dotenv

load_dotenv("x.env")  # sostituisci con ".env" se usi il nome standard

APP_ID = os.getenv("META_APP_ID")
APP_SECRET = os.getenv("META_APP_SECRET")
SHORT_USER_TOKEN = os.getenv("META_USER_ACCESS_TOKEN")

# 1. Scambio: User Token breve -> User Token a 60 giorni
res_long = requests.get(
    "https://graph.facebook.com/oauth/access_token",
    params={
        "grant_type": "fb_exchange_token",
        "client_id": APP_ID,
        "client_secret": APP_SECRET,
        "fb_exchange_token": SHORT_USER_TOKEN,
    },
).json()

long_user_token = res_long.get("access_token")
if not long_user_token:
    raise RuntimeError(f"Errore scambio token: {res_long}")

print("User Token 60gg ottenuto (scade tra ~60 giorni).")

# 2. Recupero Page Access Token permanente + IG User ID
res_pages = requests.get(
    "https://graph.facebook.com/me/accounts",
    params={
        "fields": "id,name,access_token,instagram_business_account",
        "access_token": long_user_token,
    },
).json()

for page in res_pages.get("data", []):
    print(f"\nPagina: {page.get('name')}")
    print(f"META_PAGE_ID={page.get('id')}")
    print(f"META_PAGE_ACCESS_TOKEN={page.get('access_token')}")
    ig = page.get("instagram_business_account", {})
    print(f"META_IG_USER_ID={ig.get('id')}")
```

Verifica opzionale: incolla il `META_PAGE_ACCESS_TOKEN` nell'**Access Token Debugger** di Meta (`https://developers.facebook.com/tools/debug/accesstoken/`) e controlla che **Expires** risulti `Never` e che siano presenti tutti i 7 scope.

---

## 3. Sicurezza in n8n: Credenziali Cifrate (`Query Auth`)

Per evitare di salvare il token in chiaro dentro i nodi `Set` o nel JSON esportato del workflow:

1. In n8n vai su **Overview → Credentials → Create credential** *(non nel `+` interno all'editor del workflow)*.
2. Cerca e seleziona **Query Auth**, poi clicca **Continue**.
3. Rinomina la credenziale in **`Meta Page Token`**.
4. Imposta:
   * **Name:** `access_token`
   * **Value:** il tuo `META_PAGE_ACCESS_TOKEN` permanente.
5. Clicca **Save**.
6. In tutti i nodi `HTTP Request` (`3a`, `3c`, `3e`, `4a`), imposta **Authentication** su:  
   `Generic Credential Type` → **Generic Auth Type:** `Query Auth` → **`Meta Page Token`**.

> **Portabilità:** quando esporti il workflow in `.json`, i valori segreti in **Credentials** non vengono mai inclusi. Importando il workflow su un'altra istanza n8n ti basterà ricreare la credenziale `Meta Page Token` (o migrarla via CLI con `n8n export:credentials` / `import:credentials`).

---

## 4. Schema del Workflow n8n (`Meta_publish_trigger`)

```text
[1. Start]
    ↓
[2. Dati Post]
    ├───► [3a. IG Crea Container]
    │             ↓
    │      [3b. IG Wait (30s)] ◄────────┐
    │             ↓                     │
    │   [3c. IG Stato Container]        │
    │             ↓                     │
    │      [3d. IG Pronto]              │
    │         ├── true  → [3e. IG Pubblica Reel] → [Send a text message (Telegram)]
    │         └── false → [3d. IG Pronto1 (ERROR / EXPIRED?)]
    │                         ├── true  → [Stop and Error]
    │                         └── false → (torna a 3b. IG Wait)
    │
    └───► [4a. FB Pubblica Video] → [Send a video (Telegram)]
```

---

## 5. Configurazione Nodo per Nodo

### 1. `1. Start` (`Manual Trigger`)
* Avvia manualmente il workflow per test e pubblicazioni controllate.

### 2. `2. Dati Post` (`Edit Fields / Set`)
Campi configurati (nessun `access_token` in chiaro):
* `video_url`: `https://chrisis76.github.io/ferrantelli-dossier/assets/video/BuonaDieta.mp4`
* `caption`: testo del post
* `page_id`: `540894953024301`
* `ig_user_id`: `17841476275229230`

### Ramo Instagram (Reel)

#### 3a. `3a. IG Crea Container` (`HTTP Request`)
* **Method:** `POST`
* **URL** *(Expression)*: `=https://graph.facebook.com/v27.0/{{ $('2. Dati Post').item.json.ig_user_id }}/media`
* **Auth:** `Query Auth` → `Meta Page Token`
* **Body (`form-urlencoded`):**
  * `media_type` = `REELS`
  * `video_url` *(Expression)* = `={{ $json.video_url }}`
  * `caption` *(Expression)* = `={{ $json.caption }}`
  * `share_to_feed` = `true`

#### 3b. `3b. IG Wait` (`Wait`)
* **Wait Amount:** `30` secondi.

#### 3c. `3c. IG Stato Container` (`HTTP Request`)
* **Method:** `GET`
* **URL** *(Expression)*: `=https://graph.facebook.com/v27.0/{{ $('3a. IG Crea Container').item.json.id }}`
* **Auth:** `Query Auth` → `Meta Page Token`
* **Query Parameters:**
  * `fields` = `status_code,status`

#### 3d. `3d. IG Pronto` (`If`)
* **Condizione:** `={{ $json.status_code }}` `equals` `FINISHED`
* **true** → `3e. IG Pubblica Reel`
* **false** → `3d. IG Pronto1`

#### 3d1. `3d. IG Pronto1` (`If` — protezione anti-loop)
* **Condizioni (combinator `OR`):**
  * `={{ $json.status_code }}` `equals` `ERROR`
  * `={{ $json.status_code }}` `equals` `EXPIRED`
* **true** → `Stop and Error`
* **false** → torna a `3b. IG Wait`

#### 3e. `3e. IG Pubblica Reel` (`HTTP Request`)
* **Method:** `POST`
* **URL** *(Expression)*: `=https://graph.facebook.com/v27.0/{{ $('2. Dati Post').item.json.ig_user_id }}/media_publish`
* **Auth:** `Query Auth` → `Meta Page Token`
* **Query Parameters:**
  * `creation_id` *(Expression)* = `={{ $('3a. IG Crea Container').item.json.id }}`

#### Notifica Instagram (`Telegram`)
* **`Send a text message`**: invia la conferma di pubblicazione riuscita sul `chatId` configurato.

### Ramo Facebook (Pagina)

#### 4a. `4a. FB Pubblica Video` (`HTTP Request`)
* **Method:** `POST`
* **URL** *(Expression)*: `=https://graph-video.facebook.com/v27.0/{{ $('2. Dati Post').item.json.page_id }}/videos`
* **Auth:** `Query Auth` → `Meta Page Token`
* **Query Parameters:**
  * `file_url` *(Expression)* = `={{ $('2. Dati Post').item.json.video_url }}`
  * `description` *(Expression)* = `={{ $('2. Dati Post').item.json.caption }}`

#### Notifica Facebook (`Telegram`)
* **`Send a video`**: invia il video pubblicato al `chatId` configurato.

---

## 6. Regole Pratiche e Risoluzione Dubbi

* **`{{ $json.campo }}` vs `{{ $('Nome Nodo').item.json.campo }}`**:
  * `$json` legge solo dal nodo **immediatamente precedente** (va bene in `3a` e `4a` che seguono direttamente `2. Dati Post`).
  * Dopo nodi intermedi (`Wait`, `If`), usa sempre il riferimento esplicito `$('Nome Nodo')`, altrimenti si ottiene `undefined`.
* **Test sicuro senza pubblicare**:
  * È possibile disattivare `3e. IG Pubblica Reel` e `4a. FB Pubblica Video` per testare fino a `3d. IG Pronto`.
  * I container non pubblicati scadono automaticamente dopo circa 24 ore senza compromettere le esecuzioni successive.
* **n8n in locale**:
  * Non richiede porte aperte o tunnel verso l'esterno, poiché tutte le chiamate verso `graph.facebook.com` sono in uscita.

---

## 7. Checklist di Rifinitura Finale

1. **Messaggio dinamico su `Stop and Error`:** imposta `errorMessage` come Expression `={{ $json.status_code }} - {{ $json.status }}` per vedere subito la causa di eventuali errori Meta.
2. **Versione Graph API (`/v27.0/`):** in caso di errore di versione non supportata, verifica e allinea la versione attiva dell'app Meta sui 4 nodi `HTTP Request`.
3. **Credenziali Telegram uniformi:** `Send a text message` usa `Telegram account`, mentre `Send a video` usa `Telegram account 3` — uniformale se desideri ricevere entrambi gli avvisi dallo stesso bot.
4. **Leggibilità e ID post per Insights:** rinomina `3d. IG Pronto1` in `3d2. IG Errore` e includi `{{ $json.id }}` nel testo Telegram finale per tracciare gli ID dei post pubblicati.

---

## 8. Idee Caption per il Video

* **Diretta e ironica (consigliata per i Reels):**
  > Dal 24 al 30 dicembre: zero rimorsi. Il 31 dicembre: *"A Capodanno dieta!"* Qualcun altro sente già il naso allungarsi o sono solo io? `#Capodanno` `#Dieta` `#FesteNatalizie` `#BuoniPropositi` `#Natale2026`
* **Ultra-corta:**
  > Il buono proposito più falso di sempre. Buona fine e miglior principio… a tavola! `#Capodanno` `#ATavola` `#Pinocchio` `#ReelItalia` `#DietaAGennaio`
* **Con domanda per commenti / Insights (in uso nel workflow):**
  > Onestamente: da 1 a 10 quanto durerà il vostro *"a Capodanno dieta"*? Io intanto mi porto avanti con i danni fatti tra Natale e Santo Stefano.