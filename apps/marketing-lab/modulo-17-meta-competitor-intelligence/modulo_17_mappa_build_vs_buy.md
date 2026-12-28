# 02 — Mappa Tool di Mercato: Build vs Buy

> Confronto pratico tra i software pronti (*social media management tool*) che si appoggiano alle stesse API ufficiali Meta e lo stack modulare **n8n + Python + Google Sheets** costruito nel Marketing Lab.

---

## 1. Principali software pronti sul mercato

| Categoria | Strumento | Punto di forza | Costo indicativo |
| :--- | :--- | :--- | :--- |
| **Nativo Meta** | **Meta Business Suite** | Calendario FB/IG, programmazione post/Reels/Storie, Insights e casella commenti/DM. | **Gratuito**. |
| **Multi-social & Analytics** | **Metricool** | Molto completo per dashboard statistiche, analisi competitor, report PDF e scheduling multi-canale. | Piano **gratuito** per 1 brand + piani a pagamento. |
| **Multi-social leggero** | **Buffer** | Interfaccia pulita ed essenziale per programmare contenuti e vedere metriche base. | Piano **gratuito** limitato + piani economici. |
| **Visual / Instagram** | **Later** | Pensato per pianificazione visiva della griglia Instagram, caroselli e Reels. | A pagamento (con trial/piani base). |
| **Alternativa italiana** | **PostPickr** | Piani editoriali e rubriche ricorrenti ben strutturati per il mercato IT. | Piano gratuito limitato + piani a pagamento. |
| **Enterprise / Agenzie** | **Hootsuite**, **Sprout Social** | Gestione team, approvazioni multi-livello e volumi elevati di clienti. | Fascia alta / abbonamenti costosi. |
| **Automazione DM / Commenti** | **Manychat** | Risposte automatiche a commenti e invio link in DM su Instagram/Messenger via API ufficiali. | Piano gratuito base + piani a pagamento per contatti. |

---

## 2. Quando conviene **Buy** (software pronto) vs **Build** (n8n / Python)

* **Scegli un software pronto (es. Metricool / Buffer / Meta Business Suite) quando:**
  * Lavori con un cliente o un team non tecnico che ha bisogno di un'interfaccia grafica immediata.
  * Vuoi gestire velocemente molti canali social diversi senza mantenere script o rinnovare token.
* **Scegli n8n + API dirette (approccio Marketing Lab) quando:**
  * Vuoi **azzerare gli abbonamenti mensili** per singoli progetti o esperimenti.
  * Vuoi collegare la pubblicazione e le metriche social ad **altri flussi aziendali** (es. bozze generate con AI, Google Sheets, GA4, costi Ads dei Moduli 08–09 e alert Telegram).
  * Vuoi mantenere il controllo totale su logica, storage e dati.