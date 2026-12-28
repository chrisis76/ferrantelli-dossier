"""
@file modulo-14-meta-sandbox/history_report_telegram.py
@module 14 - Meta Ads Sandbox & MCP
@doc modulo-14-meta-sandbox/DOC.md
@description Gestisce lo storico locale su CSV (meta_history_demo.csv),
             confronta la situazione attuale (da meta_insights_demo.json) con
             il periodo precedente, calcola risparmio/click extra e invia
             opzionalmente il riepilogo su Telegram (credenziali da x.env).
"""

import argparse
import csv
import json
import os
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
INSIGHTS_FILE = DATA_DIR / "meta_insights_demo.json"
HISTORY_CSV = DATA_DIR / "meta_history_demo.csv"

ENV_PATH = BASE_DIR.parents[2] / "x.env"
load_dotenv(dotenv_path=ENV_PATH)

CSV_COLUMNS = [
    "recorded_at",
    "period_label",
    "source",
    "impressions",
    "reach",
    "clicks",
    "spend_eur",
    "ctr_pct",
    "cpc_eur",
    "cpm_eur",
    "delta_cpc_eur",
    "delta_ctr_pct",
    "savings_same_clicks_eur",
    "extra_clicks_same_budget",
    "best_platform",
    "best_age_gender",
    "best_region",
    "recommendation",
]

# Dati storici simulati iniziali (per non partire a vuoto al primo confronto)
SEED_ROWS = [
    {
        "recorded_at": "2026-09-30T09:00:00+02:00",
        "period_label": "2026-09 (Simulato)",
        "source": "SIMULATED_SEED",
        "impressions": 12400,
        "reach": 8700,
        "clicks": 238,
        "spend_eur": 150.00,
        "ctr_pct": 1.92,
        "cpc_eur": 0.63,
        "cpm_eur": 12.10,
        "delta_cpc_eur": 0.00,
        "delta_ctr_pct": 0.00,
        "savings_same_clicks_eur": 0.00,
        "extra_clicks_same_budget": 0,
        "best_platform": "instagram / feed",
        "best_age_gender": "25-34 (male)",
        "best_region": "Lombardia",
        "recommendation": "Baseline iniziale: ridurre posizionamenti a basso CTR.",
    },
    {
        "recorded_at": "2026-10-31T09:00:00+01:00",
        "period_label": "2026-10 (Simulato)",
        "source": "SIMULATED_SEED",
        "impressions": 13150,
        "reach": 9250,
        "clicks": 274,
        "spend_eur": 150.00,
        "ctr_pct": 2.08,
        "cpc_eur": 0.55,
        "cpm_eur": 11.41,
        "delta_cpc_eur": -0.08,
        "delta_ctr_pct": 0.16,
        "savings_same_clicks_eur": 21.92,
        "extra_clicks_same_budget": 35,
        "best_platform": "instagram / instagram_reels",
        "best_age_gender": "25-34 (male)",
        "best_region": "Emilia-Romagna",
        "recommendation": "Spostare budget verso Reels e fascia 25-44.",
    },
    {
        "recorded_at": "2026-11-30T09:00:00+01:00",
        "period_label": "2026-11 (Simulato)",
        "source": "SIMULATED_SEED",
        "impressions": 13890,
        "reach": 9680,
        "clicks": 304,
        "spend_eur": 149.20,
        "ctr_pct": 2.19,
        "cpc_eur": 0.49,
        "cpm_eur": 10.74,
        "delta_cpc_eur": -0.06,
        "delta_ctr_pct": 0.11,
        "savings_same_clicks_eur": 18.24,
        "extra_clicks_same_budget": 32,
        "best_platform": "instagram / instagram_reels",
        "best_age_gender": "25-34 (male)",
        "best_region": "Lombardia",
        "recommendation": "Escludere Marketplace e fascia 55-64 con CPC alto.",
    },
]


