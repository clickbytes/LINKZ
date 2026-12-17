# LINKZ — Linked Intelligence & Knowledge Zones

**v0.0.2 · Hypothetical research proposal · Independent projects. Shared knowledge. Coordinated evolution.**

What if a discovery in one AI research project could trigger independent investigations in three others, expose a limitation in the original result, and justify an alternative research direction in one? LINKZ studies whether a laboratory can coordinate the evolution of its projects through scoped, typed, evidence-linked knowledge exchange rather than isolated agents or shared text alone.

![LINKZ laboratory overview](docs/assets/diagrams/01-laboratory-overview.svg)

## A discovery becomes a research reaction

A **Research Cell** is an independent project with its own charter, claims, experiments and authority. Typed **Ports** expose needs and capabilities. A versioned **Link** connects compatible ports. A **Tube** carries immutable knowledge; a **Valve** enforces the exchange policy. A receiving cell may reject, quarantine, investigate or adopt a scoped claim locally. The Governor proposes cross-project actions; the Arbiter and owners enforce permissions. New experiments produce further Tubes. A pivot is a conditional, reviewed change, not a side effect of delivery.

![Second-order discovery cascade](docs/assets/diagrams/10-discovery-cascade.svg)

## Knowledge can be revised

A retraction is an event, never deletion. Claims depending on withdrawn support must be reassessed; independent alternative support remains. A shared evidence root does not imply invalid evidence, but must not be counted as independent replication.

![Selective revision](docs/assets/diagrams/13-scientific-rollback.svg)

## Read the proposal

| Reading path | Chapter |
|---|---|
| Start | [Concept book](docs/00-START-HERE.md) · [Visual atlas: 18 diagrams](docs/VISUAL_ATLAS.md) |
| Foundations | [Vision](docs/01-VISION/README.md) · [Research Cells and graph semantics](docs/02-FOUNDATIONS/README.md) |
| Exchange | [Ports, Links, Tubes, Valves, provenance](docs/03-KNOWLEDGE-EXCHANGE/README.md) |
| Intelligence | [Governor, reactions, impact, pivots, revision](docs/04-INTELLIGENCE/README.md) |
| Technology | [LAMB, IR, OmniThreads, MATTER and alternatives](docs/05-TECHNOLOGY/README.md) |
| Scenarios | [Worked cases](docs/06-SCENARIOS/README.md) |
| Research | [Hypotheses](HYPOTHESIS.md) · [LINKZ-Bench](research/BENCHMARKS.md) · [Open questions](OPEN_QUESTIONS.md) |
| Workbench | [Offline demonstrator](prototype/README.md) · [Design](docs/08-DEMONSTRATOR/README.md) |
| Governance | [Authority and failure recovery](docs/09-GOVERNANCE/README.md) |
| Roadmap | [Depth-six plan](research/PLAN_GRAPH.md) · [Canonical graph](research/graph.json) |

## Run the offline concept workbench

```sh
git clone https://github.com/clickbytes/LINKZ.git
cd LINKZ
# Open prototype/index.html in a modern browser.
node --test tests/simulation.test.cjs tests/workbench.smoke.test.cjs
python3 tools/check_plan.py
python3 tools/check_docs.py
```

No network, LLM, server, credentials or checked-out submodules are required by the workbench. The GitHub file viewer does not run HTML. [Submodules and registry](docs/DEPENDENCIES.md) pin LAMB, OmniThreads and MATTER; NOVA is nested under MATTER. Other projects are independent participants or references.

## Status and limits

This is a conceptual proposal and synthetic demonstrator, not an autonomous laboratory, compiler, production policy engine or scientific result. LAMB syntax is illustrative. Live adapters, scientific validity, comparative advantage and adaptive learning remain untested. The visual atlas and simulation represent proposed mechanisms, not observed capabilities. [Validation](docs/PROTOTYPE_VALIDATION.md) records bounded checks and gaps. No novelty, performance or generality claim is made.

See [AGENTS.md](AGENTS.md) for research discipline. Negative and tied results are valuable.

## Licence

Public domain. Everything written for this project (text, data and code) is dedicated to the public domain under [CC0 1.0](LICENSE): no rights are claimed, and anyone may copy, change and use it for any purpose without asking. Third-party material keeps its own licence; it is listed in [`CREDITS.md`](CREDITS.md) and marked file by file in [`REUSE.toml`](REUSE.toml).

If you think I deserve a contribution, please put my name somewhere in credits list. That should warm my heart <3

## Cross-programme research checkpoint

[Material Time — current research handoff](docs/material-time.md): scoped findings, limitations, local next steps and upstream revision.
