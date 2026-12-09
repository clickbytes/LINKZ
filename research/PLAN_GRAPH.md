# LINKZ v0.0.2 research plan

241 scope nodes, 36 executable research work packages, maximum depth six (root=1), nine programme gates. Tasks are planned; the concept delivery is not proof of completion of research tasks. Existing scope IDs are preserved. Cross-tree work prerequisites are a separate DAG; scientific feedback may cycle. The machine-readable source is [graph.json](graph.json).

![Research roadmap](../docs/assets/diagrams/17-research-roadmap.svg)

## Programme gates

```mermaid
flowchart TD
    G00["G00 Approve proposal scope"]
    G01["G01 Repository and specifications"]
    G02["G02 Prototype contracts and simulation"]
    G03["G03 Offline demonstrator and fixture tests"]
    G04["G04 Proposal review and publication"]
    G05["G05 Read-only executable integrations"]
    G06["G06 Preregister comparative experiments"]
    G07["G07 Run controlled experiments"]
    G08["G08 Adaptive governance research"]
    G00 --> G01
    G01 --> G02
    G02 --> G03
    G03 --> G04
    G04 --> G05
    G04 --> G06
    G05 --> G07
    G06 --> G07
    G07 --> G08
```

## Work prerequisites

See [task catalogue](TASKS.md) for all deliverables, criteria and falsifiers. The following graph shows executable dependencies, not scientific proof.

```mermaid
flowchart TD
    T01["T01 Specify Cell ownership and glossary"]
    T02["T02 Audit relevant prior art"]
    T03["T03 Freeze small typed semantic IR"]
    T04["T04 Define Cell, Port, Link and Valve contracts"]
    T05["T05 Define immutable Tube and independent assessments"]
    T06["T06 Design separate graph semantics"]
    T07["T07 Define causal event and receipt contracts"]
    T08["T08 Freeze independent routing oracle"]
    T09["T09 Freeze independent support/retraction oracle"]
    T10["T10 Implement deterministic link matching baseline"]
    T11["T11 Implement lineage and selective support baseline"]
    T12["T12 Study delivery, replay and concurrency"]
    T13["T13 Define per-target reactions and impact records"]
    T14["T14 Freeze action ladder and authority rules"]
    T15["T15 Implement deterministic Governor baseline"]
    T16["T16 Evaluate zones and conflicting assumptions"]
    T17["T17 Evaluate selective links and congestion"]
    T18["T18 Explain lifecycle and interactive workbench"]
    T19["T19 Validate browser interaction and layout"]
    T20["T20 Run bounded routing correctness comparison"]
    T21["T21 Run provenance and revision comparison"]
    T22["T22 Evaluate governed work and recovery"]
    T23["T23 Design LAMB representations and round-trip tests"]
    T24["T24 Compare language economics"]
    T25["T25 Verify pinned upstream capability contracts"]
    T26["T26 Design read-only OmniThreads adapter"]
    T27["T27 Compare MATTER/NOVA backend adapter"]
    T28["T28 Design LAMB adapter only when language exists"]
    T29["T29 Replay documented MATTER/NICEIL case"]
    T30["T30 Evaluate total portfolio costs"]
    T31["T31 Evaluate emerging research questions"]
    T32["T32 Evaluate offline decision learning"]
    T33["T33 Research controlled self-improvement"]
    T34["T34 Maintain concept book and visual consistency"]
    T35["T35 Review proposal contracts and tests"]
    T36["T36 Decide next experimental direction"]
    T01 --> T02
    T01 --> T03
    T01 --> T04
    T03 --> T04
    T03 --> T05
    T01 --> T06
    T03 --> T06
    T04 --> T07
    T05 --> T07
    T04 --> T08
    T05 --> T08
    T06 --> T08
    T07 --> T08
    T05 --> T09
    T06 --> T09
    T07 --> T09
    T08 --> T10
    T09 --> T11
    T07 --> T12
    T10 --> T12
    T04 --> T13
    T05 --> T13
    T06 --> T13
    T13 --> T14
    T10 --> T15
    T11 --> T15
    T13 --> T15
    T14 --> T15
    T06 --> T16
    T13 --> T16
    T10 --> T17
    T12 --> T17
    T15 --> T17
    T04 --> T18
    T05 --> T18
    T07 --> T18
    T13 --> T18
    T14 --> T18
    T18 --> T19
    T08 --> T20
    T10 --> T20
    T09 --> T21
    T11 --> T21
    T12 --> T22
    T15 --> T22
    T16 --> T22
    T03 --> T23
    T23 --> T24
    T02 --> T25
    T04 --> T25
    T07 --> T26
    T14 --> T26
    T25 --> T26
    T11 --> T27
    T21 --> T27
    T25 --> T27
    T23 --> T28
    T25 --> T28
    T21 --> T29
    T25 --> T29
    T20 --> T30
    T21 --> T30
    T22 --> T30
    T24 --> T30
    T15 --> T31
    T30 --> T31
    T22 --> T32
    T30 --> T32
    T32 --> T33
    T01 --> T34
    T18 --> T35
    T34 --> T35
    T20 --> T36
    T21 --> T36
    T22 --> T36
    T24 --> T36
    T30 --> T36
```

