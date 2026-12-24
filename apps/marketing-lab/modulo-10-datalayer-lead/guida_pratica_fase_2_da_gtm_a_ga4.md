# Guida Pratica — Fase 2: Configurare Google Tag Manager e Google Analytics 4

Questa guida documenta passo dopo passo il lavoro svolto **fuori dal sito locale** (`chrisis76.github.io`) per collegare il **Marketing Lab** agli strumenti reali di misurazione. È scritta in modo semplice per essere pubblicata direttamente sul sito come riferimento legato all'indice dei contenuti e alla roadmap del corso.

## Riferimento alla Roadmap (Fase 2)

Nell'ordine operativo della roadmap di digital marketing, la Fase 2 trasforma le pagine statiche del Marketing Lab in un laboratorio tracciabile:

1. **Collegare un tag GA4 di base e un evento in Anteprima e DebugView** *(completato e verificato ✅)*
2. **Tracciare l'invio lead (Modulo 10 — copia dedicata del Modulo 06)** tramite evento personalizzato `dataLayer.push(...)` *(prossimo passo)*
3. **Approfondire il Consenso GDPR / CMP (Consent Mode v2)** *(prima di andare online)*
4. **Pubblicare il contenitore (`Invia → Pubblica`)** *(solo dopo aver testato tutto in Anteprima)*

