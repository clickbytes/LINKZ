# LAMB integration — hypothetical interface

LAMB's inspected main revision contains only a README and license. No syntax, compiler, runtime or interoperability is asserted. The following Fluent-style expressions are illustrative, not executable LAMB.

```csharp
Tube<Discovery> result = Research(NOVA).Result("R042").Package();
Governor.Propose(result)
    .To(MATTER, OmniThreads, LAMB)
    .Require(IndependentEvidence, TargetScope);
Pivot(LAMB).Require(IndependentReview, ExternalAuthorization);
```

Proposed common semantics: Claim<T>, Hypothesis<T>, Assumption<T>, Observation<T>, Evidence<T>, Experiment<T>, Result<T>, Tube<T>, Dependency<T>, Scope<T>, Uncertainty<T>, Impact<T>, Decision<T>. Prefer small generic primitives; introduce specialized types only when they demonstrate value. A type is not evidence that a claim is true.

Layered views: human-readable Fluent expressions; compact agent-oriented representation; canonical semantic IR; wire JSON. The IR must be stable enough for deterministic validation, canonical ordering, version negotiation and loss accounting. It must not be coupled to speculative syntax. Scope includes units, reference frames, workload and version restrictions. Contract preconditions and postconditions are checked by trusted code outside the model. Imported executable content is not run.

Compare equivalent tasks in natural language, JSON, conventional code and candidate LAMB views; count input/output/retry tokens, semantic errors, invalid operations, reconstruction and repair time at matched fidelity. Benchmark parser and verifier independently. Explore granularity G0 parameter through G6 portfolio, escalating only when required context is missing. A Tube may contain references rather than full evidence, but recipients must have access to immutable originals.

Prototype: display an illustrative expression and JSON payload, never advertise a compiler. Future adapter must negotiate schema version and fail closed on unknown semantics.
