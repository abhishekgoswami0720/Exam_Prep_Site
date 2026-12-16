"""Build each subject's single-file site.

Each subject folder (dld/, ml/, ...) has a src/ folder with numbered parts.
They are joined in name order into <subject>/index.html.

Usage:  python build.py          (builds every subject)
        python build.py ml       (builds one subject)
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def build(subject: Path) -> None:
    parts = sorted(p for p in (subject / "src").iterdir() if p.suffix in (".html", ".js"))
    html = "".join(p.read_text(encoding="utf-8") for p in parts)
    (subject / "index.html").write_bytes(html.encode("utf-8"))
    print(f"built {subject.name}/index.html ({len(html):,} bytes from {len(parts)} parts)")


if __name__ == "__main__":
    names = sys.argv[1:] or [p.name for p in ROOT.iterdir() if (p / "src").is_dir()]
    for n in sorted(names):
        build(ROOT / n)
