"""Buat satu ZIP per template dengan index.html langsung di akar arsip."""

import argparse
import re
import subprocess
from io import BytesIO
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
DOWNLOADS = ROOT / "downloads"
GALLERY = "https://endyardhie.github.io/Biolink-Web/"


def package(folder, files):
    entries = sorted(path for path in files if path.startswith(folder + "/"))
    for required in ("index.html", "README.md", "LICENSE"):
        if f"{folder}/{required}" not in entries:
            raise SystemExit(f"File belum masuk Git: {folder}/{required}")

    buffer = BytesIO()
    with ZipFile(buffer, "w") as archive:
        for path in entries:
            source = ROOT / path
            if source.is_symlink() or not source.resolve().is_relative_to(ROOT / folder):
                raise SystemExit(f"Tautan di luar template: {path}")
            name = source.relative_to(ROOT / folder).as_posix()
            data = source.read_bytes()
            if name == "README.md":
                data = data.replace(b"](../README.md)", f"]({GALLERY})".encode())

            # Metadata tetap agar ZIP tidak berubah hanya karena waktu checkout.
            entry = ZipInfo(name)
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    return buffer.getvalue()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Periksa tanpa menulis ZIP")
    args = parser.parse_args()
    tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT)
    files = set(tracked.decode().split("\0"))
    folders = sorted(p.split("/")[0] for p in files if re.fullmatch(r"[a-z0-9-]+/index.html", p))
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    links = re.findall(r'href="downloads/([a-z0-9-]+)\.zip"', html)
    if not folders or sorted(links) != folders:
        raise SystemExit("Periksa tautan ZIP galeri dan pastikan semua template sudah masuk Git.")

    if not args.check:
        DOWNLOADS.mkdir(exist_ok=True)
    for folder in folders:
        target = DOWNLOADS / f"{folder}.zip"
        data = package(folder, files)
        if not target.exists() or target.read_bytes() != data:
            if args.check:
                raise SystemExit(f"Perbarui {target.name}")
            target.write_bytes(data)

    stale = {p.stem for p in DOWNLOADS.glob("*.zip")} - set(folders)
    if stale:
        raise SystemExit(f"Periksa arsip tanpa template: {sorted(stale)}")
    print(f"{len(folders)} arsip ZIP sesuai dengan template.")


if __name__ == "__main__":
    main()
