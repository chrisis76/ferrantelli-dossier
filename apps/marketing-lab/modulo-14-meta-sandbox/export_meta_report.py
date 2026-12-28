"""
@file modulo-14-meta-sandbox/export_meta_report.py
@module 14 - Meta Ads Sandbox & MCP
@doc modulo-14-meta-sandbox/DOC.md
@description Estrae tutte le informazioni accessibili dall'account sandbox Meta Ads
             e dal token configurato in x.env, salvandole in JSON e CSV per la pagina HTML.
             Nota di sicurezza: nessun token o segreto viene salvato nei file esportati.
"""

import csv
import json
import os
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv
from facebook_business.adobjects.adaccount import AdAccount
from facebook_business.api import FacebookAdsApi
from facebook_business.exceptions import FacebookRequestError

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
JSON_OUT = DATA_DIR / "meta_report.json"
CSV_OUT = DATA_DIR / "meta_campaigns.csv"

ENV_PATH = BASE_DIR.parents[2] / "x.env"
load_dotenv(dotenv_path=ENV_PATH)

ACCESS_TOKEN = os.getenv("META_ACCESS_TOKEN")
AD_ACCOUNT_ID = os.getenv("META_AD_ACCOUNT_ID")

if not ACCESS_TOKEN or not AD_ACCOUNT_ID:
    raise RuntimeError(f"Mancano META_ACCESS_TOKEN o META_AD_ACCOUNT_ID in {ENV_PATH}")

FacebookAdsApi.init(access_token=ACCESS_TOKEN)
api = FacebookAdsApi.get_default_api()
ad_account = AdAccount(AD_ACCOUNT_ID)


