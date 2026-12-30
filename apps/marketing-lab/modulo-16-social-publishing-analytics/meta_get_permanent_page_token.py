"""
@file modulo-16-social-publishing-analytics/meta_get_permanent_page_token.py
@module 16 - Social Publishing & Organic Analytics
@description Converte META_USER_ACCESS_TOKEN (short-lived) in un User Token a 60 giorni
             e ricava il META_PAGE_ACCESS_TOKEN permanente (senza scadenza) per la
             Pagina Facebook configurata in x.env (Labradoors), salvando entrambi
             in x.env senza stampare i token in chiaro.
"""

import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
ENV_PATH = BASE_DIR.parents[2] / "x.env"
load_dotenv(dotenv_path=ENV_PATH)

VER = os.getenv("META_GRAPH_API_VERSION", "v27.0")
APP_ID = (os.getenv("META_APP_ID") or "").strip()
APP_SECRET = (os.getenv("META_APP_SECRET") or "").strip()
USER_TOKEN = (os.getenv("META_USER_ACCESS_TOKEN") or "").strip()
TARGET_PAGE_ID = (os.getenv("META_PAGE_ID") or "540894953024301").strip()

if not APP_ID or not APP_SECRET or not USER_TOKEN:
    raise RuntimeError("Mancano META_APP_ID, META_APP_SECRET o META_USER_ACCESS_TOKEN in x.env")


def graph_get(path: str, params: dict) -> dict:
    url = f"https://graph.facebook.com/{VER}/{path}?{urllib.parse.urlencode(params)}"
    try:
        with urllib.request.urlopen(url, timeout=15) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = json.loads(exc.read().decode("utf-8"))
        err = body.get("error", {})
        raise RuntimeError(
            f"Errore Meta API ({err.get('code')}/{err.get('error_subcode')}): {err.get('message')}"
        ) from exc


def update_env_var(text: str, key: str, value: str) -> str:
    pattern = re.compile(rf"^{re.escape(key)}=.*$", re.MULTILINE)
    replacement = f"{key}={value}"
    if pattern.search(text):
        return pattern.sub(replacement, text, count=1)
    return text.rstrip("\r\n") + f"\n{replacement}\n"


def main() -> None:
    print("[1/3] Scambio META_USER_ACCESS_TOKEN -> User Token a 60 giorni (long-lived)...")
    exchange = graph_get(
        "oauth/access_token",
        {
            "grant_type": "fb_exchange_token",
            "client_id": APP_ID,
            "client_secret": APP_SECRET,
            "fb_exchange_token": USER_TOKEN,
        },
    )
    long_user_token = exchange.get("access_token")
    if not long_user_token:
        raise RuntimeError("Risposta Meta senza access_token nello scambio long-lived.")
    expires_in = exchange.get("expires_in")
    print(f"      OK — User Token a lunga durata ottenuto (expires_in={expires_in}s).")

    print(f"[2/3] Recupero Page Access Token permanente per Pagina ID {TARGET_PAGE_ID}...")
    accounts = graph_get(
        "me/accounts",
        {
            "fields": "id,name,access_token,instagram_business_account{id,username}",
            "access_token": long_user_token,
        },
    )
    pages = accounts.get("data", [])
    target = next((p for p in pages if p.get("id") == TARGET_PAGE_ID), None)
    if not target:
        available = ", ".join(f"{p.get('name')} ({p.get('id')})" for p in pages)
        raise RuntimeError(f"Pagina {TARGET_PAGE_ID} non trovata. Disponibili: {available}")

    perm_page_token = target.get("access_token")
    page_name = target.get("name", "")
    ig = target.get("instagram_business_account") or {}
    ig_id = ig.get("id", "")
    ig_username = ig.get("username", "")

    print(f"      OK — Trovata Pagina '{page_name}' (IG collegato: @{ig_username or '—'} / {ig_id or '—'}).")

    print("[3/3] Aggiornamento sicuro di x.env...")
    env_text = ENV_PATH.read_text(encoding="utf-8")
    env_text = update_env_var(env_text, "META_USER_ACCESS_TOKEN", long_user_token)
    env_text = update_env_var(env_text, "META_PAGE_NAME", page_name)
    env_text = update_env_var(env_text, "META_PAGE_ACCESS_TOKEN", perm_page_token)
    if ig_id:
        env_text = update_env_var(env_text, "META_IG_USER_ID", ig_id)
    if ig_username:
        env_text = update_env_var(env_text, "META_IG_USERNAME", ig_username)
    ENV_PATH.write_text(env_text, encoding="utf-8")

    print("[OK] x.env aggiornato! Esegui meta_debug_tokens.py per verificare scadenza e permessi.")


if __name__ == "__main__":
    main()
