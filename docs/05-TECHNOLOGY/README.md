# 05 / Technology and interoperability

![Semantic pipeline](../assets/diagrams/07-lamb-semantic-pipeline.svg)

LAMB is the preferred semantic representation, not a mandatory runtime. At the pinned revision it contains a README and license; no compiler or stable syntax was observed. Research a small typed IR with deterministic validation first. Multiple views: readable Fluent-style, compact agent view, canonical IR and JSON. Preserve source, units, scope, uncertainty, parents and losses through conversion. The draft notation is illustrative:

```csharp
Link NOVA.To(MATTER)
    .Accepts<Result<ExecutionModel>>()
    .Requires(Scope.Compatible)
    .Preserves(Provenance.Full)
    .Allows(Action.ProposeExperiment)
    .Denies(Action.DirectModification);

On.Receive<Result<ExecutionModel>>()
    .When(Context.Compatible)
    .Create<Experiment>()
    .Compare(Baseline.SQL, Baseline.Datalog)
    .Publish(Result.WithLimitations);
```

A deterministic validator checks structured types, scope and action contracts; a parser accepting an expression is not an authorization or verification of truth. Compare full round-trip fidelity and total input/output/retry tokens, repair and context reconstruction against JSON, code and natural language at equal capability.

![Dependencies](../assets/diagrams/15-integration-topology.svg)

OmniThreads: candidate work and review adapter; pinned snapshot documents .NET/P1 local task lifecycle and GitHub read-only access. MATTER: candidate contextual relations and lineage model; I-0033 tied ordinary graph reasoning. NOVA: nested dependency, not mandatory LINKZ backend. MOSAIC: candidate graph methodology. NICEIL and BABE: real research participants; no live links currently claimed. See [pinned registry](../../integrations/registry.json) and [dependency notes](../DEPENDENCIES.md). No upstream revisions changed in this iteration.

Start with in-memory and SQLite recursive query / Datalog baselines. Compare event store, graph models and MATTER only behind identical contracts and workload. Compatibility negotiation rejects unknown schema or capability. Read-only adapter first; grants and version pins precede any execution. Future adapters require independent tests, source inspection and authorization; no live adapter is shipped.

## Illustrative IR projection
The [structured IR example](../../examples/contracts/discovery-v2.ir.json) projects the same source, scope, payload and provenance as the draft Tube into a candidate semantic representation. This is a manually constructed fixture, not compiled LAMB or proof of round-trip equivalence. Future transformations must preserve context and explicitly report losses; BENCH-02 compares fidelity, token cost and repair against simpler alternatives.
