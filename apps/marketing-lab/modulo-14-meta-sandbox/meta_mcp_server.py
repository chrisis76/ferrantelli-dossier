import os
from pathlib import Path
from dotenv import load_dotenv
from mcp.server.mcpserver import MCPServer
from facebook_business.adobjects.adaccount import AdAccount
from facebook_business.adobjects.campaign import Campaign
from facebook_business.api import FacebookAdsApi

# Carica x.env dalla root del repository
ENV_PATH = Path(__file__).resolve().parents[3] / "x.env"
load_dotenv(ENV_PATH)

ACCESS_TOKEN = os.getenv("META_ACCESS_TOKEN")
AD_ACCOUNT_ID = os.getenv("META_AD_ACCOUNT_ID")

if not ACCESS_TOKEN or not AD_ACCOUNT_ID:
    raise RuntimeError(f"Mancano META_ACCESS_TOKEN o META_AD_ACCOUNT_ID in {ENV_PATH}")

FacebookAdsApi.init(access_token=ACCESS_TOKEN)

mcp = MCPServer("meta-ads-sandbox")


@mcp.tool()
def list_campaigns() -> list[dict]:
    """Elenca tutte le campagne presenti nell'account sandbox Meta Ads."""
    fields = ["id", "name", "objective", "status", "effective_status"]
    campaigns = AdAccount(AD_ACCOUNT_ID).get_campaigns(fields=fields)
    return [
        {
            "id": c.get("id"),
            "name": c.get("name"),
            "objective": c.get("objective"),
            "status": c.get("status"),
            "effective_status": c.get("effective_status"),
        }
        for c in campaigns
    ]


@mcp.tool()
def create_paused_campaign(
    name: str,
    objective: str = "OUTCOME_TRAFFIC",
    adset_budget_sharing: bool = False,
) -> dict:
    """Crea una nuova campagna in stato PAUSED nella sandbox Meta Ads."""
    params = {
        "name": name,
        "objective": objective,
        "status": "PAUSED",
        "special_ad_categories": [],
        "is_adset_budget_sharing_enabled": adset_budget_sharing,
    }
    campaign = AdAccount(AD_ACCOUNT_ID).create_campaign(fields=[], params=params)
    return {"campaign_id": campaign.get_id(), "name": name, "status": "PAUSED"}


@mcp.tool()
def set_campaign_status(campaign_id: str, status: str) -> dict:
    """Aggiorna lo stato di una campagna nella sandbox (es. PAUSED o ARCHIVED)."""
    campaign = Campaign(campaign_id)
    campaign.api_update(params={"status": status})
    return {"campaign_id": campaign_id, "new_status": status}


@mcp.tool()
def check_token_permissions() -> dict:
    """Mostra i permessi (scope) attivi e revocati sul token corrente."""
    api = FacebookAdsApi.get_default_api()
    response = api.call("GET", ("me", "permissions")).json()
    data = response.get("data", [])
    granted = [p["permission"] for p in data if p.get("status") == "granted"]
    declined = [p["permission"] for p in data if p.get("status") == "declined"]
    return {"granted": granted, "declined": declined}


@mcp.tool()
def get_account_insights(date_preset: str = "last_30d") -> list[dict]:
    """Legge gli insight/metriche dell'account sandbox (richiede ads_read)."""
    fields = ["campaign_id", "campaign_name", "impressions", "clicks", "spend", "ctr", "cpc"]
    params = {"date_preset": date_preset, "level": "campaign"}
    insights = AdAccount(AD_ACCOUNT_ID).get_insights(fields=fields, params=params)
    return [dict(row) for row in insights]


@mcp.tool()
def list_connected_pages() -> list[dict]:
    """Elenca le Pagine Facebook accessibili dal token (richiede pages_show_list)."""
    api = FacebookAdsApi.get_default_api()
    response = api.call("GET", ("me", "accounts"), params={"fields": "id,name,category"}).json()
    return response.get("data", [])


