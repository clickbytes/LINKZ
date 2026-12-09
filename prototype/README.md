# LINKZ v0.0.2 — offline research workbench

Open index.html from a cloned checkout in a modern browser. All UI is English. No server, credentials, LLM, checked-out submodule or network access required. The initial display is the completed discovery fixture. Reset or choose a scenario to begin at Publish; Step, Back, Play and Run to end replay deterministic phases.

## Workspaces
1. Network: six graph views, selectable Cells/Links/Tubes/records, zoom, accessible graph list and route inspector.
2. Cell & Link designer: add a Cell and topic/domain/zone, create a directed Link, edit local reaction/scope/priority/outcome and simulated Valve/grant/budget.
3. Tube lab: publish a custom synthetic Tube, choose kind, scope, epistemic fixture and lineage; inspect derived Tubes, canonical draft JSON, independent assessment axes and illustrative LAMB.
4. Governor: local reactions, secondary results, impacts, P4 fork proposals, review, simulated authorization and resources.
5. Knowledge & Zones: evidence roots, local assumptions and OR-of-AND support sets. Toggle retraction and independent alternative support in Network.
6. Timeline: causal events, actual parents, Knowledge Diff and JSON export of the current scenario/state.
7. Research plan: searchable expandable depth-six scope tree and task catalogue, explicit prerequisites, acceptance criteria, falsifiers and gates.
8. Benchmark lab: ten planned suites and synthetic counters, not performance results.
9. Visual atlas: eighteen local editable SVG diagrams.

Eight preset scenarios: discovery cascade, unverified hypothesis, shared roots, competing zones, false correlation, selective retraction, resource-limited network and revoked grant. Create additional Cells and Links, publish a Tube from a compatible output port and observe candidate discovery and per-target decisions. Unconfigured matching ports are suggestions, not granted delivery. A second wave routes derived local outcomes but does not execute further reactions.

The simulated history is recomputed from configuration and phase; no persistent shared store, general import/migration, real authority, production security, independent experiment, compiler or live integration is implemented. Local synthetic result text is predefined or edited by the user; no research computation takes place. Export is for inspection; configuration import is not implemented. Browser testing limits are in [validation](../docs/PROTOTYPE_VALIDATION.md).

```sh
node --test tests/simulation.test.cjs tests/workbench.smoke.test.cjs
python3 tools/check_plan.py
python3 tools/check_docs.py
```
