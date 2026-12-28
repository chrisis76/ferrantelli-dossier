"""
@file modulo-14-meta-sandbox/explore_sandbox.py
@module 14 - Meta Ads Sandbox & MCP
@doc modulo-14-meta-sandbox/DOC.md
@description Esploratore in sola lettura della sandbox Meta Ads.
             Verifica quali endpoint, oggetti, opzioni di targeting e parametri
             sono accessibili con il token corrente (ZERO spese, ZERO creazioni).
             Salva il risultato in data/meta_explore.json per la pagina explore.html.
"""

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
JSON_OUT = DATA_DIR / "meta_explore.json"

ENV_PATH = BASE_DIR.parents[2] / "x.env"
load_dotenv(dotenv_path=ENV_PATH)

ACCESS_TOKEN = os.getenv("META_ACCESS_TOKEN")
AD_ACCOUNT_ID = os.getenv("META_AD_ACCOUNT_ID")

if not ACCESS_TOKEN or not AD_ACCOUNT_ID:
    raise RuntimeError(f"Mancano META_ACCESS_TOKEN o META_AD_ACCOUNT_ID in {ENV_PATH}")

FacebookAdsApi.init(access_token=ACCESS_TOKEN)
api = FacebookAdsApi.get_default_api()
ad_account = AdAccount(AD_ACCOUNT_ID)

TARGETING_QUERIES = [
    ("adinterest", "marketing"),
    ("adinterest", "software"),
    ("adgeolocation", "Italy"),
    ("adgeolocation", "Milano"),
]

# Mappa delle principali capacità Meta legate agli scope
CAPABILITY_MAP = [
    {
        "area": "Campaign / Ad Set / Ad (gestione)",
        "required_scope": "ads_management",
        "risk": "Sandbox (nessuna spesa)",
        "note": "Creazione, modifica stato e validazione (validate_only) di campagne, ad set e inserzioni.",
    },
    {
        "area": "Lettura Insights e metriche",
        "required_scope": "ads_read",
        "risk": "Sola lettura",
        "note": "Richiesto in produzione per impression/click/spesa; ads_management include parte delle letture.",
    },
    {
        "area": "Pagine Facebook (creatività & post)",
        "required_scope": "pages_manage_ads",
        "risk": "Collegato alla Pagina",
        "note": "Necessario per creare AdCreative collegate a una Pagina Facebook.",
    },
    {
        "area": "Lettura engagement e post Pagina",
        "required_scope": "pages_read_engagement",
        "risk": "Sola lettura",
        "note": "Lettura contenuti e reazioni della Pagina collegata.",
    },
    {
        "area": "Metadati e webhook Pagina",
        "required_scope": "pages_manage_metadata",
        "risk": "Configurazione",
        "note": "Gestione impostazioni e sottoscrizioni della Pagina.",
    },
    {
        "area": "Elenco Pagine accessibili",
        "required_scope": "pages_show_list",
        "risk": "Sola lettura",
        "note": "Restituisce il nome completo delle Pagine in /me/accounts.",
    },
    {
        "area": "Business Portfolio",
        "required_scope": "business_management",
        "risk": "Amministrazione",
        "note": "Necessario per leggere /me/businesses e asset condivisi.",
    },
]


def safe_call(fn, default=None):
    try:
        return fn(), None
    except FacebookRequestError as exc:
        body = exc.body() if hasattr(exc, "body") else {}
        err_obj = (body or {}).get("error", {}) if isinstance(body, dict) else {}
        parts = []
        if err_obj.get("error_user_title"):
            parts.append(err_obj["error_user_title"])
        if err_obj.get("error_user_msg"):
            parts.append(err_obj["error_user_msg"])
        if not parts:
            parts.append(exc.api_error_message() or str(exc))
        subcode = err_obj.get("error_subcode")
        if subcode:
            parts.append(f"(subcode {subcode})")
        return default, " — ".join(parts)
    except Exception as exc:
        return default, str(exc)


