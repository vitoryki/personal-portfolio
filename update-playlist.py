import json
from pathlib import Path

folder = Path(__file__).parent / "music"

files = sorted(
    (p.name for p in folder.iterdir() if p.suffix.lower() == ".mp3"),
    key=str.lower
)

(folder / "playlist.json").write_text(
    json.dumps(files, ensure_ascii=False, indent=2),
    encoding="utf-8"
)

print(len(files), "songs")