@mcp.tool()
def get_page_posts(page_id: str, limit: int = 5) -> list[dict]:
    """Legge gli ultimi post di una Pagina (richiede pages_read_engagement)."""
    api = FacebookAdsApi.get_default_api()
    response = api.call(
        "GET",
        (page_id, "posts"),
        params={"fields": "id,message,created_time", "limit": limit},
    ).json()
    return response.get("data", [])


@mcp.tool()
def list_businesses() -> list[dict]:
    """Elenca i Business Portfolio accessibili dal token (richiede business_management)."""
    api = FacebookAdsApi.get_default_api()
    response = api.call("GET", ("me", "businesses"), params={"fields": "id,name"}).json()
    return response.get("data", [])


def _to_plain(obj):
    if hasattr(obj, "export_all_data"):
        return obj.export_all_data()
    if isinstance(obj, dict):
        return {k: _to_plain(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [_to_plain(v) for v in obj]
    return obj


@mcp.tool()
def list_adsets(campaign_id: str | None = None) -> list[dict]:
    """Elenca gli Ad Set presenti nella sandbox (opzionalmente filtrati per campagna)."""
    fields = [
        "id",
        "name",
        "campaign_id",
        "status",
        "effective_status",
        "daily_budget",
        "billing_event",
        "optimization_goal",
        "targeting",
    ]
    params = (
        {"filtering": [{"field": "campaign.id", "operator": "EQUAL", "value": campaign_id}]}
        if campaign_id
        else {}
    )
    adsets = AdAccount(AD_ACCOUNT_ID).get_ad_sets(fields=fields, params=params)
    return [_to_plain(a) for a in adsets]


@mcp.tool()
def list_ads(campaign_id: str | None = None) -> list[dict]:
    """Elenca le inserzioni (Ad) presenti nella sandbox."""
    fields = ["id", "name", "adset_id", "campaign_id", "status", "effective_status", "creative"]
    params = (
        {"filtering": [{"field": "campaign.id", "operator": "EQUAL", "value": campaign_id}]}
        if campaign_id
        else {}
    )
    ads = AdAccount(AD_ACCOUNT_ID).get_ads(fields=fields, params=params)
    return [_to_plain(ad) for ad in ads]


@mcp.tool()
def search_targeting_options(query: str, target_type: str = "adinterest") -> list[dict]:
    """Cerca opzioni di targeting disponibili (target_type: adinterest oppure adgeolocation)."""
    api = FacebookAdsApi.get_default_api()
    params = {
        "type": "adgeolocation" if target_type == "adgeolocation" else "adinterest",
        "q": query,
        "limit": 10,
    }
    response = api.call("GET", ("search",), params=params).json()
    return response.get("data", [])


@mcp.tool()
def create_paused_adset(
    campaign_id: str,
    name: str,
    daily_budget_cents: int = 500,
    country_code: str = "IT",
    optimization_goal: str = "LINK_CLICKS",
    billing_event: str = "IMPRESSIONS",
    dsa_beneficiary: str = "Marketing Lab Sandbox",
    dsa_payor: str = "Marketing Lab Sandbox",
    validate_only: bool = False,
) -> dict:
    """Crea un Ad Set in PAUSED dentro una campagna sandbox (o lo valida soltanto)."""
    params = {
        "name": name,
        "campaign_id": campaign_id,
        "daily_budget": daily_budget_cents,
        "billing_event": billing_event,
        "optimization_goal": optimization_goal,
        "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
        "targeting": {
            "geo_locations": {"countries": [country_code]},
            "age_min": 18,
            "age_max": 65,
        },
        "dsa_beneficiary": dsa_beneficiary,
        "dsa_payor": dsa_payor,
        "status": "PAUSED",
    }
    if validate_only:
        params["execution_options"] = ["validate_only"]
    adset = AdAccount(AD_ACCOUNT_ID).create_ad_set(fields=[], params=params)
    return {
        "adset_id": None if validate_only else adset.get_id(),
        "name": name,
        "validated_only": validate_only,
        "status": "PAUSED",
    }


if __name__ == "__main__":
    mcp.run()