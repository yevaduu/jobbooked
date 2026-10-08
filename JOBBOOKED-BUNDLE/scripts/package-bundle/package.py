from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT.parent / "JOBBOOKED-BUNDLE.zip"
if OUT.exists(): OUT.unlink()
with zipfile.ZipFile(OUT, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for p in ROOT.rglob("*"):
        if p.is_file() and p.name != OUT.name:
            z.write(p, p.relative_to(ROOT.parent))
print(f"Created: {OUT}")