def safe_call(label: str, fn, default):
    """Esegue una chiamata API senza interrompere il report se un permesso manca."""
    try:
        return fn(), None
    except FacebookRequestError as exc:
        msg = exc.api_error_message() or str(exc)
        print(f"[WARN] {label}: {msg}")
        return default, msg
    except Exception as exc:
        print(f"[WARN] {label}: {exc}")
        return default, str(exc)


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    warnings: list[dict] = []

    def track(label: str, fn, default):
        result, err = safe_call(label, fn, default)
        if err:
            warnings.append({"section": label, "error": err})
        return result

    # 1. Permessi del token (/me/permissions)
    def fetch_permissions():
        resp = api.call("GET", ("me", "permissions")).json()
        data = resp.get("data", [])
        return {
            "granted": sorted(p["permission"] for p in data if p.get("status") == "granted"),
            "declined": sorted(p["permission"] for p in data if p.get("status") == "declined"),
            "expired": sorted(p["permission"] for p in data if p.get("status") == "expired"),
        }

    permissions = track(
        "permissions",
        fetch_permissions,
        {"granted": [], "declined": [], "expired": []},
    )

    # 2. Dettagli account pubblicitario
    def fetch_account_info():
        fields = [
            "id",
            "account_id",
            "name",
            "account_status",
            "currency",
            "timezone_name",
            "amount_spent",
            "balance",
            "spend_cap",
            "business_name",
        ]
        return dict(ad_account.api_get(fields=fields))

    account_info = track("account_info", fetch_account_info, {"id": AD_ACCOUNT_ID})

    # 3. Campagne
    def fetch_campaigns():
        fields = [
            "id",
            "name",
            "objective",
            "status",
            "effective_status",
            "configured_status",
            "buying_type",
            "special_ad_categories",
            "daily_budget",
            "lifetime_budget",
            "budget_remaining",
            "created_time",
            "updated_time",
            "start_time",
            "stop_time",
        ]
        return [dict(c) for c in ad_account.get_campaigns(fields=fields)]

    campaigns = track("campaigns", fetch_campaigns, [])

    # 4. Ad Sets
    def fetch_adsets():
        fields = [
            "id",
            "name",
            "campaign_id",
            "status",
            "effective_status",
            "optimization_goal",
            "billing_event",
            "daily_budget",
            "lifetime_budget",
            "created_time",
        ]
        return [dict(a) for a in ad_account.get_ad_sets(fields=fields)]

    adsets = track("adsets", fetch_adsets, [])

    # 5. Ads
    def fetch_ads():
        fields = [
            "id",
            "name",
            "campaign_id",
            "adset_id",
            "status",
            "effective_status",
            "created_time",
        ]
        return [dict(a) for a in ad_account.get_ads(fields=fields)]

    ads = track("ads", fetch_ads, [])

    # 6. Insights (ultimi 30 giorni, livello campagna)
    def fetch_insights():
        fields = [
            "campaign_id",
            "campaign_name",
            "impressions",
            "reach",
            "clicks",
            "spend",
            "ctr",
            "cpc",
            "cpm",
            "date_start",
            "date_stop",
        ]
        params = {"date_preset": "last_30d", "level": "campaign"}
        return [dict(row) for row in ad_account.get_insights(fields=fields, params=params)]

    insights = track("insights", fetch_insights, [])

    # 7. Pagine Facebook accessibili
    def fetch_pages():
        resp = api.call(
            "GET", ("me", "accounts"), params={"fields": "id,name,category"}
        ).json()
        return resp.get("data", [])

    pages = track("pages", fetch_pages, [])

    # 8. Business Portfolio accessibili
    def fetch_businesses():
        resp = api.call("GET", ("me", "businesses"), params={"fields": "id,name"}).json()
        return resp.get("data", [])

    businesses = track("businesses", fetch_businesses, [])

    # Costruzione JSON completo
    generated_at = datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")
    report = {
        "meta": {
            "title": "Report Meta Ads Sandbox (Modulo 14)",
            "generated_at": generated_at,
            "generated_by": "export_meta_report.py",
            "ad_account_id": AD_ACCOUNT_ID,
            "source": "Meta Marketing API & Graph API (sola lettura)",
            "insights_date_preset": "last_30d",
        },
        "summary": {
            "campaigns_total": len(campaigns),
            "campaigns_active": sum(1 for c in campaigns if c.get("effective_status") == "ACTIVE"),
            "campaigns_paused": sum(1 for c in campaigns if c.get("effective_status") == "PAUSED"),
            "adsets_total": len(adsets),
            "ads_total": len(ads),
            "insights_rows": len(insights),
            "permissions_granted": len(permissions["granted"]),
            "permissions_declined": len(permissions["declined"]),
            "pages_total": len(pages),
            "businesses_total": len(businesses),
            "warnings_count": len(warnings),
        },
        "account": account_info,
        "permissions": permissions,
        "campaigns": campaigns,
        "adsets": adsets,
        "ads": ads,
        "insights": insights,
        "pages": pages,
        "businesses": businesses,
        "warnings": warnings,
    }

    JSON_OUT.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")

    # Esportazione CSV delle campagne (pronto per Excel / Google Sheets / n8n)
    csv_columns = [
        "id",
        "name",
        "objective",
        "status",
        "effective_status",
        "buying_type",
        "daily_budget",
        "lifetime_budget",
        "budget_remaining",
        "created_time",
        "updated_time",
        "special_ad_categories",
    ]
    with CSV_OUT.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=csv_columns)
        writer.writeheader()
        for c in campaigns:
            row = {col: c.get(col, "") for col in csv_columns}
            cats = row.get("special_ad_categories")
            if isinstance(cats, list):
                row["special_ad_categories"] = ", ".join(cats)
            writer.writerow(row)

    print(f"[OK] JSON salvato in: {JSON_OUT}")
    print(f"[OK] CSV salvato in:  {CSV_OUT}")
    print(
        f"[OK] Campagne: {len(campaigns)} | Ad Set: {len(adsets)} | Ads: {len(ads)} | "
        f"Insights: {len(insights)} | Permessi concessi: {len(permissions['granted'])} | "
        f"Avvisi: {len(warnings)}"
    )


if __name__ == "__main__":
    main()
