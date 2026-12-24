

### 2. Crea `modulo-04-dashboard/generate_metrics.py`

"""
@file modulo-04-dashboard/generate_metrics.py
@module 04 - Dashboard Read-Only
@doc modulo-04-dashboard/DOC.md
@description Genera un dataset dimostrativo di 30 giorni (multi-canale) e lo salva
             in metrics_demo.json per alimentare la dashboard in sola lettura.
"""

from datetime import date, timedelta
import json
import random
from pathlib import Path

random.seed(42)  # Output riproducibile

OUT_FILE = Path(__file__).parent / "metrics_demo.json"

CHANNELS = {
    "google_ads": {
        "label": "Google Ads (Search)",
        "daily_spend": (22, 42),
        "cpc": (0.70, 1.15),
        "ctr": (0.045, 0.075),
        "cvr": (0.032, 0.055),
        "aov": (110, 145),
    },
    "meta_ads": {
        "label": "Meta Ads (Social)",
        "daily_spend": (18, 35),
        "cpc": (0.35, 0.65),
        "ctr": (0.015, 0.030),
        "cvr": (0.018, 0.032),
        "aov": (85, 120),
    },
    "organic_seo": {
        "label": "Organico (SEO / GEO)",
        "daily_spend": (0, 0),
        "cpc": (0, 0),
        "ctr": (0.030, 0.060),
        "cvr": (0.025, 0.048),
        "aov": (95, 130),
    },
}

end_date = date(2026, 12, 20)
rows = []

for day_offset in range(29, -1, -1):
    current_day = end_date - timedelta(days=day_offset)
    iso_day = current_day.isoformat()

    for channel_key, cfg in CHANNELS.items():
        if channel_key == "organic_seo":
            clicks = random.randint(45, 95)
            spend = 0.0
            impressions = int(clicks / random.uniform(*cfg["ctr"]))
        else:
            spend = round(random.uniform(*cfg["daily_spend"]), 2)
            cpc = random.uniform(*cfg["cpc"])
            clicks = max(1, int(spend / cpc))
            impressions = int(clicks / random.uniform(*cfg["ctr"]))

        conversions = max(0, round(clicks * random.uniform(*cfg["cvr"])))
        revenue = round(conversions * random.uniform(*cfg["aov"]), 2)

        rows.append({
            "date": iso_day,
            "channel": channel_key,
            "channel_label": cfg["label"],
            "impressions": impressions,
            "clicks": clicks,
            "spend": spend,
            "conversions": conversions,
            "revenue": revenue,
        })

payload = {
    "meta": {
        "title": "Dati dimostrativi anonimizzati (30 giorni)",
        "currency": "EUR",
        "generated_by": "generate_metrics.py",
        "period_start": (end_date - timedelta(days=29)).isoformat(),
        "period_end": end_date.isoformat(),
    },
    "rows": rows,
}

OUT_FILE.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
print(f"[OK] Generato {OUT_FILE} con {len(rows)} righe.")