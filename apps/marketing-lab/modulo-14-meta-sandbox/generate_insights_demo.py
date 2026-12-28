"""
@file modulo-14-meta-sandbox/generate_insights_demo.py
@module 14 - Meta Ads Sandbox & MCP
@doc modulo-14-meta-sandbox/DOC.md
@description Genera un dataset dimostrativo SIMULATO (chiaramente etichettato)
             con lo stesso identico schema di Meta Ads Insights API (breakdowns:
             age/gender, region, publisher_platform/platform_position, impression_device).
             Utile per collaudare la dashboard HTML senza uscire dalla sandbox.
"""

import csv
import json
import random
from datetime import date, timedelta
from pathlib import Path

random.seed(14)  # Output riproducibile

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
JSON_OUT = DATA_DIR / "meta_insights_demo.json"
CSV_OUT = DATA_DIR / "meta_insights_demo.csv"

CAMPAIGN_ID = "120330000273357411"
CAMPAIGN_NAME = "My Quickstart Campaign"
ADSET_ID = "120330000273357811"
ADSET_NAME = "MLab Sandbox AdSet IT (PAUSED)"

DATE_STOP = date(2026, 12, 27)
DATE_START = DATE_STOP - timedelta(days=29)

AGE_GENDER_WEIGHTS = [
    ("18-24", "female", 0.08, 0.017, 0.42),
    ("18-24", "male", 0.09, 0.016, 0.40),
    ("25-34", "female", 0.16, 0.026, 0.48),
    ("25-34", "male", 0.18, 0.025, 0.46),
    ("35-44", "female", 0.14, 0.029, 0.52),
    ("35-44", "male", 0.14, 0.027, 0.50),
    ("45-54", "female", 0.07, 0.022, 0.58),
    ("45-54", "male", 0.07, 0.021, 0.55),
    ("55-64", "female", 0.035, 0.018, 0.62),
    ("55-64", "male", 0.035, 0.017, 0.60),
]

REGION_WEIGHTS = [
    ("Lombardia", 0.24),
    ("Lazio", 0.15),
    ("Veneto", 0.11),
    ("Emilia-Romagna", 0.10),
    ("Piemonte", 0.09),
    ("Toscana", 0.08),
    ("Campania", 0.08),
    ("Sicilia", 0.06),
    ("Puglia", 0.05),
    ("Liguria", 0.04),
]

PLATFORM_WEIGHTS = [
    ("instagram", "feed", 0.28, 0.026, 0.46),
    ("instagram", "instagram_stories", 0.22, 0.022, 0.41),
    ("instagram", "instagram_reels", 0.14, 0.029, 0.39),
    ("facebook", "feed", 0.24, 0.021, 0.54),
    ("facebook", "facebook_reels", 0.08, 0.020, 0.49),
    ("facebook", "marketplace", 0.04, 0.015, 0.58),
]

DEVICE_WEIGHTS = [
    ("iphone", 0.44),
    ("android_smartphone", 0.46),
    ("desktop", 0.08),
    ("ipad", 0.02),
]

TOTAL_SPEND = 150.00  # 30 giorni × 5,00 EUR teorici


