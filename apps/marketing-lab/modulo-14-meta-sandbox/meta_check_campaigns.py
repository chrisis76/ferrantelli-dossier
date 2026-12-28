import os
from pathlib import Path
from dotenv import load_dotenv
from facebook_business.adobjects.adaccount import AdAccount
from facebook_business.api import FacebookAdsApi

env_path = Path(__file__).resolve().parents[3] / "x.env"
load_dotenv(dotenv_path=env_path)

access_token = os.getenv("META_ACCESS_TOKEN")
ad_account_id = os.getenv("META_AD_ACCOUNT_ID")

FacebookAdsApi.init(access_token=access_token)

fields = ["id", "name", "objective", "status", "effective_status"]
campaigns = AdAccount(ad_account_id).get_campaigns(fields=fields)

for c in campaigns:
    print(f"ID: {c['id']} | Nome: {c['name']} | Stato: {c['status']} | Effective: {c['effective_status']}")