def to_plain(obj):
    if hasattr(obj, "export_all_data"):
        return obj.export_all_data()
    if isinstance(obj, dict):
        return {k: to_plain(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [to_plain(v) for v in obj]
    return obj


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Permessi effettivi del token
    perm_resp, perm_err = safe_call(
        lambda: api.call("GET", ("me", "permissions")).json(), {}
    )
    perm_data = (perm_resp or {}).get("data", [])
    granted = sorted(p["permission"] for p in perm_data if p.get("status") == "granted")
    declined = sorted(p["permission"] for p in perm_data if p.get("status") == "declined")
    granted_set = set(granted)

    capabilities = []
    for item in CAPABILITY_MAP:
        capabilities.append({
            **item,
            "available": item["required_scope"] in granted_set,
        })

    # 2. Esplorazione endpoint di lettura della sandbox
    endpoints_to_probe = [
        ("campaigns", "Campagne", lambda: [to_plain(x) for x in ad_account.get_campaigns(fields=["id", "name", "objective", "status", "effective_status"])]),
        ("adsets", "Ad Set", lambda: [to_plain(x) for x in ad_account.get_ad_sets(fields=["id", "name", "campaign_id", "status", "optimization_goal", "billing_event"])]),
        ("ads", "Inserzioni (Ads)", lambda: [to_plain(x) for x in ad_account.get_ads(fields=["id", "name", "adset_id", "campaign_id", "status"])]),
        ("adcreatives", "Ad Creatives", lambda: [to_plain(x) for x in ad_account.get_ad_creatives(fields=["id", "name", "object_story_id", "status"])]),
        ("adimages", "Immagini Libreria", lambda: [to_plain(x) for x in ad_account.get_ad_images(fields=["hash", "name", "width", "height"])]),
        ("customaudiences", "Custom Audiences", lambda: [to_plain(x) for x in ad_account.get_custom_audiences(fields=["id", "name", "subtype"])]),
        ("adspixels", "Pixel / Dataset", lambda: [to_plain(x) for x in ad_account.get_ads_pixels(fields=["id", "name"])]),
        ("pages", "Pagine (/me/accounts)", lambda: api.call("GET", ("me", "accounts"), params={"fields": "id,name,category"}).json().get("data", [])),
        ("businesses", "Business Portfolio (/me/businesses)", lambda: api.call("GET", ("me", "businesses"), params={"fields": "id,name"}).json().get("data", [])),
    ]

    endpoint_checks = []
    campaigns_list = []
    for key, label, fn in endpoints_to_probe:
        data, err = safe_call(fn, [])
        items = data if isinstance(data, list) else []
        if key == "campaigns":
            campaigns_list = items
        endpoint_checks.append({
            "key": key,
            "label": label,
            "accessible": err is None,
            "count": len(items) if err is None else None,
            "error": err,
            "sample": items[:3] if err is None else [],
        })

    # 3. Opzioni di targeting di esempio (/search)
    targeting_samples = []
    for target_type, query in TARGETING_QUERIES:
        params = {"type": target_type, "q": query, "limit": 5}
        resp, err = safe_call(lambda p=params: api.call("GET", ("search",), params=p).json(), {})
        results = (resp or {}).get("data", [])[:5]
        targeting_samples.append({
            "type": target_type,
            "query": query,
            "accessible": err is None,
            "error": err,
            "results": [
                {
                    "id": r.get("id") or r.get("key"),
                    "name": r.get("name"),
                    "detail": (
                        f"audience: {r.get('audience_size_lower_bound')}–{r.get('audience_size_upper_bound')}"
                        if target_type == "adinterest"
                        else f"{r.get('type', '')} · {r.get('country_code', '')}"
                    ),
                }
                for r in results
            ],
        })

    # 4. Dry-run di validazione Ad Set (validate_only=True, NON crea nulla!)
    validation_check = {
        "tested": False,
        "campaign_id": None,
        "valid": False,
        "message": "Nessuna campagna presente per eseguire la validazione a secco.",
    }
    if campaigns_list:
        first_campaign_id = campaigns_list[0].get("id")
        validation_params = {
            "name": "[DRY-RUN] Sandbox Validation Check",
            "campaign_id": first_campaign_id,
            "daily_budget": 500,
            "billing_event": "IMPRESSIONS",
            "optimization_goal": "LINK_CLICKS",
            "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
            "targeting": {
                "geo_locations": {"countries": ["IT"]},
                "age_min": 18,
                "age_max": 65,
            },
            "dsa_beneficiary": "Marketing Lab Sandbox",
            "dsa_payor": "Marketing Lab Sandbox",
            "status": "PAUSED",
            "execution_options": ["validate_only"],
        }
        val_res, val_err = safe_call(
            lambda: ad_account.create_ad_set(fields=[], params=validation_params)
        )
        validation_check = {
            "tested": True,
            "campaign_id": first_campaign_id,
            "valid": val_err is None,
            "params_tested": {
                "daily_budget": "500 (5,00 EUR)",
                "billing_event": "IMPRESSIONS",
                "optimization_goal": "LINK_CLICKS",
                "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
                "geo": "IT (18-65)",
                "dsa_beneficiary": "Marketing Lab Sandbox",
                "dsa_payor": "Marketing Lab Sandbox",
                "execution_options": ["validate_only"],
            },
            "message": (
                "Validazione riuscita: questi parametri sono accettati dalla sandbox senza creare oggetti."
                if val_err is None
                else val_err
            ),
        }

    # 5. Scrittura JSON (zero token/segreti)
    payload = {
        "meta": {
            "title": "Esploratore Sandbox Meta Ads (Sola Lettura)",
            "generated_at": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
            "generated_by": "explore_sandbox.py",
            "ad_account_id": AD_ACCOUNT_ID,
            "mode": "READ-ONLY / VALIDATE-ONLY (zero spese, zero creazioni)",
        },
        "permissions": {
            "granted": granted,
            "declined": declined,
            "error": perm_err,
        },
        "capabilities": capabilities,
        "endpoints": endpoint_checks,
        "targeting_samples": targeting_samples,
        "adset_dry_run": validation_check,
    }

    JSON_OUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")

    ok_count = sum(1 for e in endpoint_checks if e["accessible"])
    print(f"[OK] Esplorazione salvata in: {JSON_OUT}")
    print(
        f"[OK] Endpoint accessibili: {ok_count}/{len(endpoint_checks)} | "
        f"Permessi attivi: {len(granted)} | "
        f"Dry-run Ad Set valido: {validation_check['valid']}"
    )


if __name__ == "__main__":
    main()