> **Perché non si pubblica subito?** Finché non premiamo il pulsante blu **Invia / Pubblica**, tutto ciò che facciamo resta in una "sandbox" sicura (l'area di lavoro di GTM), visibile solo a noi tramite la modalità **Anteprima** di Tag Assistant.

---

## 1. Il Modello Mentale di Google Tag Manager (GTM)

Prima di toccare qualsiasi menu, è fondamentale capire cos'è davvero Google Tag Manager (`GTM-PJKKCC4V`). Immaginalo come un **centralino** installato sul sito: invece di chiedere a uno sviluppatore di modificare il codice delle pagine ogni volta che vogliamo misurare qualcosa, gestiamo tutto da un pannello unico basato su tre concetti:

* **Tag (*cosa* vogliamo fare):** è l'azione concreta. Può essere uno script di prova (come un messaggio nella Console del browser) oppure un invio di dati verso uno strumento esterno come Google Analytics 4.
* **Attivatore / Trigger (*quando* farlo):** è la regola che ascolta ciò che succede sulla pagina. Per esempio: *"quando la pagina si carica"* oppure *"quando l'utente clicca su una card di un modulo"*. Senza un attivatore, un tag non parte mai.
* **Variabili (*i dettagli*):** sono le informazioni dinamiche che GTM legge in quel preciso istante e passa al tag. Nei clic, le due più utili sono:
  * **`Click Text`:** il testo visibile dell'elemento cliccato (es. il titolo del modulo).
  * **`Click URL`:** l'indirizzo di destinazione del link cliccato.

---

## 2. Il Primo Esperimento: Tag HTML Personalizzato (`console.log`)

Per verificare che il contenitore **`GTM-PJKKCC4V`** fosse davvero in ascolto sul sito prima di collegare Google Analytics, abbiamo creato un tag di test chiamato **`Test - Console Log Click`** usando un semplice codice JavaScript (`console.log`).

### Osservazioni e punti critici sull'interfaccia web

* **Perché in Tag Assistant compare `Tipo di tag sconosciuto`?**
  Quando apri il dettaglio del tag in Tag Assistant, potresti vedere **`Tipo: Tipo di tag sconosciuto`**. Non è un errore: per motivi di sicurezza, Tag Assistant non mostra il codice HTML/JavaScript personalizzato nei dettagli, ma si limita a confermare **`Stato di attivazione: Riuscito`**.
* **Perché la scheda "Hit inviati" è vuota?**
  Uno script con `console.log` scrive solo un messaggio locale nel tuo browser: non manda alcun dato verso i server di Google. La scheda *Hit inviati* si riempirà soltanto con i veri tag di Google Analytics 4.
* **Come evitare che il messaggio sparisca al cambio pagina?**
  Se clicchi su una card che apre un'altra pagina, il browser svuota la Console (`F12` → scheda **Console**). Per leggere comunque il messaggio, devi attivare nelle impostazioni della Console l'opzione **`Keep log on navigation`** (chiamata anche *Preserve log* o *Mantieni registro*).

---

## 3. Filtrare l'Attivatore: isolare le "Card Moduli"

All'inizio il nostro tag partiva su *tutti i clic*. Il problema è che in un sito reale ci sono tanti elementi cliccabili che non ci interessano, come il pulsante **`Torna all'indice`**.

Per tracciare solo le card dei moduli dall'indice del Marketing Lab:

1. In **Tag Assistant**, abbiamo aperto una riga **Click** relativa al pulsante *Torna all'indice* e una relativa a una *card modulo*, confrontando la scheda **Variabili** (`Click URL` e `Click Classes`).
2. In **Google Tag Manager**, siamo andati in **Attivatori**, abbiamo rinominato l'attivatore in **`Card Moduli`** e cambiato la regola da **Tutti i clic** a **Alcuni clic**, inserendo un filtro preciso (es. `Click URL` contiene `modulo-` e `Click Text` non contiene `Torna all'indice`).

### Osservazioni su Tag Assistant

* **Tag attivati vs Tag non attivati:** Tag Assistant divide *sempre* la schermata in due blocchi. Vedere `Tag attivati: Nessuno` e il tag sotto **Tag non attivati** quando clicchi su *Torna all'indice* è esattamente la prova che il filtro sta bloccando i clic non voluti.
* **Perché compaiono sia `Click` sia `Link Click`?** Quando clicchi un link (`<a>`), GTM registra nella colonna di sinistra due eventi distinti: `Click` (il clic generico sull'elemento) e `Link Click` (il clic specifico sul collegamento). L'importante è che il tag si attivi una sola volta e mandi una sola richiesta `click_modulo`.
* **Chiusura dell'Anteprima = azzeramento sessione:** la modalità Anteprima è un ponte temporaneo tra la scheda di Tag Assistant e quella del sito. Appena chiudi la scheda di Tag Assistant o esci dall'anteprima, il registro si azzera e il badge *Tag Assistant Connected* sparisce dal sito.

---

## 4. Creare la Proprietà Personale di Google Analytics 4 (GA4)

Per passare da un test locale a statistiche vere, serve una proprietà **Google Analytics 4** gratuita e dedicata al sito.

### Osservazioni sulle interfacce web di GA4 e GTM

* **Perché non possiamo usare il Demo Account di Google?**
  L'account dimostrativo di Google (collegato al *Google Merchandise Store*) è in **sola lettura**: serve solo per guardare report d'esempio, non per ricevere i clic reali dal nostro contenitore GTM.
* **Menu `Tutti gli account` e separazione dei progetti:**
  In alto a sinistra, accanto al logo arancione di Analytics, `Tutti gli account` è un semplice selettore a tendina. Dentro l'account personale (`chrisis.more@gmail.com`) non è possibile selezionare solo il nome dell'account: bisogna entrare momentaneamente lasciando spuntata una proprietà esistente (senza toccarla) e poi andare su **Amministrazione → + Crea → Proprietà** per creare una proprietà nuova e indipendente chiamata **`Marketing Lab`** (Italia, Euro €), evitando di mescolare dati con altre app o progetti (`nautilex`, `andronavilex`).
* **Le schermate "Dettagli attività" e "Obiettivi aziendali" non sono un test:**
  Servono solo a Google per scegliere quali menu di report mostrarti per primi sulla sinistra (e tutto si può modificare in seguito).
* **Come trovare il vero codice `G-XXXXXXXXXX`:**
  Subito dopo aver creato lo stream **Web** (`chrisis76.github.io`), Google apre una finestra sovrapposta che propone di installare lo script `GTM-` sul sito. Dato che il contenitore **`GTM-PJKKCC4V`** è già installato, basta **chiudere quella finestra con la `X`**: dietro di essa, nei **Dettagli stream web**, compare l'**ID misurazione** nel formato **`G-XXXXXXXXXX`**.
* **Dove creare i tag? Sempre nello stesso contenitore GTM:**
  Non si crea un nuovo contenitore per ogni lezione. Si torna dentro **`chrisis76.github.io` (`GTM-PJKKCC4V`)** in **Google Tag Manager**, dove vivono già le modifiche precedenti (come l'attivatore `Card Moduli`). L'avviso *"Qualità Contenitore: Nessun dato recente"* in Panoramica è normale finché non si pubblica.

---

## 5. I Due Tag GA4: il "Ponte" e il "Messaggio Specifico"

Nel contenitore GTM abbiamo configurato due tag separati che lavorano in coppia:

### 1. `GA4 - Configurazione Base` (Tag Google)
* **Percorso in GTM:** `Tag → Nuovo → Google Analytics → Tag Google`.
* **ID tag:** `G-XXXXXXXXXX`.
* **Attivatore:** `Initialization - All Pages` (*Inizializzazione - Tutte le pagine*).
* **Funzione:** è il **ponte** tra il sito e GA4. Partendo all'inizializzazione di ogni pagina, apre la connessione, avvia la sessione e registra automaticamente `page_view`.

### 2. `GA4 - Event - Click Modulo` (Google Analytics: evento GA4)
* **Percorso in GTM:** `Tag → Nuovo → Google Analytics → Google Analytics: evento GA4`.
* **ID misurazione:** lo stesso `G-XXXXXXXXXX`.
* **Nome evento:** `click_modulo` (tutto minuscolo, con underscore).
* **Parametri evento:**
  * `testo_modulo` → `{{Click Text}}`
  * `url_modulo` → `{{Click URL}}`
* **Attivatore:** **`Card Moduli`** (il trigger filtrato).
* **Funzione:** è il **messaggio specifico** che viaggia sul ponte aperto dal primo tag, inviando il clic sulla card con i due dettagli `testo_modulo` e `url_modulo`.

---

## 6. Verifica Finale: Tag Assistant e DebugView di GA4

Una volta salvati entrambi i tag, abbiamo eseguito il test completo end-to-end:

1. **In Tag Assistant (Anteprima):**
   * Al caricamento pagina (`Initialization`) parte **`GA4 - Configurazione Base`** e in **Hit inviati** compare `page_view`.
   * Cliccando su **`Torna all'indice`** l'evento resta sotto **Tag non attivati / Hit non inviati**.
   * Cliccando su una **card modulo** il tag **`GA4 - Event - Click Modulo`** finisce sotto **Tag attivati** e in **Hit inviati** compare la richiesta `click_modulo` verso il nostro `G-`.
2. **In Google Analytics 4 (`DebugView`):**
   * **Osservazione sull'interfaccia:** il selettore **Dispositivo di debug** non si trova nella *Home* né nei *Report in tempo reale*. Il percorso esatto è: **Amministrazione** (ingranaggio in basso a sinistra) → **Visualizzazione dati** → **DebugView**.
   * Tenendo aperta la sessione di **Anteprima** di Tag Assistant e cliccando una card modulo sul sito, dopo pochi secondi sulla timeline verticale di **DebugView** è comparso l'evento **`click_modulo`** con i suoi parametri valorizzati.

---

## 7. Bisogna rifare tutto a mano su ogni sito?

No: una volta capito il meccanismo (**Tag = cosa**, **Attivatore = quando**, **Variabili = dettagli**), nella pratica lavorativa non si riparte mai da zero:

* **Misurazione avanzata automatica di GA4:** traccia da sola molti eventi comuni (clic esterni, download, scorrimento, ricerche interne, video YouTube).
* **Blueprint in formato JSON:** l'intero contenitore GTM si può esportare in un file `.json` e importare su un nuovo sito cambiando solo il codice `G-` e qualche filtro.
* **Template pronti, plugin e automazioni AI/API:** CMS e piattaforme offrono modelli preconfigurati, e l'AI può generare file `.json` o regole a partire da un piano di tracciamento (*tracking plan*).

---

## 8. Struttura del Prossimo Passo: Modulo 10 (`dataLayer.push`)

Per non sovrapporre contenuti ed esercizi precedenti, non modifichiamo il Modulo 06 ma lo duplichiamo in una nuova cartella dedicata:

```text
modulo-10-datalayer-lead/
├── index.html                  # Copia del Modulo 06 aggiornata con dataLayer.push('generate_lead')
├── data.md                     # Dati e configurazione del modulo
├── metriche-datalayer-lead.md  # File didattico con procedimenti, specifiche e metriche del form
└── diario_apprendimento_gtm_ga4.md  # Questa guida di teoria di riferimento
```

### Checklist aggiornata
* [x] **Tag GA4 di base e `click_modulo`:** configurati in GTM e verificati sia in Tag Assistant (*Hit inviati*) sia in GA4 (*DebugView*).
* [ ] **Modulo 10 (`dataLayer`):** inserire `dataLayer.push({ event: 'generate_lead', ... })` nel form e creare attivatore/tag dedicati in GTM.
* [ ] **GDPR e Consent Mode v2:** capire come la scheda **Consenso** di Tag Assistant blocca o attiva i tag in base alla scelta dell'utente sul banner cookie.
* [ ] **Pubblicazione finale:** cliccare **Invia → Pubblica** su GTM per attivare i tracciamenti sul sito pubblico.