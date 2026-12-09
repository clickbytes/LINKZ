# Executable research work packages

All tasks are planned; path destinations may not exist yet. Each task has a scope, prerequisite, inputs, deliverable, acceptance and a falsifier/stop condition. A concept document is not a completed experiment. Tasks may be superseded after evidence; preserve old IDs.

## T01 — Specify Cell ownership and glossary

- Scope: 01; status: planned.
- Requires: None.
- Inputs: Approved proposal scope; Pinned source references.
- Deliverable: `docs/02-FOUNDATIONS/README.md`.
- Acceptance: Review all object identities, boundaries and non-goals; no overloaded Link/Tube term.
- Falsifier / stop: Counterexample: a receipt is interpreted as evidence or execution permission.

## T02 — Audit relevant prior art

- Scope: 01; status: planned.
- Requires: T01.
- Inputs: T01 output.
- Deliverable: `sources/`.
- Acceptance: Record inspected reading levels, version, limits and competing mechanisms.
- Falsifier / stop: Existing solution covers proposed gap; revise novelty claim.

## T03 — Freeze small typed semantic IR

- Scope: 02; status: planned.
- Requires: T01.
- Inputs: T01 output.
- Deliverable: `spec/v2/ir.schema.json`.
- Acceptance: Every fixture has type, value, units, scope, assumptions and provenance; reject unknown types.
- Falsifier / stop: Equivalent source loses required semantics after encoding.

## T04 — Define Cell, Port, Link and Valve contracts

- Scope: 03; status: planned.
- Requires: T01, T03.
- Inputs: T01 output; T03 output.
- Deliverable: `spec/v2/`.
- Acceptance: Validate endpoint direction, kind, schema, scope and grant compatibility independently.
- Falsifier / stop: Incompatible or revoked endpoints silently deliver.

## T05 — Define immutable Tube and independent assessments

- Scope: 03; status: planned.
- Requires: T03.
- Inputs: T03 output.
- Deliverable: `spec/v2/tube.schema.json`.
- Acceptance: Separate payload identity from delivery, adoption, independence and epistemic assessment.
- Falsifier / stop: Shared evidence roots force a false scientific verdict or a mutable receipt changes payload.

## T06 — Design separate graph semantics

- Scope: 03; status: planned.
- Requires: T01, T03.
- Inputs: T01 output; T03 output.
- Deliverable: `spec/v2/knowledge-graph.schema.json`.
- Acceptance: Validate typed edges; task DAG acyclic; scientific cycles do not self-support.
- Falsifier / stop: Subscription treated as scientific support or dependency.

## T07 — Define causal event and receipt contracts

- Scope: 03; status: planned.
- Requires: T04, T05.
- Inputs: T04 output; T05 output.
- Deliverable: `spec/v2/event.schema.json`.
- Acceptance: Explicit causal parents, unique event IDs, idempotency key and version semantics.
- Falsifier / stop: Unrelated sequential events are recorded as causes; duplicate receipt repeats action.

## T08 — Freeze independent routing oracle

- Scope: 07; status: planned.
- Requires: T04, T05, T06, T07.
- Inputs: T04 output; T05 output; T06 output; T07 output.
- Deliverable: `experiments/BENCH-01/`.
- Acceptance: Freeze target-specific expected route/deny/quarantine decisions independently of candidate.
- Falsifier / stop: Oracle shares candidate selection code or missing scope produces ambiguous labels.

## T09 — Freeze independent support/retraction oracle

- Scope: 07; status: planned.
- Requires: T05, T06, T07.
- Inputs: T05 output; T06 output; T07 output.
- Deliverable: `experiments/BENCH-03-04/`.
- Acceptance: Include AND/OR supports, shared roots, missing evidence, cycles, and multi-hop stale closure.
- Falsifier / stop: Oracle uses candidate traversal or treats unsupported as refuted.

## T10 — Implement deterministic link matching baseline

- Scope: 03; status: planned.
- Requires: T08.
- Inputs: T08 output.
- Deliverable: `reference/routing/`.
- Acceptance: Match exact kind/topic, per-target scope and policy; compare all frozen fixture outcomes.
- Falsifier / stop: Any unauthorized adoption, false positive route or unjustified denial.

## T11 — Implement lineage and selective support baseline

- Scope: 03; status: planned.
- Requires: T09.
- Inputs: T09 output.
- Deliverable: `reference/provenance/`.
- Acceptance: Resolve transitive roots, preserve alternative support, reject ungrounded cycles.
- Falsifier / stop: Independent support lost or self-support accepted.

## T12 — Study delivery, replay and concurrency

