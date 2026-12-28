# Copyright (c) Meta Platforms, Inc. and affiliates.
# All rights reserved.

import os
from pathlib import Path

from facebook_business.adobjects.abstractobject import AbstractObject
from facebook_business.adobjects.adaccount import AdAccount
from facebook_business.adobjects.campaign import Campaign
from facebook_business.api import FacebookAdsApi

# Carica le variabili da x.env nella root del repository
env_path = Path(__file__).resolve().parents[3] / "x.env"
if env_path.exists():
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))

access_token = os.environ["META_ACCESS_TOKEN"]
app_id = os.environ["META_APP_ID"]
ad_account_id = os.environ["META_AD_ACCOUNT_ID"]
campaign_name = os.environ.get("META_CAMPAIGN_NAME", "My Quickstart Campaign")

params = {}
FacebookAdsApi.init(access_token=access_token)


# Create an ad campaign with objective OUTCOME_TRAFFIC

fields = []
params = {
    "name": campaign_name,
    "objective": "OUTCOME_TRAFFIC",
    "status": "PAUSED",
    "special_ad_categories": [],
    "is_adset_budget_sharing_enabled": False,
}
campaign = AdAccount(ad_account_id).create_campaign(
    fields=fields,
    params=params,
)
campaign_id = campaign.get_id()

print("Your created campaign id is: " + campaign_id)
