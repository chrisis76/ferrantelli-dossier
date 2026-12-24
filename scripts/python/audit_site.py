#!/usr/bin/env python3
"""
audit_site.py — Utility CLI in Python 3 per l'audit automatico di ferrantelli-dossier.

Verifica:
1. Privacy-by-Design: assenza di chiamate a CDN esterne nei file HTML/CSS/JS.
2. OPSEC: assenza di link mailto:/tel: esposti in chiaro nei file HTML.
3. SEO & GEO: presenza di robots.txt, sitemap.xml, llms.txt e validità JSON-LD in index.html.
4. Integrità (opzionale --manifest): calcolo impronte SHA-256 dei file web principali.

Uso:
    python scripts/python/audit_site.py
    python scripts/python/audit_site.py --manifest
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

FORBIDDEN_CDN_PATTERN = re.compile(
    r"(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|unpkg\.com|cdn\.jsdelivr\.net|googletagmanager\.com|google-analytics\.com)",
    re.IGNORECASE,
)
OPSEC_PATTERN = re.compile(r"(mailto:|tel:)", re.IGNORECASE)
JSON_LD_PATTERN = re.compile(
    r'<script\s+type="application/ld\+json"\s*>(.*?)</script>',
    re.IGNORECASE | re.DOTALL,
)

REQUIRED_SEO_FILES = ["robots.txt", "sitemap.xml", "llms.txt"]


def iter_web_files(root: Path, extensions: tuple[str, ...]) -> list[Path]:
    files: list[Path] = []
    for path in root.rglob("*"):
        if not path.is_file():
            continue
        if any(part.startswith(".") for part in path.relative_to(root).parts):
            continue
        if path.suffix.lower() in extensions:
            files.append(path)
    return sorted(files)


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()


def check_cdn(root: Path) -> list[str]:
    issues: list[str] = []
    for file_path in iter_web_files(root, (".html", ".css", ".js")):
        rel_parts = file_path.relative_to(root).parts
        # Sandbox didattica di tracking separata dal sito principale 0-Tracker
        if len(rel_parts) >= 2 and rel_parts[0] == "apps" and rel_parts[1] == "marketing-lab":
            continue
        content = file_path.read_text(encoding="utf-8", errors="ignore")
        for match in FORBIDDEN_CDN_PATTERN.finditer(content):
            issues.append(f"{file_path.relative_to(root)}: riferimento esterno '{match.group(0)}'")
    return issues


def check_opsec(root: Path) -> list[str]:
    issues: list[str] = []
    for file_path in iter_web_files(root, (".html",)):
        content = file_path.read_text(encoding="utf-8", errors="ignore")
        for match in OPSEC_PATTERN.finditer(content):
            issues.append(f"{file_path.relative_to(root)}: trovato '{match.group(0)}' in chiaro")
    return issues


def check_seo_geo(root: Path) -> list[str]:
    issues: list[str] = []
    for rel in REQUIRED_SEO_FILES:
        if not (root / rel).is_file():
            issues.append(f"File SEO/GEO mancante in root: {rel}")

    index_file = root / "index.html"
    if not index_file.is_file():
        issues.append("index.html non trovato in root")
        return issues

    html = index_file.read_text(encoding="utf-8", errors="ignore")
    match = JSON_LD_PATTERN.search(html)
    if not match:
        issues.append("Blocco JSON-LD Schema.org non trovato in index.html")
    else:
        try:
            data = json.loads(match.group(1))
            if "@type" not in data:
                issues.append("JSON-LD valido ma privo di '@type'")
        except json.JSONDecodeError as exc:
            issues.append(f"JSON-LD non valido in index.html: {exc}")

    return issues


def print_manifest(root: Path) -> None:
    print("\n--- MANIFEST INTEGRITÀ SHA-256 ---")
    for file_path in iter_web_files(root, (".html", ".css", ".js")):
        rel = file_path.relative_to(root).as_posix()
        print(f"{sha256_file(file_path)}  {rel}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Audit automatico Privacy, OPSEC, SEO/GEO e SHA-256 per ferrantelli-dossier."
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=Path(__file__).resolve().parents[2],
        help="Cartella root del progetto (default: rilevata automaticamente).",
    )
    parser.add_argument(
        "--manifest",
        action="store_true",
        help="Stampa le impronte SHA-256 di tutti i file HTML, CSS e JS del progetto.",
    )
    args = parser.parse_args()
    root = args.root.resolve()

    checks = [
        ("Privacy / Zero CDN Esterne", check_cdn(root)),
        ("OPSEC / Contatti Protetti", check_opsec(root)),
        ("SEO Tecnico & GEO (JSON-LD + llms.txt)", check_seo_geo(root)),
    ]

    print(f"=== AUDIT FERRANTELLI-DOSSIER ({root.name}) ===")
    failed = False
    for label, issues in checks:
        if not issues:
            print(f"[PASS] {label}")
        else:
            failed = True
            print(f"[FAIL] {label}")
            for issue in issues:
                print(f"       - {issue}")

    if args.manifest:
        print_manifest(root)

    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
