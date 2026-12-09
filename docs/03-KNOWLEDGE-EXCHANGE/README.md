# 03 / Knowledge exchange

## Ports, Links and Valves
A port declares direction, accepted kinds, semantic version, scope and capability references. A Link connects one output and one input; it may be a registry subscription, routed logical channel or explicit manually approved connection. Its revision identifies endpoint and valve versions. Link states: candidate, active, suspended, revoked. A temporary link can expire; revocation blocks future transfers, not historical receipts. Compatibility requires direction, kind, schema compatibility and a scope mapping; matching words alone is not evidence.

![Link anatomy](../assets/diagrams/04-link-port-valve.svg)

Valve evaluation order: validate envelope and version → resolve identity and grants → check recipient and classification → type compatibility → scope/zone policy → deduplicate → rate/budget limit → deliver/quarantine/deny → receipt. Missing authorization fails closed. Candidate discovery can occur without an active link. A receiver may be authorized to inspect unverified knowledge but not adopt it. No imported code is executed.

## Tube protocol
![Tube anatomy](../assets/diagrams/05-tube-anatomy.svg)

The envelope is immutable; its identity and revision bind origin, typed payload, structured context (domain, units, frame, assumptions, restrictions), evidence references, uncertainty, lineage and requested intent. Suggested reactions are inert data. Delivery, assessments and authorization are separately versioned events/projections. A digest in production must be computed from a specified canonical serialization; no digest guarantee is claimed by this draft. Split, combine, compress or translate creates a derived Tube; record parents, mapping, losses and original references. Never silently upgrade epistemic status.

Initial kinds: observation, hypothesis, evidence, result, algorithm, constraint, question, challenge, retraction, synthesis, decision, capability. Prefer a small common envelope plus typed variants over unrelated protocols.

![Lifecycle](../assets/diagrams/06-tube-lifecycle.svg)

Independent axes: integrity (missing/available/digest verified); epistemic assessment (hypothesis/reported/checked/refuted); evidence independence (unknown/shared/disjoint recorded/assessed independent); applicability (unknown/applicable/restricted/incompatible); receipt (pending/received/failed/denied/quarantined); adoption (unreviewed/accepted/rejected/stale); authorization (not requested/pending/approved/denied/expired). Disjoint recorded roots alone do not prove independent methods or validity. Mathematical derivation may be checked without experimental replication. Shared-root evidence may be valid. A hypothesis may trigger exploratory work without being checked.

## Provenance and granularity
![Evidence lineage](../assets/diagrams/14-evidence-lineage.svg)

Track transitive source roots through actual derivation edges; unknown lineage stays unknown. Review method, data and tooling dependence separately. Use content-addressed references only where recipients have access. Start at the smallest sufficient context, G0 fact through G6 portfolio; escalate when target interpretation loses required conditions. Measure total context reconstruction, review and repair cost, not compression alone. No automatic universal confidence number.

## Exchange guarantees to research
At-least-once transport with idempotent receipts, explicit causal parents, version/sequence checks, bounded queues and fanout, backpressure and retry policy. Transactional outbox is a candidate, not an implementation. Duplicated or reordered events cannot silently repeat external actions. Local acceptance remains separate. See [v2 schemas](../../spec/v2/README.md) and [authority](../09-GOVERNANCE/README.md).
