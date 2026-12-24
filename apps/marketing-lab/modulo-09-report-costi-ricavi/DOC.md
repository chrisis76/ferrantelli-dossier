# Modulo 07 — Monetizzazione & AdSense

## Obiettivo
Simulare l'analisi delle prestazioni di monetizzazione pubblicitaria di un sito web (Google AdSense e formati display), calcolando e interpretando le metriche chiave (**Impression**, **Clic**, **CTR**, **CPC**, **RPM**) su snapshot anonimizzati per supportare il caso studio finale.

## File coinvolti
- `modulo-07-monetizzazione-adsense/index.html`: dashboard interattiva con calcolatore RPM/CTR/ricavi, confronto tra posizionamenti/formati, importazione o simulazione di snapshot anonimizzati e note operative sul caso studio finale.
- - `modulo-07-monetizzazione-adsense/metriche-adsense.md`: appunti di studio con definizioni, formule ed esempi numerici su Impression, Clic, CTR, CPC, CPM, eCPM e RPM pagina.

## Come funziona il flusso reale (in produzione)
1. **Erogazione annunci:** la pagina carica gli script pubblicitari (es. Google AdSense) rispettando il consenso cookie/GDPR (CMP) e il file `ads.txt`.
2. **Raccolta metriche:** la piattaforma registra visualizzazioni di pagina, **impression** (annunci mostrati), clic validi e ricavi stimati per canale/pagina.
3. **Esportazione e analisi:** periodicamente si esportano report anonimizzati (CSV/JSON) per confrontare **RPM pagina**, **CTR** e rendimento per dispositivo o sorgente di traffico.
4. **Ottimizzazione:** si testano posizionamenti e formati bilanciando ricavi, leggibilità e prestazioni (*Core Web Vitals*).

## Cosa è simulato in questa demo
- Nessuno script pubblicitario reale né dati finanziari reali vengono caricati nella pagina.
- Tutti i calcoli (CTR, CPC, RPM pagina, RPM impression e proiezione ricavi) vengono eseguiti in locale nel browser su dati inseriti dall'utente o snapshot di esempio anonimizzati.

## Verifica pratica
1. Apri `modulo-07-monetizzazione-adsense/index.html` con Live Server.
2. Modifica visualizzazioni, impression, clic e CPC nel calcolatore per osservare l'impatto su **CTR** e **RPM**.
3. Carica uno snapshot di esempio anonimizzato e confronta quale pagina o formato rende di più.
4. 