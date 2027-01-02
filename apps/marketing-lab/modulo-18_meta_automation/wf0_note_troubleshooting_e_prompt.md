# WF #0 — Note, Troubleshooting, Decisioni & Prompt Antigravity

## 1. Problemi riscontrati e soluzioni

### 1.1 Espressione `notes` spezzata / apici non validi
- **Problema:** usando la concatenazione con apici e `+` (`'Titolo: ' + ...`), l'espressione risultava troncata oppure spezzata dal carattere `|` (*pipe*) in tabella markdown.
- **Soluzione:** evitare apici e `+` scrivendo testo fisso e due blocchi `{{ ... }}` separati:
  `Titolo: {{ JSON.parse($('Message a model').item.json.content.parts[0].text).titolo }} | Input: {{ $('Telegram Trigger').item.json.message.text }}`
- **Controllo:** il campo deve essere in modalità **Expression** e mostrare l'anteprima verde completa.

### 1.2 Testo debordante su Google Sheets
- **Dubbio:** `caption_opt_1` invadeva visivamente la cella vuota `caption_opt_2`.
- **Spiegazione:** comportamento visivo predefinito (*Overflow*). Il dato è comunque salvato solo in `caption_opt_1`.
- **Soluzione:** in Google Sheets andare su **Formato → Disposizione testo** (*Format → Wrapping*) e scegliere **Taglia (Clip)** (righe compatte) oppure **A capo (Wrap)** (testo tutto visibile in verticale).

### 1.3 Gemini restituiva hashtag con anno vecchio (`#Capodanno2024`)
- **Soluzione:** iniettare la data dinamica di n8n nel prompt (`{{ $now.setZone('Europe/Rome').toISODate() }}` e `{{ $now.setZone('Europe/Rome').year }}`).

### 1.4 Errore `Bad request - please check your parameters` su `Answer Query a callback`
- **Cause principali:**
  1. ID del clic (`callback_query.id`) scaduto (vale solo pochi secondi) durante i test manuali con `Execute`.
  2. Spazi extra nel campo `Query ID` o campi opzionali compilati per errore.
- **Nota sul test:** in modalità manuale `Execute`, n8n si ferma dopo un solo evento. Per testare il ciclo completo *Messaggio → Pulsante* occorre usare il pulsante **`Publish`** (che sostituisce il vecchio interruttore *Inactive / Active* nelle versioni recenti di n8n) e poi verificare i passaggi nella scheda **`Executions`** (dove è disponibile anche **`Debug in editor`**).

### 1.5 Orario sfasato di 6 ore (18:52 invece di 00:52)
- **Causa:** fuso orario predefinito del container Docker su `-05:00` (New York) invece di `+01:00` (Roma, ora solare invernale; `+02:00` in estate).
- **Soluzione immediata:** impostare `Europe/Rome` in *Settings → Timezone* in **ogni** workflow.
- **Soluzione globale futura (Docker):** aggiungere le variabili `GENERIC_TIMEZONE=Europe/Rome` e `TZ=Europe/Rome` al container `n8n_locale`.

---

## 2. Consigli operativi e scorciatoie
- **Inserire emoji su Windows senza copia-incolla:** premere `Tasto Windows + .` (oppure `;`) e cercare `x`, `croce`, `spunta` o `check`.
- **Unpin dei dati di test:** ricordare di rimuovere la puntina (*Unpin*) su `Telegram Trigger` prima di testare un `callback_query` reale.
- **Perché non aggiungere subito foto/video al WF #0:** mantenere il WF #0 stabile su testo fino al completamento di tutta la catena evita di dover modificare più punti in parallelo. La tabella `1_Calendario` è già predisposta (`media_urls`, `format`, `duration_sec`).
- **Perché passare a 3 varianti + modifica manuale:** evita di rifiutare e rigenerare continuamente bozze singole; se nessuna variante è perfetta, si sceglie la più vicina e si ritocca a mano `caption_final` su Google Sheets prima della pubblicazione.

---

## 3. Prompt utilizzato per Antigravity (aggiornamento 3 varianti)

~~~text
Devo aggiornare un workflow n8n esistente già funzionante e pubblicato:
- Nome workflow: Modulo18_Meta_Intake_AI_Telegram (ID: KtLggnWIUyH8ZjQ0)
- Timezone: Europe/Rome (NON modificarla)
- Foglio Google Sheets: documento "MarketingLab_Meta_DB", scheda "1_Calendario"

Struttura attuale (da mantenere intatta dove non richiesto):
1. Telegram Trigger (ascolta `message` e `callback_query`)
2. If (filtro sicurezza sul `chat.id` numerico)
3. Switch (smista nei rami `Messaggio` e `Pulsante`)
4. Ramo `Messaggio`:
   - `Message a model` (Google Gemini Flash)
   - `Google Sheets` (Append row in sheet su `1_Calendario`)
   - `Telegram` (Send a text message con Inline Keyboard)
