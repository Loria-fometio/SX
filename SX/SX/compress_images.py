from pathlib import Path
from PIL import Image

folder = Path("stategix/public/images/seminars")
backup = Path.home() / "SX-seminar-images-backup"

if not folder.is_dir():
    raise SystemExit(f"Image folder not found: {folder.resolve()}")

backup.mkdir(parents=True, exist_ok=True)

files = [
    p for p in folder.iterdir()
    if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg"}
]

print(f"Found {len(files)} JPEG images.")

for path in files:
    backup_path = backup / path.name

    if not backup_path.exists():
        backup_path.write_bytes(path.read_bytes())

    with Image.open(path) as image:
        image = image.convert("RGB")
        image.save(path, "JPEG", quality=82, optimize=True)

    print(f"Processed: {path.name}")

print(f"\nOriginal photos backed up to: {backup}")
