# Approfondimento — Metriche Google AdSense

Note teoriche di supporto al **Modulo 07** per distinguere le metriche base di rendimento e capire quando guardare l'una o l'altra.

---

## 1. Impression, Clic, CTR, CPC e RPM pagina

### Scenario di esempio
Supponiamo un articolo con **2 banner AdSense** in una giornata:
- **Visualizzazioni di pagina (Pageviews):** `1.000`
- **Impression:** `2.000` *(ogni apertura carica 2 banner → `1.000 × 2`)*
- **Clic:** `20`
- **Ricavi totali:** `5,00 €`

| Metrica | Cosa misura | Formula | Nel nostro esempio |
| :--- | :--- | :--- | :--- |
| **Impression** | Quante volte un **singolo annuncio** viene caricato e mostrato a schermo. | Conteggio diretto | **`2.000` impression** |
| **Clic** | Quante volte gli utenti cliccano su un annuncio. | Conteggio diretto | **`20` clic** |
| **CTR** *(Click-Through Rate)* | Percentuale di annunci visti che ottiene un clic. | `(Clic ÷ Impression) × 100` | `(20 ÷ 2.000) × 100` = **`1%`** |
| **CPC** *(Cost Per Click)* | Guadagno medio per ogni singolo clic ricevuto. | `Ricavi ÷ Clic` | `5,00 € ÷ 20` = **`0,25 €` a clic** |
| **RPM pagina** *(Revenue Per Mille)* | Guadagno medio ogni **1.000 visualizzazioni di pagina**. | `(Ricavi ÷ Visualizzazioni di pagina) × 1.000` | `(5,00 € ÷ 1.000) × 1.000` = **`5,00 €`** |

*Nota:* l'**RPM impression** usa invece le impression al posto delle pagine: `(5,00 € ÷ 2.000) × 1.000 = 2,50 €` ogni 1.000 banner mostrati.

### Come leggerle insieme
- Una singola pagina genera generalmente più impression se contiene più spazi pubblicitari (oppure meno, se l'utente chiude la pagina prima che un banner in fondo si carichi).
- **CTR** e **CPC** guidano il ricavo: posizionare meglio i banner tende ad alzare il CTR; nicchie più ambite dagli inserzionisti tendono ad avere CPC più alti.
- **RPM pagina** è la metrica di confronto tra articoli o sezioni con volumi di traffico diversi.

---

## 2. Collegamento tra CPM, eCPM e RPM

Tutte e tre le metriche ragionano **ogni 1.000 unità** (*Mille*), ma cambiano il punto di vista (**chi paga** vs **chi incassa**) e la **base di calcolo** (singole *impression* vs *pagine* intere):
- **CPM** (*Cost Per Mille*): lato **inserzionista** — quanto paga chi compra pubblicità per 1.000 impression.
- **eCPM** (*effective CPM*): lato **editore** — quanto incassi in media ogni 1.000 impression quando convivono formati diversi (campagne a impression e campagne a clic). In AdSense corrisponde di fatto all'**RPM impression**.
- **RPM pagina** (*Revenue Per Mille*): lato **editore** — quanto incassi in media ogni 1.000 visualizzazioni di pagina, sommando tutti i banner presenti.

### Scenario di esempio
Un articolo con **`1.000` visualizzazioni di pagina** e **2 banner** (`2.000` impression totali):
- **Banner 1 (in alto):** campagna a **CPM di `4,00 €`** → `1.000` impression generano **`4,00 €`**.
- **Banner 2 (a metà testo):** annunci **CPC**, con `10` clic da `0,20 €` → `1.000` impression generano **`2,00 €`**.
- **Totale giornata:** **`6,00 €`** di ricavi su `1.000` pagine e `2.000` impression.

| Metrica | Formula | Nel nostro esempio | Significato pratico |
| :--- | :--- | :--- | :--- |
| **CPM** | Prezzo fissato per 1.000 impression | **`4,00 €`** *(solo Banner 1)* | Quanto paga l'inserzionista per 1.000 visualizzazioni del suo banner. |
| **eCPM** *(RPM impression)* | `(Ricavi totali ÷ Impression totali) × 1.000` | `(6,00 € ÷ 2.000) × 1.000` = **`3,00 €`** | Guadagno medio per ogni blocco da 1.000 impression. |
| **RPM pagina** | `(Ricavi totali ÷ Visualizzazioni di pagina) × 1.000` | `(6,00 € ÷ 1.000) × 1.000` = **`6,00 €`** | Guadagno medio ogni 1.000 visite alla pagina. |

### Quando conviene guardare l'uno o l'altro
- **CPM:** quando **compri** pubblicità (lato Ads) o valuti il valore attribuito dal mercato a una nicchia/formato.
- **eCPM (RPM impression):** quando **confronti singoli posizionamenti o formati** (es. banner in alto vs in fondo) o vuoi verificare se aggiungere annunci riduce la resa unitaria senza aumentare i ricavi.
- **RPM pagina:** quando **confronti articoli, categorie o sorgenti di traffico** per capire quali contenuti monetizzano meglio a parità di visite.

---

## 3. Requisiti tecnici per la messa online reale (`ads.txt` e consenso GDPR)

In locale (demo simulata) non servono, ma quando un sito passa da una simulazione all'erogazione reale di annunci Google AdSense, in genere entrano in gioco questi due elementi:

- **`ads.txt` (*Authorized Digital Sellers*):** è un file di testo posizionato nella root del dominio pubblico (es. `tuosito.it/ads.txt`). Contiene l'elenco delle piattaforme autorizzate a vendere spazio pubblicitario su quel sito (per AdSense include il proprio *Publisher ID* nel formato `google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0`). Serve a contrastare la vendita fraudolenta di spazi pubblicitari a nome del dominio.
- **Consenso GDPR e CMP (*Consent Management Platform*):** per gli utenti situati nello Spazio Economico Europeo (inclusa l'Italia), la normativa sulla privacy e le policy di Google richiedono in genere una **CMP certificata da Google** (es. il messaggio privacy integrato in AdSense, *Iubenda*, *Cookiebot* o simili). La CMP raccoglie e trasmette la scelta dell'utente (standard TCF) prima di caricare cookie o annunci personalizzati; senza un consenso valido, l'erogazione degli annunci personalizzati viene normalmente limitata, con possibile impatto su **eCPM** e **RPM pagina**.

*Nota operativa:* in questa fase di laboratorio restano entrambi come promemoria teorico; verranno eventualmente simulati o integrati solo al passaggio verso un dominio reale.