# Micro-App Client-Side (`apps/`)

Questa cartella ospita le micro-app web dimostrative, ognuna nella propria sottocartella autonoma e funzionante **al 100% lato browser** (nessun invio dati a server esterni):

* [`apps/exif-inspector/`](exif-inspector/index.html) — Ispettore metadati file, parser leggero EXIF JPEG (dispositivo, data scatto, coordinate GPS con alert OPSEC) e calcolo impronta crittografica **SHA-256** tramite Web Crypto API.
* [`apps/report-builder/`](report-builder/index.html) — Generatore di report standardizzati multi-formato (*Relazione Operativa/Cronologica*, *Verifica Documentale/OSINT*, *Verbale Tecnico/IT*) con **allegati multi-foto per singola osservazione**, acquisizione da **webcam PC / smartphone**, calcolo automatico **SHA-256**, stampa PDF impaginata ed export **pacchetto `.ZIP`** nativo in Vanilla JS (`zip-builder.js`).

* [`apps/lens/`](lens/index.html) — **Dossier Lens**: esplorazione interattiva del profilo tramite grafico ad anello SVG puro (zero librerie) con ricomposizione a 360° e switch a 2 prospettive (*Per Aree* / *Per Settore*).

Prima di aggiungere una nuova micro-app, compilare il modello [`docs/templates/template-micro-app.md`](../docs/templates/template-micro-app.md).