5. Ramo `Pulsante`:
   - `Google Sheets` (Update row in sheet su `1_Calendario`, matching su `post_id`)
   - `Telegram` (`Answer Query a callback`)
   - `Telegram` (Send a text message di conferma)

OBIETTIVO DELL'AGGIORNAMENTO:
Passare da 1 sola bozza di caption a 3 varianti tra cui scegliere via pulsanti Telegram, copiando automaticamente la variante scelta nella colonna `caption_final` quando approvo.

MODIFICHE DA APPLICARE:

1. Nodo `Message a model` (ramo Messaggio):
Aggiorna il prompt (mantenendo la data dinamica `$now.setZone('Europe/Rome').toISODate()` e `$now.setZone('Europe/Rome').year`) affinché Gemini risponda SOLO con JSON valido (senza markdown né testo extra) contenente queste chiavi esatte:
- "titolo": titolo breve interno per identificare il post
- "caption_opt_1": variante 1 (breve e diretta)
- "caption_opt_2": variante 2 (coinvolgente, con domanda finale per stimolare commenti)
- "caption_opt_3": variante 3 (leggera / ironica)
- "hashtag": stringa di 5-8 hashtag pertinenti separati da spazio

2. Nodo `Google Sheets` - Append row (ramo Messaggio):
Mantieni invariati `post_id` (`POST_{{ $('Telegram Trigger').item.json.message.message_id }}`), `created_at` (`{{ $now.setZone('Europe/Rome').toISO() }}`), `status` (`DRAFT`), `tags` e `notes`.
Popola tutte e tre le colonne delle opzioni facendo `JSON.parse($('Message a model').item.json.content.parts[0].text)`:
- `caption_opt_1` -> `.caption_opt_1`
- `caption_opt_2` -> `.caption_opt_2`
- `caption_opt_3` -> `.caption_opt_3`
Lascia `caption_final` vuota.

3. Nodo `Telegram` - Send a text message (ramo Messaggio):
Mostra nel testo del messaggio il `post_id`, il `titolo`, tutte e 3 le varianti numerate (`1️⃣`, `2️⃣`, `3️⃣`) e gli `hashtag`.
Aggiorna la `Inline Keyboard` con 4 pulsanti (su 2 righe: riga 1 con 1, 2, 3; riga 2 con Scarta):
- Pulsante `1️⃣ Scegli 1` -> Callback Data: `APPROVE_1|POST_{{ $('Telegram Trigger').item.json.message.message_id }}`
- Pulsante `2️⃣ Scegli 2` -> Callback Data: `APPROVE_2|POST_{{ $('Telegram Trigger').item.json.message.message_id }}`
- Pulsante `3️⃣ Scegli 3` -> Callback Data: `APPROVE_3|POST_{{ $('Telegram Trigger').item.json.message.message_id }}`
- Pulsante `❌ Scarta` -> Callback Data: `REJECT|POST_{{ $('Telegram Trigger').item.json.message.message_id }}`

4. Ramo `Pulsante` - Aggiornamento `Google Sheets` (Update row in sheet):
Quando arriva un `callback_query` con formato `AZIONE|POST_XX`:
- Aggiungi prima del nodo Update (o usa direttamente la modalità Lookup/Get row se serve) la lettura della riga corrispondente in `1_Calendario` tramite `post_id`, così puoi recuperare il testo di `caption_opt_1`, `caption_opt_2` o `caption_opt_3` già salvato nel foglio.
- Aggiorna la riga corrispondente (`post_id` = `data.split('|')[1]`):
  - Se l'azione è `APPROVE_1`, `APPROVE_2` o `APPROVE_3`: imposta `status` = `APPROVED` e copia la rispettiva colonna (`caption_opt_1`, `caption_opt_2` o `caption_opt_3`) dentro `caption_final`.
  - Se l'azione è `REJECT`: imposta `status` = `REJECTED` e lascia `caption_final` vuota.

5. Nodi finali ramo `Pulsante`:
- Mantieni `Answer Query a callback` subito dopo con `Query ID` = `{{ $('Telegram Trigger').item.json.callback_query.id }}`.
- Aggiorna l'ultimo messaggio `Send a text message` su Telegram affinché indichi il `post_id`, il nuovo `status` e (in caso di approvazione) quale opzione (1, 2 o 3) è stata salvata in `caption_final`.

Restituiscimi il riepilogo chiaro delle modifiche applicate (o il JSON aggiornato del workflow pronto da importare/sostituire) senza modificare le credenziali esistenti né i nodi `Telegram Trigger`, `If` e `Switch`.
~~~