## Scope tree

```text
LINKZ LINKZ research programme
  - 01 Research foundations
    - 01.1 Charter
      - 01.1.1 Problem and non-goals
      - 01.1.2 Falsifiable hypotheses
      - 01.1.3 Terminology
      - 01.1.4 Authority boundaries
    - 01.2 Prior art
      - 01.2.1 Autonomous research systems
      - 01.2.2 Provenance and nanopublications
      - 01.2.3 Truth maintenance and belief revision
      - 01.2.4 Portfolio optimization
    - 01.3 Research discipline
      - 01.3.1 Immutable claims and evidence
      - 01.3.2 Independent review
      - 01.3.3 Preregistration and negative results
      - 01.3.4 Source reading levels
    - 01.W Executable foundation work
      - 01.W.T01 Specify Cell ownership and glossary
      - 01.W.T02 Audit relevant prior art
  - 02 LAMB integration
    - 02.1 Semantic types
      - 02.1.1 Claim, hypothesis and assumption
      - 02.1.2 Observation, evidence and result
      - 02.1.3 Scope, units and uncertainty
      - 02.1.4 Impact and decision
    - 02.2 Representations
      - 02.2.1 Fluent human view
      - 02.2.2 Compact agent view
      - 02.2.3 Canonical typed IR
      - 02.2.4 JSON interoperation
    - 02.3 Contract verification
      - 02.3.1 Preconditions and postconditions
      - 02.3.2 Static type checking
      - 02.3.3 Runtime policy enforcement
      - 02.3.4 Independent oracle
        - 02.3.4.1 Frozen fixtures
          - 02.3.4.1.1 Reject invalid transitions
    - 02.4 Language economics
      - 02.4.1 Token and repair cost
      - 02.4.2 Semantic equivalence
      - 02.4.3 Granularity trade-offs
      - 02.4.4 Compiler and adapter feasibility
    - 02.W Semantic representation work
      - 02.W.T03 Freeze small typed semantic IR
      - 02.W.T23 Design LAMB representations and round-trip tests
  - 03 Knowledge infrastructure
    - 03.1 Research Tubes
      - 03.1.1 Immutable identity and version
      - 03.1.2 Claim and evidence references
      - 03.1.3 Scope and transport policy
      - 03.1.4 Provenance
        - 03.1.4.1 Transitive roots
          - 03.1.4.1.1 Shared-root and missing-lineage checks
    - 03.2 Graph
      - 03.2.1 Separate scientific relationships from task DAG
      - 03.2.2 Qualified typed relations
      - 03.2.3 Versioned project identities
      - 03.2.4 Candidate versus accepted links
    - 03.3 Knowledge Zones
      - 03.3.1 Local assumptions
      - 03.3.2 Shared checked results
      - 03.3.3 Competing hypotheses
      - 03.3.4 Quarantine and permissions
    - 03.4 Event ledger
      - 03.4.1 Idempotent delivery
      - 03.4.2 Deterministic replay
      - 03.4.3 Supersession and retraction
      - 03.4.4 Knowledge Diff
    - 03.5 Propagation
      - 03.5.1 Relevance and applicability
      - 03.5.2 Target acknowledgement
      - 03.5.3 Cycle and budget bounds
      - 03.5.4 Revalidation closure
    - 03.W Reference exchange and revision work
      - 03.W.T04 Define Cell, Port, Link and Valve contracts
      - 03.W.T05 Define immutable Tube and independent assessments
      - 03.W.T06 Design separate graph semantics
      - 03.W.T07 Define causal event and receipt contracts
      - 03.W.T10 Implement deterministic link matching baseline
      - 03.W.T11 Implement lineage and selective support baseline
      - 03.W.T12 Study delivery, replay and concurrency
  - 04 Governor architecture
    - 04.1 Observation
      - 04.1.1 Project change events
      - 04.1.2 Registry and revision tracking
      - 04.1.3 Source status updates
    - 04.2 Advisory agents
      - 04.2.1 Cartographer and analyst
      - 04.2.2 Skeptic and strategist
      - 04.2.3 Allocator and historian
    - 04.3 Deterministic control
      - 04.3.1 Policy and capability checks
      - 04.3.2 Budget and stop conditions
      - 04.3.3 Deduplication and audit
      - 04.3.4 Pivot proposal
        - 04.3.4.1 Independent review
          - 04.3.4.1.1 External authorization
    - 04.4 Research actions
      - 04.4.1 Inform and request verification
      - 04.4.2 Schedule bounded experiments
      - 04.4.3 Propose fork or new project
      - 04.4.4 Suspend and reassess
    - 04.W Decision and autonomy work
      - 04.W.T13 Define per-target reactions and impact records
      - 04.W.T14 Freeze action ladder and authority rules
      - 04.W.T15 Implement deterministic Governor baseline
      - 04.W.T16 Evaluate zones and conflicting assumptions
      - 04.W.T17 Evaluate selective links and congestion
  - 05 Ecosystem integration
    - 05.1 Core submodules
      - 05.1.1 LAMB semantic adapter
      - 05.1.2 OmniThreads work adapter
      - 05.1.3 Pin and compatibility tests
    - 05.2 Optional backend
      - 05.2.1 MATTER relational adapter
      - 05.2.2 Nested NOVA pin
      - 05.2.3 SQLite and Datalog controls
    - 05.3 Methodology references
      - 05.3.1 MOSAIC graph protocol
      - 05.3.2 research-boilerplate records
    - 05.4 Participants
      - 05.4.1 BABE
      - 05.4.2 NICEIL
      - 05.4.3 MOSAIC and other registered projects
    - 05.5 Integration contracts
      - 05.5.1 Versioned manifests
      - 05.5.2 Read-only import first
      - 05.5.3 Capability and access negotiation
      - 05.5.4 Upgrade and drift policy
    - 05.W Compatibility and adapter work
      - 05.W.T25 Verify pinned upstream capability contracts
      - 05.W.T26 Design read-only OmniThreads adapter
      - 05.W.T27 Compare MATTER/NOVA backend adapter
      - 05.W.T28 Design LAMB adapter only when language exists
  - 06 HTML demonstrator
    - 06.1 Workspace
      - 06.1.1 Project graph
      - 06.1.2 Tube inspector
      - 06.1.3 Governor queue
      - 06.1.4 Knowledge Zones
    - 06.2 Scenario engine
      - 06.2.1 Verified synthetic discovery
      - 06.2.2 Unverified quarantine
      - 06.2.3 Contradiction and false correlation
      - 06.2.4 Retraction and shared roots
      - 06.2.5 Conditional pivot
        - 06.2.5.1 Policy simulation
          - 06.2.5.1.1 Replay and rollback
    - 06.3 Laboratory controls
      - 06.3.1 Step and play
      - 06.3.2 Select project or scenario
      - 06.3.3 Evidence and budget controls
      - 06.3.4 Knowledge Diff and event export
    - 06.4 Presentation
      - 06.4.1 Offline static HTML/CSS/JS
      - 06.4.2 Illustrative LAMB/JSON view
      - 06.4.3 Expandable plan graph
      - 06.4.4 Synthetic benchmark indicators
    - 06.5 Validation
      - 06.5.1 Unit tests
      - 06.5.2 Browser accessibility and layout
      - 06.5.3 No external writes or network
    - 06.W Workbench validation work
      - 06.W.T18 Explain lifecycle and interactive workbench
      - 06.W.T19 Validate browser interaction and layout
  - 07 Scientific validation
    - 07.1 Preregistered benchmark
      - 07.1.1 Frozen truth graph
      - 07.1.2 Independent oracle
      - 07.1.3 Seeds and workload sizes
    - 07.2 Baselines
      - 07.2.1 Isolated agents
      - 07.2.2 Shared retrieval
      - 07.2.3 Graph with deterministic rules
      - 07.2.4 Graph with LAMB representation
    - 07.3 Metrics
      - 07.3.1 Propagation precision and recall
      - 07.3.2 Retraction closure and latency
      - 07.3.3 False pivots and safety violations
      - 07.3.4 Total tokens, cost and useful outcomes
    - 07.4 Real cases
      - 07.4.1 MATTER/NICEIL I-0033
      - 07.4.2 NOVA/MATTER revision drift
      - 07.4.3 Cross-domain applicability
    - 07.5 Falsification
      - 07.5.1 Ablation
      - 07.5.2 Negative results and simpler alternatives
      - 07.5.3 Uncertainty and independent replication
    - 07.W Preregistered comparative work
      - 07.W.T08 Freeze independent routing oracle
      - 07.W.T09 Freeze independent support/retraction oracle
      - 07.W.T20 Run bounded routing correctness comparison
      - 07.W.T21 Run provenance and revision comparison
      - 07.W.T22 Evaluate governed work and recovery
      - 07.W.T24 Compare language economics
      - 07.W.T29 Replay documented MATTER/NICEIL case
      - 07.W.T30 Evaluate total portfolio costs
  - 08 Adaptive laboratory
    - 08.1 Decision learning
      - 08.1.1 Offline replay
      - 08.1.2 Contextual bandit
      - 08.1.3 Constrained RL candidate
    - 08.2 Granularity
      - 08.2.1 Operation and Tube
      - 08.2.2 Experiment and project
      - 08.2.3 Laboratory portfolio
    - 08.3 Self-research
      - 08.3.1 Candidate code and independent tests
      - 08.3.2 Isolated execution
      - 08.3.3 Protected policy and evaluation
      - 08.3.4 No self-authorized deployment
    - 08.4 Emergent projects
      - 08.4.1 Unresolved shared problems
      - 08.4.2 Duplicate work
      - 08.4.3 Propose new direction with opportunity cost
    - 08.W Adaptive research work
      - 08.W.T31 Evaluate emerging research questions
      - 08.W.T32 Evaluate offline decision learning
      - 08.W.T33 Research controlled self-improvement
  - 09 Repository delivery
    - 09.1 Bootstrap
      - 09.1.1 English proposal
      - 09.1.2 Research record conventions
      - 09.1.3 Dependency registry
    - 09.2 Specifications
      - 09.2.1 Architecture and threat model
      - 09.2.2 Draft schemas and contracts
      - 09.2.3 Machine-readable plan
    - 09.3 Review
      - 09.3.1 Offline prototype and tests
      - 09.3.2 Validate pins and tree depth
      - 09.3.3 Publish proposal with limitations
    - 09.4 Later implementation
      - 09.4.1 Read-only integrations
      - 09.4.2 Controlled write capability
      - 09.4.3 Preregistered evaluation
    - 09.W Review and publication work
      - 09.W.T34 Maintain concept book and visual consistency
      - 09.W.T35 Review proposal contracts and tests
      - 09.W.T36 Decide next experimental direction
```
