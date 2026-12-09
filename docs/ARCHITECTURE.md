# Architecture — proposal v0.0.1

LINKZ owns laboratory-level routing, impact proposals, policy decisions and revision history. LAMB owns language semantics. OmniThreads owns work, code, knowledge references and execution/review contracts. Projects own their research claims, goals, evidence and merges. No upstream change is implicit in a LINKZ event.

## Layers
1. Registry: stable project IDs, repository and commit, manifest schema, capability grants, subscriptions, ownership and budgets.
2. Exchange: immutable Tube envelopes, content-addressed artifacts, explicit origin and derivation, export/import policy, version negotiation.
3. Semantic IR: typed subject/relation/object with context, units, frame, scope, uncertainty and provenance. Distinguish unknown, absent, inapplicable and contradictory; preserve exact source payload when translation loses information.
4. Governor: advisory discovery, impact ranking, skepticism and strategy; deterministic authorization and scheduling; signed/audited decisions in a future implementation.
5. Execution: adapter for OmniThreads or independent local runners; pin code, environment, protocol, input and verifier. Successful execution is not scientific correctness.
6. Read models: project graph, hypothesis/evidence graph, zones, decision history, work DAG, dashboard.

## Graph semantics
A project is a namespace, not a truth node. A claim revision is identified by (project, record, revision). Edges include depends_on, supports, contradicts, derives_from, tests, supersedes, candidate_link, applies_under and affects. Completion prerequisites must form a DAG. Scientific relations may have cycles; traversal uses visited sets and bounded work, not repeated votes. Track support alternatives separately from necessary dependencies: retracting one source only removes that support; it does not automatically make every descendant false.

## Tube lifecycle
Draft → published/unverified → checked within a stated scope → candidate routing → target-local applicability review → accepted for use or rejected → superseded/retracted. Publication does not imply acceptance. Independent replication needs disjoint known relevant evidence roots and methodological review, not merely different agents. Unknown roots imply unknown independence. Each transformation creates a derived Tube with source links. Merging never silently upgrades status. Split, compress and translate must preserve traceability; semantic equivalence is tested, not assumed.

## Knowledge Zones
Each zone has versioned assumptions, allowed evidence, access rights and local conclusions. Contradictions create alternative branches rather than global truth collapse. Cross-zone transfer requires scope and policy checks.

## Events and revision
Store immutable event IDs and causal parents. Idempotent receipts, sequence/version checks and bounded fanout prevent storms. Retraction traverses necessary dependency closure, re-evaluates alternative support, marks stale results and schedules review under budget. Record impact and reason. Replay deterministically reconstructs projections; never erase prior claims or external effects. For irreversible actions, use compensation and human review.

## First slice
A deterministic synthetic scenario: discovery from NOVA reaches MATTER, OmniThreads and LAMB; LAMB is a conditional pivot candidate. Unrelated projects stay untouched. Toggle applicability, replication and approval; retract the source; inspect resulting history. A second scenario adapts the recorded MATTER/NICEIL lineage case without treating its constructed graph as external scientific validation.

SQL graph tables and recursive CTEs are initial controls, not final architecture. Evaluate Datalog and MATTER behind the same interface. Event store, transport, LAMB grammar, security model and production deployment remain open. No global numeric confidence or automatic truth scores are assumed.
