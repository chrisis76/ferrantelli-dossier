"""
@file modulo-16-social-publishing-analytics/meta_debug_tokens.py
@module 16 - Social Publishing & Organic Analytics
@description Verifica validità, tipo, data di scadenza e permessi (scopes) dei token
             Meta presenti in x.env tramite /debug_token (usando APP_ID|APP_SECRET).
             Controlla anche la disponibilità alla pubblicazione su Facebook e Instagram.
             Nessun token viene mai stampato in chiaro.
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
ENV_PATH = BASE_DIR.parents[2] / "x.env"
load_dotenv(dotenv_path=ENV_PATH)

VER = os.getenv("META_GRAPH_API_VERSION", "v27.0")
APP_ID = (os.getenv("META_APP_ID") or "").strip()
APP_SECRET = (os.getenv("META_APP_SECRET") or "").strip()
PAGE_ID = (os.getenv("META_PAGE_ID") or "").strip()
IG_ID = (os.getenv("META_IG_USER_ID") or "").strip()

if not APP_ID or not APP_SECRET:
    raise RuntimeError("Mancano META_APP_ID o META_APP_SECRET in x.env")

APP_TOKEN = f"{APP_ID}|{APP_SECRET}"


def graph_get(path: str, params: dict) -> dict:
    url = f"https://graph.facebook.com/{VER}/{path}?{urllib.parse.urlencode(params)}"
    try:
        with urllib.request.urlopen(url, timeout=15) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = json.loads(exc.read().decode("utf-8"))
        return {"error": body.get("error", {})}


def fmt_ts(ts) -> str:
    if ts == 0:
        return "MAI (non scade)"
    if not ts:
        return "N/A"
    return datetime.fromtimestamp(ts, tz=timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M %Z")


def inspect_token(var_name: str) -> list[str]:
    tok = (os.getenv(var_name) or "").strip()
    print(f"\n=== {var_name} ===")
    if not tok:
        print("  Stato: VUOTO")
        return []
    res = graph_get("debug_token", {"input_token": tok, "access_token": APP_TOKEN})
    d = res.get("data")
    if not d:
        print("  Errore:", res.get("error"))
        return []
    is_valid = bool(d.get("is_valid"))
    scopes = sorted(d.get("scopes", []))
    print(f"  Valido:              {'SI ✓' if is_valid else 'NO ✗'}")
    print(f"  Tipo:                {d.get('type')}")
    print(f"  Scadenza token:      {fmt_ts(d.get('expires_at'))}")
    print(f"  Scadenza data_acc:   {fmt_ts(d.get('data_access_expires_at'))}")
    print(f"  Permessi ({len(scopes)}): {', '.join(scopes)}")
    if d.get("error"):
        print(f"  Dettaglio errore:    {d['error'].get('message')}")
    return scopes if is_valid else []


def main() -> None:
    inspect_token("META_USER_ACCESS_TOKEN")
    page_scopes = inspect_token("META_PAGE_ACCESS_TOKEN")
    inspect_token("META_ACCESS_TOKEN")

    print("\n=== CHECK PERMESSI DI PUBBLICAZIONE (su META_PAGE_ACCESS_TOKEN) ===")
    scope_set = set(page_scopes)
    checks = [
        ("Facebook — lettura Pagine", "pages_show_list"),
        ("Facebook — lettura engagement", "pages_read_engagement"),
        ("Facebook — pubblicazione post", "pages_manage_posts"),
        ("Facebook — insights organici", "read_insights"),
        ("Instagram — lettura base", "instagram_basic"),
        ("Instagram — pubblicazione post", "instagram_content_publish"),
        ("Instagram — insights organici", "instagram_manage_insights"),
    ]
    for label, scope in checks:
        mark = "OK ✓" if scope in scope_set else "MANCANTE ✗"
        print(f"  [{mark}] {label} ({scope})")

    page_tok = (os.getenv("META_PAGE_ACCESS_TOKEN") or "").strip()
    if page_tok and IG_ID:
        print("\n=== CHECK QUOTA PUBBLICAZIONE INSTAGRAM ===")
        q = graph_get(
            f"{IG_ID}/content_publishing_limit",
            {"fields": "config,quota_usage", "access_token": page_tok},
        )
        print(" ", json.dumps(q, ensure_ascii=False))

    if page_tok and PAGE_ID:
        print("\n=== CHECK LETTURA PAGINA FACEBOOK ===")
        p = graph_get(
            PAGE_ID,
            {"fields": "id,name,followers_count", "access_token": page_tok},
        )
        print(" ", json.dumps(p, ensure_ascii=False))


if __name__ == "__main__":
    main()
