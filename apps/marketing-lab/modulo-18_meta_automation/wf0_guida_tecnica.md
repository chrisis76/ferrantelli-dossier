# WF #0 — `Modulo18_Meta_Intake_AI_Telegram` (Guida Tecnica)

## 1. Panoramica & Infrastruttura
- **ID Workflow:** `KtLggnWIUyH8ZjQ0`
- **Ambiente:** Docker (`n8n_locale`), volume SQLite, dominio ngrok statico (`swimmable-finless-unarmored.ngrok-free.dev`)
- **Timezone workflow:** `Europe/Rome` (*Settings → Timezone*). Gestisce automaticamente ora solare (`+01:00`) e legale (`+02:00`).
- **Database Google Sheets:** documento `MarketingLab_Meta_DB`, scheda `1_Calendario`.
- **Stato attuale:** stabile e pubblicato su **solo testo** con generazione AI di 3 varianti e scelta tramite pulsanti inline su Telegram.

### Struttura colonne `1_Calendario` utilizzate
- `post_id` (es. `POST_22`)
- `created_at`
- `status` (`DRAFT`, `APPROVED`, `REJECTED`, `PUBLISHED`)
- `caption_opt_1`, `caption_opt_2`, `caption_opt_3`
- `caption_final`
- `tags`
- `notes`
- *(Predisposte per espansioni future: `media_urls`, `format`, `duration_sec`)*

---

## 2. Flusso dei nodi

1. **Telegram Trigger** — ascolta `message` e `callback_query`.
2. **If** — filtro di sicurezza sul `chat.id` numerico autorizzato.
3. **Switch** — smista il traffico in due rami:
   - **`Messaggio`**: nuovi testi ricevuti dal bot.
   - **`Pulsante`**: clic sui pulsanti inline (`callback_query`).

---

## 3. Configurazione Ramo `Messaggio`

### 3.1 Nodo `Message a model` (Google Gemini Flash)
Campo **Prompt** in modalità **Expression** (versione base con anno dinamico):

~~~text
Sei un social media manager esperto per Instagram e Facebook.
Data di oggi: {{ $now.setZone('Europe/Rome').toISODate() }} (anno corrente: {{ $now.setZone('Europe/Rome').year }}).
Usa sempre questa data come riferimento temporale per eventuali auguri, ricorrenze o hashtag con l'anno.

Analizza questo input arrivato da Telegram e crea una bozza di post pronta da pubblicare.
Rispondi SOLO in formato JSON valido, senza testo extra e senza blocchi markdown, con queste chiavi esatte:
- "titolo": titolo breve interno per identificare il post
- "caption": testo del post coinvolgente in italiano
- "hashtag": stringa di 5-8 hashtag pertinenti separati da spazio

Input ricevuto: {{ $('Telegram Trigger').item.json.message?.text || $('Telegram Trigger').item.json.message?.caption || '' }}
~~~

