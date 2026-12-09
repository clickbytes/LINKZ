"""Check authored Markdown relative links, SVG XML and workbench IDs; stdlib only."""
from pathlib import Path
import re
import subprocess
import xml.etree.ElementTree as ET
from urllib.parse import unquote
root = Path(__file__).resolve().parents[1]
try:
    paths = [root / p for p in subprocess.check_output(
        ["git", "-C", str(root), "ls-files"], text=True).splitlines()]
except (OSError, subprocess.CalledProcessError):
    paths = list(root.rglob("*"))
paths = [p for p in paths if p.is_file() and p.relative_to(root).parts[0] not in ("vendor", ".git")]
links = 0
for path in paths:
    if path.suffix != ".md":
        continue
    body = re.sub(r"```[\s\S]*?```", "", path.read_text(encoding="utf-8"))
    for ref in re.findall(r"\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)", body):
        if re.match(r"^(https?:|mailto:|#)", ref):
            continue
        target = unquote(ref.split("#")[0])
        if target:
            links += 1
            assert (path.parent / target).exists(), (str(path.relative_to(root)), target)
svgs = [p for p in paths if p.suffix == ".svg"]
ns = "{http://www.w3.org/2000/svg}"
for path in svgs:
    svg = ET.parse(path).getroot()
    assert svg.tag == ns + "svg" and svg.get("viewBox"), path
    assert svg.find(ns + "title") is not None and svg.find(ns + "desc") is not None, path
atlas = list((root / "docs/assets/diagrams").glob("*.svg"))
assert len(atlas) == 18
html = (root / "prototype/index.html").read_text(encoding="utf-8")
app = (root / "prototype/app.js").read_text(encoding="utf-8")
ids = re.findall(r'\bid="([^"]+)"', html)
assert len(ids) == len(set(ids)), "duplicate HTML id"
bindings = re.findall(r'\$\("([^"]+)"\)', app)
bindings += re.findall(r'(?<![\w.])(?:text|clear|options|val|checked)\("([^"]+)"', app)
assert set(bindings) <= set(ids), set(bindings) - set(ids)
print(f"Docs: {links} relative links; {len(svgs)} SVGs; {len(ids)} HTML IDs; OK")