def make_row(base_fields: dict, spend: float, ctr_target: float, cpc_target: float) -> dict:
    spend = round(spend, 2)
    clicks = max(1, round(spend / max(0.01, cpc_target)))
    impressions = max(clicks, round(clicks / max(0.001, ctr_target)))
    reach = max(1, round(impressions * random.uniform(0.62, 0.78)))
    ctr = round((clicks / impressions) * 100, 2)
    cpc = round(spend / clicks, 2)
    cpm = round((spend / impressions) * 1000, 2)
    return {
        "campaign_id": CAMPAIGN_ID,
        "campaign_name": CAMPAIGN_NAME,
        "adset_id": ADSET_ID,
        "adset_name": ADSET_NAME,
        **base_fields,
        "impressions": str(impressions),
        "reach": str(reach),
        "clicks": str(clicks),
        "spend": f"{spend:.2f}",
        "ctr": f"{ctr:.2f}",
        "cpc": f"{cpc:.2f}",
        "cpm": f"{cpm:.2f}",
        "date_start": DATE_START.isoformat(),
        "date_stop": DATE_STOP.isoformat(),
    }


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    by_age_gender = [
        make_row(
            {"age": age, "gender": gender},
            TOTAL_SPEND * weight * random.uniform(0.92, 1.08),
            ctr * random.uniform(0.90, 1.12),
            cpc * random.uniform(0.92, 1.10),
        )
        for age, gender, weight, ctr, cpc in AGE_GENDER_WEIGHTS
    ]

    by_region = [
        make_row(
            {"country": "IT", "region": region},
            TOTAL_SPEND * weight * random.uniform(0.92, 1.08),
            random.uniform(0.019, 0.029),
            random.uniform(0.42, 0.56),
        )
        for region, weight in REGION_WEIGHTS
    ]

    by_platform = [
        make_row(
            {"publisher_platform": platform, "platform_position": position},
            TOTAL_SPEND * weight * random.uniform(0.94, 1.06),
            ctr * random.uniform(0.92, 1.10),
            cpc * random.uniform(0.93, 1.08),
        )
        for platform, position, weight, ctr, cpc in PLATFORM_WEIGHTS
    ]

    by_device = [
        make_row(
            {"impression_device": device},
            TOTAL_SPEND * weight * random.uniform(0.94, 1.06),
            random.uniform(0.020, 0.027),
            random.uniform(0.43, 0.55),
        )
        for device, weight in DEVICE_WEIGHTS
    ]

    total_impressions = sum(int(r["impressions"]) for r in by_platform)
    total_reach = sum(int(r["reach"]) for r in by_platform)
    total_clicks = sum(int(r["clicks"]) for r in by_platform)
    total_spend = round(sum(float(r["spend"]) for r in by_platform), 2)

    payload = {
        "meta": {
            "title": "Insights Dimostrativi Simulati (schema Meta Ads API)",
            "simulated": True,
            "disclaimer": (
                "DATI FINTI / SIMULATI: la sandbox Meta Ads non eroga traffico reale. "
                "Lo schema JSON rispetta esattamente quello restituito da AdAccount.get_insights()."
            ),
            "generated_by": "generate_insights_demo.py",
            "currency": "EUR",
            "date_start": DATE_START.isoformat(),
            "date_stop": DATE_STOP.isoformat(),
            "campaign_id": CAMPAIGN_ID,
            "adset_id": ADSET_ID,
        },
        "totals": {
            "impressions": total_impressions,
            "reach": total_reach,
            "clicks": total_clicks,
            "spend": total_spend,
            "ctr": round((total_clicks / total_impressions) * 100, 2) if total_impressions else 0,
            "cpc": round(total_spend / total_clicks, 2) if total_clicks else 0,
            "cpm": round((total_spend / total_impressions) * 1000, 2) if total_impressions else 0,
        },
        "breakdowns": {
            "by_age_gender": by_age_gender,
            "by_region": by_region,
            "by_platform": by_platform,
            "by_device": by_device,
        },
    }

    JSON_OUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")

    # Esportazione CSV piatta per analisi rapida (dimensione: regione)
    csv_cols = [
        "breakdown_type", "dimension_1", "dimension_2",
        "impressions", "reach", "clicks", "spend", "ctr", "cpc", "cpm",
        "date_start", "date_stop",
    ]
    with CSV_OUT.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=csv_cols)
        writer.writeheader()
        for r in by_age_gender:
            writer.writerow({"breakdown_type": "age_gender", "dimension_1": r["age"], "dimension_2": r["gender"], **{k: r[k] for k in csv_cols[3:]}})
        for r in by_region:
            writer.writerow({"breakdown_type": "region", "dimension_1": r["country"], "dimension_2": r["region"], **{k: r[k] for k in csv_cols[3:]}})
        for r in by_platform:
            writer.writerow({"breakdown_type": "platform", "dimension_1": r["publisher_platform"], "dimension_2": r["platform_position"], **{k: r[k] for k in csv_cols[3:]}})
        for r in by_device:
            writer.writerow({"breakdown_type": "device", "dimension_1": r["impression_device"], "dimension_2": "", **{k: r[k] for k in csv_cols[3:]}})

    print(f"[OK] JSON simulato salvato in: {JSON_OUT}")
    print(f"[OK] CSV simulato salvato in:  {CSV_OUT}")
    print(f"[OK] Totali simulati: {total_impressions} impr | {total_clicks} click | {total_spend:.2f} EUR")


if __name__ == "__main__":
    main()
