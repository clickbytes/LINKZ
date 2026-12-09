# LINKZ-Bench — comparative programme v0.0.2

**Planned, not run.** The offline workbench is not a benchmark. Freeze protocol, inputs, expected outcomes, model versions, token/compute/review budgets, stopping rules, metrics, sample size and analysis before running a candidate. Use independent oracles and blinded evaluation where possible; include negative and tied outcomes.

| Suite | Research question | Work packages | Measurement |
|---|---|---|---|
| BENCH-01 | Routing accuracy and false correlations | T08 T10 T20 | Exact recipient oracle; precision/recall, deny reasons, total cost |
| BENCH-02 | Semantic fidelity and LAMB economics | T23 T24 | Round-trip fidelity, total tokens and repair; matched tasks |
| BENCH-03 | Provenance and independent evidence | T09 T11 T21 | Transitive roots, shared/unknown lineage, method dependence |
| BENCH-04 | Recursive revision and alternative support | T09 T11 T21 | Exact affected records, support preserved, stale closure |
| BENCH-05 | Knowledge Zone isolation | T16 | Scoped contradictions and no unauthorized leakage |
| BENCH-06 | Governor decision quality and recovery | T12 T15 T22 | Frozen policy oracle, alternatives, costs, stale/revoked approvals |
| BENCH-07 | Portfolio cost and parallel work | T30 | Verified outcomes per matched total resource budget |
| BENCH-08 | Emergent research value | T31 | Blinded independent feasibility and utility assessment |
| BENCH-09 | Connectivity and scaling | T17 | Selective vs dense topology, throughput, saturation and missed links |
| BENCH-10 | Adaptive strategy | T32 T33 | Held-out utility, fixed baseline, safety constraints |

## Controls and ablations
A: independent agents. B: shared retrieval. C: graph + deterministic policy. D: same graph and policy with typed Tube IR. E: LAMB representation when available. Compare SQL recursive CTE, Datalog and optional MATTER behind the same semantics. Ablate provenance, local scope, reaction policy, granularity and Governor individually. Equalize task set, evidence access, LLM and tools, total tokens including retrieval/retries, compute, human review and wall time. Compare selective and dense networks with held-out domains.

Routing: precision TP/(TP+FP) and recall TP/(TP+FN), report zero denominator handling and per-class errors. Revision: exact stale set, retained independent support, time and memory. Utility: independently judged useful outcomes and costs; no arbitrary universal truth score. Treat zero unauthorized external actions as a hard design requirement, not a compensable reward. Set effect threshold, uncertainty method and test size before runs; report failures and opportunity cost. A tie may justify simplification.

## Real recorded case
[MATTER I-0033](https://github.com/clickbytes/MATTER/blob/085534e86d0b36ae0a66dfe65c97a07ce590c74b/iterations/I-0033.md) used NICEIL commit 855b681e4534351634962480db4592c4d51eea2a. In the constructed graph, 56/66 pairs shared a root; five of six agreements were not independent. SQL and Datalog-style controls tied the relational core. Root assignments and graph structure were case assumptions; missing fit history limits independence claims. LINKZ's synthetic analogue is not a reproduction of those data and has not triggered actual downstream work.

## Adaptive research
Fixed policy first. Compare offline replay, contextual bandit and constrained RL on held-out workloads, account for unobserved counterfactuals and delayed credit. Freeze independent reward and safety oracle. No real training in v0.0.2.