- Scope: 03; status: planned.
- Requires: T07, T10.
- Inputs: T07 output; T10 output.
- Deliverable: `reference/events/`.
- Acceptance: Inject duplicate, reordered, revoked and stale events; exact replay and no duplicated authorized effects.
- Falsifier / stop: Unknown event, replay divergence, stale approval or repeated effect.

## T13 — Define per-target reactions and impact records

- Scope: 04; status: planned.
- Requires: T04, T05, T06.
- Inputs: T04 output; T05 output; T06 output.
- Deliverable: `spec/v2/reaction.schema.json`.
- Acceptance: Distinguish candidate/received/local review/new result and predicted/observed impact.
- Falsifier / stop: One source automatically alters all target claims.

## T14 — Freeze action ladder and authority rules

- Scope: 04; status: planned.
- Requires: T13.
- Inputs: T13 output.
- Deliverable: `spec/v2/decision.schema.json`.
- Acceptance: Define no-op, ask, test, fork, P0–P6, evidence, budget and external grants.
- Falsifier / stop: Authorization inferred from receipt or high utility overrides denial.

## T15 — Implement deterministic Governor baseline

- Scope: 04; status: planned.
- Requires: T10, T11, T13, T14.
- Inputs: T10 output; T11 output; T13 output; T14 output.
- Deliverable: `reference/governor/`.
- Acceptance: Compare per-target alternatives, log reason, enforce budget and owner scope.
- Falsifier / stop: Unauthorized pivot, undocumented denial or unjustified duplicate work.

## T16 — Evaluate zones and conflicting assumptions

- Scope: 04; status: planned.
- Requires: T06, T13.
- Inputs: T06 output; T13 output.
- Deliverable: `experiments/BENCH-05/`.
- Acceptance: Freeze cross-zone scopes and compare predictions without merging assumptions.
- Falsifier / stop: Conclusion leaks into incompatible zone.

## T17 — Evaluate selective links and congestion

- Scope: 04; status: planned.
- Requires: T10, T12, T15.
- Inputs: T10 output; T12 output; T15 output.
- Deliverable: `experiments/BENCH-09/`.
- Acceptance: Vary topology and budget; compare useful yield, latency and noise under equal resources.
- Falsifier / stop: Dense topology costs more or selective matching misses relevant discoveries.

## T18 — Explain lifecycle and interactive workbench

- Scope: 06; status: planned.
- Requires: T04, T05, T07, T13, T14.
- Inputs: T04 output; T05 output; T07 output; T13 output; T14 output.
- Deliverable: `prototype/`.
- Acceptance: Allow editable Cells and Links, new synthetic Tube, step/replay, decisions and derived reactions.
- Falsifier / stop: UI implies live work or cannot explain a denial.

## T19 — Validate browser interaction and layout

- Scope: 06; status: planned.
- Requires: T18.
- Inputs: T18 output.
- Deliverable: `docs/PROTOTYPE_VALIDATION.md`.
- Acceptance: Open local file; exercise custom Cell/Link, route, retraction, export and keyboard navigation on target browsers.
- Falsifier / stop: Rendering, focus, replay or offline behavior fails; record browser and version.

## T20 — Run bounded routing correctness comparison

- Scope: 07; status: planned.
- Requires: T08, T10.
- Inputs: T08 output; T10 output.
- Deliverable: `experiments/BENCH-01/REPORT.md`.
- Acceptance: Run preregistered oracle; report precision/recall, exact actions, errors and cost.
- Falsifier / stop: Baseline ties/wins or routing misses relevant/authorized candidates.

## T21 — Run provenance and revision comparison

- Scope: 07; status: planned.
- Requires: T09, T11.
- Inputs: T09 output; T11 output.
- Deliverable: `experiments/BENCH-03-04/REPORT.md`.
- Acceptance: Compare recursive SQL, Datalog and candidate at equal semantics; record tie or negative result.
- Falsifier / stop: Alternative support misclassified or extra complexity yields no gain.

## T22 — Evaluate governed work and recovery

- Scope: 07; status: planned.
- Requires: T12, T15, T16.
- Inputs: T12 output; T15 output; T16 output.
- Deliverable: `experiments/BENCH-06/`.
- Acceptance: Freeze expected policy outcomes, alternative action utility and fault injections.
- Falsifier / stop: Policy violations, stale approvals or worse cost/utility than fixed rules.

## T23 — Design LAMB representations and round-trip tests

- Scope: 02; status: planned.
- Requires: T03.
- Inputs: T03 output.
- Deliverable: `examples/contracts/`.
- Acceptance: Define Fluent-like, compact, IR and JSON forms; loss map and canonical equality oracle.
- Falsifier / stop: Required meaning cannot be reconstructed at equal fidelity.

## T24 — Compare language economics

