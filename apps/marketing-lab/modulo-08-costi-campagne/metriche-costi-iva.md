# Approfondimento — Costi, Scorporo IVA e Metriche Base

Note teoriche di supporto al **Modulo 08** per distinguere le voci economiche, calcolare correttamente lo scorporo IVA e leggere il **CPL** senza errori.

---

## 1. Imponibile, IVA e Totale lordo

Quando paghi una fattura o un servizio, l'importo si scompone in tre elementi:
- **Imponibile:** è il **prezzo netto** reale del servizio (base su cui si applica l'imposta).
- **IVA (*Imposta sul Valore Aggiunto*):** è l'imposta aggiunta sopra l'imponibile (in Italia ordinariamente **22%**).
- **Totale lordo:** è `Imponibile + IVA`, cioè l'importo effettivamente addebitato come uscita di cassa.

### Formule a confronto
| Operazione | Quando si usa | Formula | Esempio (IVA 22%) |
| :--- | :--- | :--- | :--- |
| **Calcolo da Imponibile** | Conosci il prezzo netto ("100 € + IVA"). | `IVA = Imp. × (Aliquota ÷ 100)`<br>`Totale = Imp. + IVA` | `100,00 € + 22,00 € = 122,00 €` |
| **Scorporo da Totale lordo** | Conosci solo quanto hai pagato ("122 € IVA inclusa"). | `Imp. = Totale ÷ (1 + Aliquota ÷ 100)`<br>`IVA = Totale - Imp.` | `122,00 € ÷ 1,22 = 100,00 €`<br>`IVA = 22,00 €` |

### Nota pratica su fatture reali
In un contesto fiscale reale, le fatture **Meta Ads / Google Ads** emesse da sedi estere UE sono spesso in *reverse charge* (con **IVA 0%** esposta in fattura e integrazione contabile a parte), mentre i fornitori italiani espongono generalmente **IVA 22%**. Nel laboratorio tutte le aliquote restano liberamente modificabili e impostate di default al **22%** per verificare subito lo scorporo.

---

## 2. Spesa Ads vs Costi operativi (Tool / SaaS / Hosting)

Nel Modulo 08 le voci sono separate in due blocchi perché svolgono ruoli diversi:
- **Spesa Ads (`Meta Ads`, `Google Ads`):** costi variabili legati direttamente alle campagne di acquisizione traffico e lead.
- **Costi operativi (`Tool / SaaS / Hosting`, `Altro`):** costi fissi o di struttura (es. VPS, n8n, EspoCRM, domini, software) necessari a far girare il progetto anche senza campagne attive.

---

## 3. CPL (*Cost Per Lead*)

Il **CPL** misura quanto spendi in media per acquisire un singolo contatto (lead) dalle campagne pubblicitarie.

- **Formula (sull'imponibile):** `Spesa Ads (imponibile) ÷ Numero di lead generati`
- **Esempio:** se spendi `180,00 €` netti su Meta Ads e ottieni `14` lead, il CPL è `180 ÷ 14 = 12,86 €` per lead.

*Perché si calcola sull'imponibile?* Nei contesti in cui l'IVA è detraibile, l'imposta non costituisce un vero costo di marketing; tenere i due valori separati permette poi al **Modulo 09** di calcolare sia metriche nette (ROI, ROAS, CPL) sia il saldo IVA.