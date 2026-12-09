"""Check proposal plan shape and prerequisite graph using standard library."""
import json
from pathlib import Path
p = json.loads((Path(__file__).resolve().parents[1] / "research/graph.json").read_text())
nodes = {n["id"]: n for n in p["nodes"]}
assert len(nodes) == len(p["nodes"])
assert p["root"] in nodes
assert p["max_depth"] == 6
for n in nodes.values():
    seen, cur, depth = set(), n, 1
    while cur["parent"] is not None:
        assert cur["id"] not in seen
        seen.add(cur["id"])
        cur = nodes[cur["parent"]]
        depth += 1
    assert cur["id"] == p["root"]
    assert depth == n["depth"] <= p["max_depth"]
gates = {g["id"]:g for g in p["gates"]}
assert len(gates) == len(p["gates"])
def check(g, path):
    assert g not in path, "gate dependency cycle"
    for r in gates[g]["requires"]:
        check(r, path | {g})
for g in gates:
    check(g, set())
print(f"Plan: {len(nodes)} nodes; maximum depth {max(n['depth'] for n in nodes.values())}; {len(gates)} gates; OK")
