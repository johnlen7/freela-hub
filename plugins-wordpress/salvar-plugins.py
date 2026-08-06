import os
import time
import argparse
from pathlib import Path

import requests

API = "https://api.wordpress.org/plugins/info/1.2/"
UA = "Mozilla/5.0 (WPPluginDownloader/1.0)"

def read_slugs(path: Path) -> list[str]:
    slugs = []
    for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
        s = line.strip()
        if not s or s.startswith("#"):
            continue
        slugs.append(s)
    # remove duplicados preservando ordem
    seen = set()
    out = []
    for s in slugs:
        if s not in seen:
            seen.add(s)
            out.append(s)
    return out

def plugin_info(slug: str) -> dict:
    params = {"action": "plugin_information", "slug": slug}
    r = requests.get(API, params=params, headers={"User-Agent": UA}, timeout=60)
    r.raise_for_status()
    data = r.json()
    if isinstance(data, dict) and data.get("error"):
        raise RuntimeError(data["error"])
    return data

def download(url: str, dest: Path):
    dest.parent.mkdir(parents=True, exist_ok=True)
    with requests.get(url, stream=True, headers={"User-Agent": UA}, timeout=120) as r:
        r.raise_for_status()
        with open(dest, "wb") as f:
            for chunk in r.iter_content(chunk_size=1024 * 256):
                if chunk:
                    f.write(chunk)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--slugs", required=True, help="Arquivo .txt com slugs (1 por linha)")
    ap.add_argument("--out", default=str(Path.home() / "plugins_wp_oficiais"), help="Pasta destino")
    ap.add_argument("--sleep", type=float, default=0.5, help="Pausa entre downloads (segundos)")
    args = ap.parse_args()

    slugs_file = Path(args.slugs).expanduser().resolve()
    out_dir = Path(args.out).expanduser().resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    slugs = read_slugs(slugs_file)
    if not slugs:
        raise SystemExit("Arquivo de slugs vazio.")

    print(f"Destino: {out_dir}")
    print(f"Plugins: {len(slugs)}\n")

    for i, slug in enumerate(slugs, 1):
        try:
            info = plugin_info(slug)
            name = info.get("name", slug)
            version = info.get("version", "unknown")
            url = info.get("download_link")
            if not url:
                print(f"[{i}/{len(slugs)}] {slug}: sem link de download (pulando)")
                continue

            zip_name = f"{slug}-{version}.zip"
            dest = out_dir / zip_name

            if dest.exists():
                print(f"[{i}/{len(slugs)}] {slug}: já existe ({zip_name})")
            else:
                print(f"[{i}/{len(slugs)}] Baixando {slug} ({version}) - {name}")
                download(url, dest)
                print(f"   OK -> {dest}")

        except Exception as e:
            print(f"[{i}/{len(slugs)}] ERRO {slug}: {e}")

        time.sleep(args.sleep)

    print("\nFinalizado.")

if __name__ == "__main__":
    main()