*(Per Capodanno a fine dicembre, si può aggiungere l'indicazione di usare `{{ $now.year + 1 }}`.)*

### 3.2 Nodo `Google Sheets` (`Append row in sheet`)
- **Documento:** `MarketingLab_Meta_DB` → **Scheda:** `1_Calendario`
- **Espressioni principali (modalità Expression):**
  - `post_id`: `POST_{{ $('Telegram Trigger').item.json.message.message_id }}`
  - `created_at`: `{{ $now.setZone('Europe/Rome').toISO() }}` *(alternativa leggibile: `{{ $now.setZone('Europe/Rome').toFormat('dd/MM/yyyy HH:mm:ss') }}`)*
  - `status`: `DRAFT`
  - `notes`:

~~~text
Titolo: {{ JSON.parse($('Message a model').item.json.content.parts[0].text).titolo }} | Input: {{ $('Telegram Trigger').item.json.message.text }}
~~~

  - `caption_opt_1` / `caption_opt_2` / `caption_opt_3`: mappate dal JSON di Gemini (`JSON.parse($('Message a model').item.json.content.parts[0].text).caption_opt_X`).

### 3.3 Nodo `Telegram` (`Send a text message`)
- **Chat ID:** `{{ $('Telegram Trigger').item.json.message.chat.id }}`
- **Reply Markup:** `Inline Keyboard`
- **Pulsanti (versione iniziale 2 bottoni):**
  - `✅ Approva` → `APPROVE|POST_{{ $('Telegram Trigger').item.json.message.message_id }}`
  - `❌ Scarta` → `REJECT|POST_{{ $('Telegram Trigger').item.json.message.message_id }}`
- **Pulsanti (versione aggiornata 3 varianti + Scarta):**
  - Riga 1: `1️⃣ Scegli 1` (`APPROVE_1|POST_...`), `2️⃣ Scegli 2` (`APPROVE_2|POST_...`), `3️⃣ Scegli 3` (`APPROVE_3|POST_...`)
  - Riga 2: `❌ Scarta` (`REJECT|POST_...`)

---

## 4. Configurazione Ramo `Pulsante`

### 4.1 Nodo `Google Sheets` (`Update row in sheet`)
- **Operation:** `Update Row`
- **Mapping Column Mode:** `Map Each Column Manually`
- **Column to match on:** `post_id`
- **Espressioni (versione iniziale):**
  - `post_id`: `{{ $('Telegram Trigger').item.json.callback_query.data.split('|')[1] }}`
  - `status`: `{{ $('Telegram Trigger').item.json.callback_query.data.startsWith('APPROVE') ? 'APPROVED' : 'REJECTED' }}`
- *(Nella versione a 3 varianti, prima dell'update viene letta la riga tramite `post_id` per copiare la rispettiva `caption_opt_1/2/3` dentro `caption_final`.)*

### 4.2 Nodo `Telegram` (`Answer Query a callback`)
- **Query ID:** `{{ $('Telegram Trigger').item.json.callback_query.id }}`
- **Text (opzionale):** `Fatto!`
- *Note:* lasciare vuoti campi opzionali extra (`URL`, `Cache Time`).

### 4.3 Nodo `Telegram` (`Send a text message` — conferma)
- **Chat ID:** `{{ $('Telegram Trigger').item.json.callback_query.message.chat.id }}`
- **Text:**

~~~text
Aggiornamento completato: {{ $('Telegram Trigger').item.json.callback_query.data.split('|')[1] }} è ora {{ $('Telegram Trigger').item.json.callback_query.data.startsWith('APPROVE') ? 'APPROVED' : 'REJECTED' }}.
~~~


---

## Aggiornamento Finale Implementato (`KtLggnWIUyH8ZjQ0` — 39 nodi, `active=True`)
- **Intake Multi-Formato:** legge `0_Config` e classifica automaticamente `PHOTO`, `VIDEO <= 20 MB`, `VIDEO_TOO_LARGE` (avviso limite 20 MB), `URL` (con conversione GitHub `/blob/` → `raw` e distinzione `IMAGE` / `REEL` / `LINK` in `external_link`) e `TEXT`.
- **Upload automatico su GitHub Media:** i file `PHOTO` e `VIDEO <= 20 MB` scaricati da Telegram vengono caricati su `chrisis76/marketinglab-media` (credenziale `GitHub account (chrisis76)`) generando l'URL `raw.githubusercontent.com`.
- **3 Varianti Gemini + Modifica manuale in chat (`✏️ Modifica testo/tag`):** al clic imposta `status = EDITING`; il messaggio successivo aggiorna `caption_final` (e `tags` se l'ultima riga inizia con `#`) senza creare un nuovo post.
- **Smart Schedule consigliato da `3_Audience_Audit`:** dopo `1️⃣/2️⃣/3️⃣` o dopo modifica manuale, propone **`⚡ Pubblica subito`**, **`🤖 Momenti migliori (per social)`** (con split automatico su `POST_XX` per FB e `POST_XX_IG` per IG), **`⭐ Consigliato`** e **`🕒 Alternativa`**, salvando `publish_at` e `status = SCHEDULED`.
