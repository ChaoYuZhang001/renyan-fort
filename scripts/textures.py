"""Build versioned texture variants from the published source images."""
from hashlib import sha256
from io import BytesIO
import json
import re
from pathlib import Path
from PIL import Image

docs = Path(__file__).resolve().parents[1] / "docs"
out = docs / "textures"
out.mkdir(exist_ok=True)
manifest = json.loads((docs / "scene.json").read_text(encoding="utf-8"))
index = {}
tour = (docs / "tour.js").read_text(encoding="utf-8")
labels = {path: key for key, path in re.findall(r'(\w+): "(assets/[^"]+)"', tour)}
labels.update({path: key for key, path in re.findall(r'tx\.(\w+) = sceneTexture\("([^"]+)"', tour)})
for prefix, key in [("6edd", "gateArt"), ("b9aa", "gateRelief"), ("cf59", "sakyamuni22"), ("9657", "fresco22")]:
    labels[next(p for p in manifest["textures"] if f"-{prefix}" in p)] = key
for path in manifest["textures"]:
    with Image.open(docs / path) as source:
        entry = index[path] = {"high": [path, *source.size, manifest["sizes"][path]]}
        for name, limit in (("medium", 2048), ("low", 1024)):
            # Preserve more texels on atlases than on tiling surfaces.
            edge = limit if max(source.size) >= 2048 else limit // 2
            if max(source.size) <= edge:
                entry[name] = entry["high"]
                continue
            image = source.copy()
            image.thumbnail((edge, edge), Image.Resampling.LANCZOS)
            buf = BytesIO()
            # The PNG channels encode field and road masks, not photographs.
            if path.endswith(".png"):
                image.save(buf, "PNG", optimize=True)
                ext = "png"
            else:
                image.save(buf, "WEBP", quality=87, method=5)
                ext = "webp"
            raw = buf.getvalue()
            target = out / f"{sha256(raw).hexdigest()[:12]}.{ext}"
            target.write_bytes(raw)
            entry[name] = [target.relative_to(docs).as_posix(), *image.size, len(raw)]
        entry["label"] = labels[path]

(out / "index.json").write_text(json.dumps(index, indent=2) + "\n", encoding="utf-8", newline="\n")
for name in ["low", "medium", "high"]:
    rows = [row[name] for row in index.values()]
    print(name, sum(r[3] for r in rows), "bytes,", round(sum(r[1] * r[2] for r in rows) * 16 / 3 / 2**20, 1), "MiB (RGBA8 + mips)")