def ensure_seed_csv() -> list[dict]:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not HISTORY_CSV.exists():
        with HISTORY_CSV.open("w", newline="", encoding="utf-8") as fh:
            writer = csv.DictWriter(fh, fieldnames=CSV_COLUMNS)
            writer.writeheader()
            writer.writerows(SEED_ROWS)
        print(f"[OK] Creato storico simulato iniziale: {HISTORY_CSV} ({len(SEED_ROWS)} righe)")
    with HISTORY_CSV.open("r", newline="", encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def best_worst(rows: list[dict], label_fn) -> tuple[str, str]:
    if not rows:
        return "—", "—"
    sorted_rows = sorted(rows, key=lambda r: float(r.get("cpc", 0)))
    top, low = sorted_rows[0], sorted_rows[-1]
    return (
        f"{label_fn(top)} (CPC {top['cpc']}€, CTR {top['ctr']}%)",
        f"{label_fn(low)} (CPC {low['cpc']}€, CTR {low['ctr']}%)",
    )


def send_telegram_message(text: str) -> None:
    token = os.getenv("TELEGRAM_BOT_2_TOKEN")
    chat_id = os.getenv("TELEGRAM_BOT_2_CHAT_ID")
    if not token or not chat_id:
        raise RuntimeError("Mancano TELEGRAM_BOT_2_TOKEN o TELEGRAM_BOT_2_CHAT_ID in x.env")
    url = f"https://api.telegram.org/bot{token}/sendMessage"
    data = urllib.parse.urlencode({"chat_id": chat_id, "text": text}).encode("utf-8")
    req = urllib.request.Request(url, data=data, method="POST")
    with urllib.request.urlopen(req, timeout=10) as resp:
        body = json.loads(resp.read().decode("utf-8"))
        if not body.get("ok"):
            raise RuntimeError(f"Errore Telegram API: {body}")
    print("[OK] Messaggio inviato correttamente su Telegram.")


def main() -> None:
    parser = argparse.ArgumentParser(description="Storico CSV Meta Ads + confronto + Telegram")
    parser.add_argument("--append", action="store_true", help="Aggiunge la riga corrente al CSV storico")
    parser.add_argument("--send-telegram", action="store_true", help="Invia il report su Telegram")
    args = parser.parse_args()

    history = ensure_seed_csv()
    prev = history[-1] if history else None

    if not INSIGHTS_FILE.exists():
        raise FileNotFoundError(f"File non trovato: {INSIGHTS_FILE}. Esegui prima generate_insights_demo.py.")

    insights = json.loads(INSIGHTS_FILE.read_text(encoding="utf-8"))
    totals = insights.get("totals", {})
    meta = insights.get("meta", {})
    b = insights.get("breakdowns", {})

    curr_impr = int(totals.get("impressions", 0))
    curr_reach = int(totals.get("reach", 0))
    curr_clicks = int(totals.get("clicks", 0))
    curr_spend = float(totals.get("spend", 0.0))
    curr_ctr = float(totals.get("ctr", 0.0))
    curr_cpc = float(totals.get("cpc", 0.0))
    curr_cpm = float(totals.get("cpm", 0.0))

    prev_cpc = float(prev["cpc_eur"]) if prev else curr_cpc
    prev_ctr = float(prev["ctr_pct"]) if prev else curr_ctr
    prev_label = prev["period_label"] if prev else "N/A"

    delta_cpc = round(curr_cpc - prev_cpc, 2)
    delta_ctr = round(curr_ctr - prev_ctr, 2)
    savings = round((prev_cpc - curr_cpc) * curr_clicks, 2)
    extra_clicks = (
        round((curr_spend / curr_cpc) - (curr_spend / prev_cpc))
        if curr_cpc > 0 and prev_cpc > 0
        else 0
    )

    best_plat, worst_plat = best_worst(
        b.get("by_platform", []),
        lambda r: f"{r['publisher_platform']} / {r['platform_position']}",
    )
    best_age, worst_age = best_worst(
        b.get("by_age_gender", []),
        lambda r: f"{r['age']} ({r['gender']})",
    )
    best_reg, _ = best_worst(b.get("by_region", []), lambda r: r["region"])

    recommendation = (
        f"Concentrare budget su {best_plat.split(' (')[0]} e {best_age.split(' (')[0]}; "
        f"valutare taglio di {worst_plat.split(' (')[0]} e {worst_age.split(' (')[0]}."
    )

    new_row = {
        "recorded_at": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
        "period_label": f"{meta.get('date_stop', 'oggi')[:7]} (Simulato)",
        "source": "SIMULATED_DEMO" if meta.get("simulated") else "META_LIVE",
        "impressions": curr_impr,
        "reach": curr_reach,
        "clicks": curr_clicks,
        "spend_eur": f"{curr_spend:.2f}",
        "ctr_pct": f"{curr_ctr:.2f}",
        "cpc_eur": f"{curr_cpc:.2f}",
        "cpm_eur": f"{curr_cpm:.2f}",
        "delta_cpc_eur": f"{delta_cpc:+.2f}",
        "delta_ctr_pct": f"{delta_ctr:+.2f}",
        "savings_same_clicks_eur": f"{savings:+.2f}",
        "extra_clicks_same_budget": f"{extra_clicks:+d}",
        "best_platform": best_plat.split(" (")[0],
        "best_age_gender": best_age.split(" (")[0],
        "best_region": best_reg.split(" (")[0],
        "recommendation": recommendation,
    }

    if args.append:
        with HISTORY_CSV.open("a", newline="", encoding="utf-8") as fh:
            writer = csv.DictWriter(fh, fieldnames=CSV_COLUMNS)
            writer.writerow(new_row)
        print(f"[OK] Riga aggiunta allo storico: {HISTORY_CSV}")

    savings_line = (
        f"Risparmio stimato (a parità di click): {savings:+.2f} €"
        if savings >= 0
        else f"Maggior costo stimato (a parità di click): {abs(savings):.2f} €"
    )
    msg = "\n".join([
        "📊 Report Meta Ads — Modulo 14 (DATI SIMULATI)",
        f"Periodo: {meta.get('date_start')} → {meta.get('date_stop')}",
        f"Confronto con: {prev_label}",
        "",
        f"• Impression: {curr_impr:,} | Click: {curr_clicks:,} | Spesa: {curr_spend:.2f} €",
        f"• CTR: {curr_ctr:.2f}% ({delta_ctr:+.2f} pp) | CPC: {curr_cpc:.2f} € ({delta_cpc:+.2f} €)",
        f"• {savings_line}",
        f"• Click extra stimati (stesso budget): {extra_clicks:+d}",
        "",
        f"🏆 Top posizionamento: {best_plat}",
        f"🐢 Peggiore: {worst_plat}",
        f"🏆 Top fascia età: {best_age}",
        f"🏆 Top regione: {best_reg}",
        "",
        f"💡 Suggerimento: {recommendation}",
    ])

    print("\n--- ANTEPRIMA REPORT ---")
    print(msg)
    print("------------------------\n")

    if args.send_telegram:
        send_telegram_message(msg)


if __name__ == "__main__":
    main()
