# Approfondimento — Metriche di Reportistica Costi e Ricavi

Note teoriche di supporto al **Modulo 09** per consolidare i **ricavi di monetizzazione** (Modulo 07) e i **costi delle campagne pubblicitarie** (Modulo 08), leggendo correttamente margini, ritorno sulla spesa e trattamento dell'IVA.

---

## 1. Costi, Ricavi, Margine operativo e ROI

### Scenario di esempio
Supponiamo un mese di attività con dati consolidati **al netto di IVA**:
- **Ricavi totali (AdSense + altri canali):** `1.200,00 €`
- **Costi pubblicitari (campagne Ads):** `800,00 €`
- **Altri costi diretti (strumenti/hosting dedicati):** `100,00 €`
- **Costi totali:** `900,00 €`

| Metrica | Cosa misura | Formula | Nel nostro esempio |
| :--- | :--- | :--- | :--- |
| **Ricavi totali** | Somma degli incassi generati nel periodo. | Somma entrate | **`1.200,00 €`** |
| **Costi totali** | Somma delle spese pubblicitarie e operative del periodo. | Somma uscite | **`900,00 €`** |
| **Margine operativo (Profitto netto)** | Quanto resta effettivamente dopo aver coperto i costi. | `Ricavi totali − Costi totali` | `1.200,00 € − 900,00 €` = **`300,00 €`** |
| **Margine %** | Quota percentuale dei ricavi che si trasforma in profitto. | `(Margine operativo ÷ Ricavi totali) × 100` | `(300,00 € ÷ 1.200,00 €) × 100` = **`25%`** |
| **ROI** *(Return on Investment)* | Ritorno percentuale rispetto all'investimento complessivo. | `(Margine operativo ÷ Costi totali) × 100` | `(300,00 € ÷ 900,00 €) × 100` = **`33,3%`** |

### Come leggerle insieme
- Un **ricavo alto** non garantisce sostenibilità se i costi crescono più velocemente delle entrate.
- Il **margine operativo** esprime il valore assoluto in euro; il **ROI** e il **margine %** permettono invece di confrontare periodi o canali con budget diversi.

---

## 2. ROAS, CPA e Break-even

Quando si valutano specificamente le campagne pubblicitarie (lato Ads) rispetto ai ricavi o ai lead generati, si affiancano indicatori più mirati:

### Scenario di esempio
Una campagna a pagamento nel mese ha generato:
- **Spesa pubblicitaria (Ad Spend):** `800,00 €`
- **Ricavi attribuiti alla campagna:** `1.200,00 €`
- **Conversioni / Lead qualificati:** `40`

| Metrica | Cosa misura | Formula | Nel nostro esempio |
| :--- | :--- | :--- | :--- |
| **ROAS** *(Return on Ad Spend)* | Quanti euro di ricavo genera ogni euro speso in pubblicità. | `Ricavi attribuiti ÷ Spesa pubblicitaria` | `1.200,00 € ÷ 800,00 €` = **`1,50`** *(o 150%)* |
| **CPA** *(Cost Per Acquisition / Lead)* | Costo medio sostenuto per ottenere una conversione o un lead. | `Spesa pubblicitaria ÷ Conversioni` | `800,00 € ÷ 40` = **`20,00 €` a lead** |
| **Valore medio per conversione** | Ricavo medio generato da ciascuna conversione. | `Ricavi attribuiti ÷ Conversioni` | `1.200,00 € ÷ 40` = **`30,00 €` a lead** |
| **Punto di pareggio (Break-even)** | Soglia oltre la quale la campagna smette di essere in perdita. | `Ricavi = Costi totali` | **`ROAS ≥ 1,00`** *(solo su spesa Ads; più alto se includi altri costi)* |

### Quando conviene guardare l'una o l'altra
- **ROAS:** utile quando la campagna genera ricavi diretti misurabili (e-commerce o monetizzazione diretta). Ricorda che un ROAS di `1,00` copre solo la spesa media della campagna, ma non eventuali costi fissi o operativi aggiuntivi.
- **CPA:** fondamentale nelle campagne di **lead generation** (come il form del Modulo 10), dove il ricavo effettivo si concretizza in un secondo momento tramite CRM e trattativa commerciale.
- **ROI:** da preferire quando devi rispondere alla domanda *«quanto ci ha guadagnato davvero il progetto nel complesso?»*.

---

## 3. Coerenza dei dati: Lordo vs Netto (IVA) e allineamento periodi

Negli export da piattaforme pubblicitarie e tool di analytics è frequente sommare dati non omogenei. Per evitare report falsati:

- **Omogeneità IVA:** in un report costi/ricavi i confronti vanno generalmente fatti su base **imponibile (IVA esclusa)** oppure entrambi lordi, senza mescolare una spesa IVA inclusa con un ricavo netto. Il trattamento fiscale specifico (es. regime forfettario vs ordinario, reverse charge UE su servizi Ads) dipende dalla posizione fiscale effettiva e va verificato con un commercialista.
- **Allineamento temporale:** confrontare sempre esattamente lo stesso intervallo di date (es. `01–31 dicembre 2026`) sia per i costi sia per i ricavi.
- **Valuta unica:** se una piattaforma esporta in USD e un'altra in EUR, convertire tutto nella stessa valuta annotando il tasso di cambio applicato.
- **Riconciliazione fonti:** mantenere tracciato nel JSON/report (es. `n8n_report_mod09_2026-12.json`) il nome della fonte, la data di estrazione e se il dato è stimato o consolidato.

---

## 4. Collegamento con gli altri moduli
- **Lato Ricavi (AdSense):** [metriche-monetizzazione-adsense.md](../modulo-07-monetizzazione-adsense/metriche-monetizzazione-adsense.md)
- **Lato Costi e IVA:** [metriche-costi-iva.md](../modulo-08-costi-campagne/metriche-costi-iva.md)