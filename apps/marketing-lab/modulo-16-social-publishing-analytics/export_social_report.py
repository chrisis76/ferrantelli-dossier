"""
@file modulo-16-social-publishing-analytics/export_social_report.py
@module 16 - Social Publishing & Organic Analytics
@description Esporta lo snapshot dei post pubblicati e delle relative metriche
             organiche (Instagram Creator + Pagina Facebook Labradoors) in
             data/social_report.json per la dashboard HTML (index.html).
             Nessun token o segreto viene mai salvato nel JSON.
"""

import json
import os
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
JSON_OUT = DATA_DIR / "social_report.json"

ENV_PATH = BASE_DIR.parents[2] / "x.env"
load_dotenv(dotenv_path=ENV_PATH)

VER = os.getenv("META_GRAPH_API_VERSION", "v27.0")
PAGE_ID = (os.getenv("META_PAGE_ID") or "").strip()
PAGE_NAME = (os.getenv("META_PAGE_NAME") or "Labradoors").strip()
PAGE_TOKEN = (os.getenv("META_PAGE_ACCESS_TOKEN") or "").strip()
IG_ID = (os.getenv("META_IG_USER_ID") or "").strip()
IG_USERNAME = (os.getenv("META_IG_USERNAME") or "ferrantellichristian").strip()

if not PAGE_TOKEN or not PAGE_ID or not IG_ID:
    raise RuntimeError("Mancano META_PAGE_ACCESS_TOKEN, META_PAGE_ID o META_IG_USER_ID in x.env")


def graph_get(path: str, params: dict) -> dict:
    q = dict(params)
    q["access_token"] = PAGE_TOKEN
    url = f"https://graph.facebook.com/{VER}/{path}?{urllib.parse.urlencode(q)}"
    try:
        with urllib.request.urlopen(url, timeout=15) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = json.loads(exc.read().decode("utf-8"))
        return {"error": body.get("error", {})}


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    generated_at = datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")

    # 1. Instagram Reel più recente + Insights
    ig_media_res = graph_get(
        f"{IG_ID}/media",
        {
            "fields": "id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count",
            "limit": 5,
        },
    )
    ig_posts = []
    for item in ig_media_res.get("data", []):
        mid = item["id"]
        ins_res = graph_get(
            f"{mid}/insights",
            {"metric": "views,reach,likes,comments,shares,saved,total_interactions"},
        )
        metrics = {}
        for m in ins_res.get("data", []):
            vals = m.get("values") or []
            metrics[m["name"]] = vals[0].get("value", 0) if vals else 0
        reach = int(metrics.get("reach", 0))
        interactions = int(metrics.get("total_interactions", 0))
        ig_posts.append({
            "id": mid,
            "media_product_type": item.get("media_product_type"),
            "timestamp": item.get("timestamp"),
            "permalink": item.get("permalink"),
            "caption": item.get("caption"),
            "views": int(metrics.get("views", 0)),
            "reach": reach,
            "likes": int(metrics.get("likes", item.get("like_count", 0))),
            "comments": int(metrics.get("comments", item.get("comments_count", 0))),
            "shares": int(metrics.get("shares", 0)),
            "saved": int(metrics.get("saved", 0)),
            "total_interactions": interactions,
            "engagement_rate_pct": round((interactions / reach) * 100, 2) if reach > 0 else None,
        })

    # 2. Facebook Video/Reel più recenti (gestisce separatamente likes e comments per evitare #200)
    fb_vids_res = graph_get(
        f"{PAGE_ID}/videos",
        {
            "fields": "id,description,created_time,length,views,permalink_url",
            "limit": 5,
        },
    )
    fb_posts = []
    for v in fb_vids_res.get("data", []):
        vid = v.get("id")
        plink = v.get("permalink_url") or ""
        if plink.startswith("/"):
            plink = f"https://www.facebook.com{plink}"

        likes_res = graph_get(f"{vid}/likes", {"summary": "true"})
        likes_count = int(((likes_res.get("summary") or {}).get("total_count", 0)))

        comments_res = graph_get(f"{vid}/comments", {"summary": "true"})
        if "error" in comments_res:
            comments_count = None  # richiede pages_read_user_content
        else:
            comments_count = int(((comments_res.get("summary") or {}).get("total_count", 0)))

        plays_res = graph_get(f"{vid}/video_insights", {"metric": "fb_reels_total_plays"})
        plays_data = plays_res.get("data") or []
        reels_plays = (
            int((plays_data[0].get("values") or [{}])[0].get("value", 0))
            if plays_data
            else int(v.get("views", 0))
        )

        fb_posts.append({
            "id": vid,
            "created_time": v.get("created_time"),
            "length_sec": v.get("length"),
            "permalink": plink,
            "description": v.get("description"),
            "views": max(int(v.get("views", 0)), reels_plays),
            "likes": likes_count,
            "comments": comments_count,
        })

    latest_ig = ig_posts[0] if ig_posts else {}
    latest_fb = fb_posts[0] if fb_posts else {}

    payload = {
        "meta": {
            "title": "Statistiche Social Publishing & Organic Analytics (Modulo 16)",
            "generated_at": generated_at,
            "source": "static_json (export_social_report.py)",
            "graph_api_version": VER,
            "ig_username": IG_USERNAME,
            "fb_page_name": PAGE_NAME,
        },
        "summary": {
            "ig_views": int(latest_ig.get("views", 0)),
            "ig_reach": int(latest_ig.get("reach", 0)),
            "ig_interactions": int(latest_ig.get("total_interactions", 0)),
            "fb_views": int(latest_fb.get("views", 0)),
            "fb_likes": int(latest_fb.get("likes", 0)),
            "fb_comments": latest_fb.get("comments"),
            "total_views": int(latest_ig.get("views", 0)) + int(latest_fb.get("views", 0)),
        },
        "instagram": {
            "username": IG_USERNAME,
            "latest": latest_ig,
            "posts": ig_posts,
        },
        "facebook": {
            "page_name": PAGE_NAME,
            "page_id": PAGE_ID,
            "latest": latest_fb,
            "posts": fb_posts,
        },
    }

    JSON_OUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[OK] Report salvato in: {JSON_OUT}")
    print(
        f"[OK] IG latest views={payload['summary']['ig_views']} | "
        f"FB latest views={payload['summary']['fb_views']} | "
        f"Totale={payload['summary']['total_views']}"
    )


if __name__ == "__main__":
    main()