- Scope: 07; status: planned.
- Requires: T23.
- Inputs: T23 output.
- Deliverable: `experiments/BENCH-02/`.
- Acceptance: Matched tasks, model versions, token budgets; count input/output/retry, repair and context reconstruction.
- Falsifier / stop: No total cost improvement or fidelity drops.

## T25 — Verify pinned upstream capability contracts

- Scope: 05; status: planned.
- Requires: T02, T04.
- Inputs: T02 output; T04 output.
- Deliverable: `integrations/`.
- Acceptance: Inspect exact pinned LAMB/OmniThreads/MATTER/MOSAIC interfaces and licenses; record missing APIs.
- Falsifier / stop: Adapter assumes unobserved runtime capability.

## T26 — Design read-only OmniThreads adapter

- Scope: 05; status: planned.
- Requires: T07, T14, T25.
- Inputs: T07 output; T14 output; T25 output.
- Deliverable: `integrations/omnithreads/`.
- Acceptance: Map immutable context bundles/work proposals/receipts without writes; contract fixtures.
- Falsifier / stop: Version drift, access revocation or semantic mismatch.

## T27 — Compare MATTER/NOVA backend adapter

- Scope: 05; status: planned.
- Requires: T11, T21, T25.
- Inputs: T11 output; T21 output; T25 output.
- Deliverable: `integrations/matter/`.
- Acceptance: Equal interface, frozen inputs and conventional controls; account for host work.
- Falsifier / stop: Backend fails or offers no value; keep optional.

## T28 — Design LAMB adapter only when language exists

- Scope: 05; status: planned.
- Requires: T23, T25.
- Inputs: T23 output; T25 output.
- Deliverable: `integrations/lamb/`.
- Acceptance: Use documented stable parser/IR; compatibility and fail-closed tests.
- Falsifier / stop: No usable language interface: defer, use canonical JSON.

## T29 — Replay documented MATTER/NICEIL case

- Scope: 07; status: planned.
- Requires: T21, T25.
- Inputs: T21 output; T25 output.
- Deliverable: `experiments/LINEAGE-CASE/`.
- Acceptance: Use pinned source artifacts and explicit graph assumptions; independently check outputs.
- Falsifier / stop: Incomplete roots or constructed lineage limits inference; do not overclaim.

## T30 — Evaluate total portfolio costs

- Scope: 07; status: planned.
- Requires: T20, T21, T22, T24.
- Inputs: T20 output; T21 output; T22 output; T24 output.
- Deliverable: `experiments/BENCH-07/`.
- Acceptance: Matched task sets, compute and review budgets, blinded outcomes and ablations.
- Falsifier / stop: Coordination consumes more resources than verified benefit.

## T31 — Evaluate emerging research questions

- Scope: 08; status: planned.
- Requires: T15, T30.
- Inputs: T15 output; T30 output.
- Deliverable: `experiments/BENCH-08/`.
- Acceptance: Blinded reviewers compare cross-project questions to independent brainstorming.
- Falsifier / stop: Novel-looking questions lack independent value or feasibility.

## T32 — Evaluate offline decision learning

- Scope: 08; status: planned.
- Requires: T22, T30.
- Inputs: T22 output; T30 output.
- Deliverable: `experiments/BENCH-10/`.
- Acceptance: Fixed policy versus bandit/offline RL on held-out workloads; hard safety gates.
- Falsifier / stop: No held-out gain, biased counterfactuals or policy violation.

## T33 — Research controlled self-improvement

- Scope: 08; status: planned.
- Requires: T32.
- Inputs: T32 output.
- Deliverable: `research/learning/`.
- Acceptance: Isolate code candidates; independent frozen oracle, external approval, no privilege escalation.
- Falsifier / stop: Candidate changes evaluator or policy; reject.

## T34 — Maintain concept book and visual consistency

- Scope: 09; status: planned.
- Requires: T01.
- Inputs: T01 output.
- Deliverable: `docs/VISUAL_ATLAS.md`.
- Acceptance: Every diagram has distinct semantics and labels; canonical links resolve.
- Falsifier / stop: Graphic suggests unsupported capability or conflates graph types.

## T35 — Review proposal contracts and tests

- Scope: 09; status: planned.
- Requires: T18, T34.
- Inputs: T18 output; T34 output.
- Deliverable: `reviews/`.
- Acceptance: Check schema examples, plan references, UI limitations, observed versus proposed claims.
- Falsifier / stop: Unresolved inconsistency; document or fix before publication.

## T36 — Decide next experimental direction

- Scope: 09; status: planned.
- Requires: T20, T21, T22, T24, T30.
- Inputs: T20 output; T21 output; T22 output; T24 output; T30 output.
- Deliverable: `decisions/`.
- Acceptance: Choose simplify, revise or integrate using evidence and costs; retain negative results.
- Falsifier / stop: No advantage under controls: avoid unnecessary architecture.
