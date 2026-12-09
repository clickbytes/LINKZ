# LINKZ — Linked Intelligence & Knowledge Zones

**Hypothetical research proposal · v0.0.1 · not a working autonomous laboratory**

What if the unit of AI-assisted research were not an agent or a repository, but an interconnected laboratory? A discovery in one project could trigger validation in three others and, after independent review and authorization, justify an alternative direction in one. LINKZ proposes an evidence-driven governance layer that coordinates this process without equating information exchange with scientific proof.

![LINKZ conceptual architecture](docs/assets/architecture.svg)

## Explore

- [Falsifiable research hypotheses](HYPOTHESIS.md)
- [Architecture and knowledge semantics](docs/ARCHITECTURE.md)
- [LAMB contracts and typed IR](docs/LAMB_INTEGRATION.md)
- [Governor, policies and threats](docs/GOVERNOR.md)
- [Dependency topology and integration boundaries](docs/DEPENDENCIES.md)
- [Research plan graph (maximum six levels)](research/PLAN_GRAPH.md) and [machine-readable graph](research/graph.json)
- [Benchmark programme and real lineage case](research/BENCHMARKS.md)
- [Offline interactive concept demonstrator](prototype/index.html) — download/clone, then open locally; GitHub's file viewer is not an application host.
- [Open questions](OPEN_QUESTIONS.md) and [agent handoff](AGENTS.md)

## The idea

A **Tube** is an immutable, versioned reference to scoped knowledge, supporting or contradicting evidence, provenance, uncertainty and applicability requirements. The **Governor** routes candidates, proposes bounded work, requests validation, and tracks consequences. **Knowledge Zones** isolate competing assumptions and access domains. A deterministic policy layer enforces authorization; the LLM is advisory, never the source of scientific truth or permissions. A retraction marks dependent work for reassessment; it does not erase history or invalidate independent evidence.

LAMB is the preferred semantic language, OmniThreads a candidate execution and review substrate, MATTER an optional contextual relational backend, and MOSAIC a graph methodology reference. The canonical IR remains independently testable. Dependencies are pinned research snapshots, not proof that interfaces already interoperate.

## Run locally

```sh
git clone https://github.com/clickbytes/LINKZ.git
cd LINKZ
# Open prototype/index.html directly in a modern browser.
# No submodule checkout, LLM, account, server or network is required for the simulation.
node --test tests/simulation.test.cjs
python3 tools/check_plan.py
# Optional dependency snapshots:
git submodule update --init --recursive
```

## Boundaries

The prototype uses synthetic data and a deterministic simulation. No live agent, remote write, LAMB compiler, scientific inference engine or trained policy is provided. No performance, novelty or scientific superiority is claimed. A simpler graph or database may be sufficient. Upstream projects remain independent and unchanged. All research conclusions are open.

This proposal adapts the principles of [research-boilerplate](https://github.com/clickbytes/research-boilerplate) and [MOSAIC GRP](https://github.com/clickbytes/MOSAIC/tree/main/framework); it is not a drop-in implementation of either framework.

## Licence

Public domain. Everything written for this project (text, data and code) is dedicated to the public domain under [CC0 1.0](LICENSE): no rights are claimed, and anyone may copy, change and use it for any purpose without asking. Third-party material keeps its own licence; it is listed in [`CREDITS.md`](CREDITS.md) and marked file by file in [`REUSE.toml`](REUSE.toml).

If you think I deserve a contribution, please put my name somewhere in credits list. That should warm my heart <3
