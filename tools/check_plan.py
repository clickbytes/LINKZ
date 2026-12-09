"""Check scope tree, task DAG, gate DAG and embedded plan using stdlib."""
import json
from pathlib import Path
root = Path(__file__).resolve().parents[1]
p = json.loads((root / "research/graph.json").read_text())
nodes = {n["id"]: n for n in p["nodes"]}
assert len(nodes) == len(p["nodes"])
assert p["root"] in nodes and p["max_depth"] == 6
for n in nodes.values():
    seen, cur, depth = set(), n, 1
    while cur["parent"] is not None:
        assert cur["id"] not in seen
        seen.add(cur["id"])
        cur = nodes[cur["parent"]]
        depth += 1
    assert cur["id"] == p["root"]
    assert depth == n["depth"] <= p["max_depth"]
def dag(items):
    lookup = {x["id"]: x for x in items}
    assert len(lookup) == len(items)
    def visit(i, path):
        assert i in lookup and i not in path, "missing or cyclic dependency"
        for r in lookup[i]["requires"]:
            visit(r, path | {i})
    for i in lookup:
        visit(i, set())
    return lookup
tasks = dag(p["tasks"])
gates = dag(p["gates"])
for t in tasks.values():
    assert t["scope"] in nodes
    assert all(t[x] for x in ("inputs", "deliverable", "acceptance", "falsifier"))
for n in nodes.values():
    if "task_ref" in n:
        assert n["task_ref"] in tasks
embedded = (root / "prototype/plan-data.js").read_text().strip()
assert embedded.startswith("const LinkzPlan = ") and embedded.endswith(";")
assert json.loads(embedded[len("const LinkzPlan = "):-1]) == p
print(f"Plan: {len(nodes)} scope nodes; {len(tasks)} tasks; {len(gates)} gates; depth {max(n['depth'] for n in nodes.values())}; OK")
