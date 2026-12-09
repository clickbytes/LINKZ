# 04 / Intelligence, reactions and evolution

## Governor and Impact Engine
![Governor](../assets/diagrams/09-governor-pipeline.svg)

Observer resolves events; Cartographer proposes links from capabilities/needs; Analyst models potential consequences; Skeptic checks counterexamples and evidence; Strategist compares no-op, ask, explore, reprioritize, fork or pivot; Allocator checks budget; Historian records causal decisions; deterministic Arbiter checks grants and policy. Human/project authority approves fundamental changes. Different agents do not guarantee independent review.

Impact is a versioned proposal referencing source, recipient claim/task/roadmap, applicability, affected dependencies, expected benefit, uncertainty, cost, alternatives and required review. Distinguish predicted from observed impact. Candidate matching may use exact types, controlled vocabularies, embeddings or LLM suggestions; all candidates require target validation. Do not rank semantic similarity as scientific truth.

Decision candidates: no action, ask for missing context, run bounded test, update local constraint, fork, or larger pivot. Candidate utility may be expected verified value + useful information - execution/review/opportunity cost - expected error loss; define comparable units and weights before experiments. Safety and permissions are hard gates, not weighted penalties. A denial is an outcome with a reason.

## Local reactions and second-order propagation
![Cascade](../assets/diagrams/10-discovery-cascade.svg)

The receipt does not change the recipient's hypothesis. Reaction is local: reject, store unreviewed, challenge, propose experiment, adopt under scope, or request missing evidence. A new experiment may yield a derived Tube containing a positive result, limitation or contradiction. The Governor compares resulting evidence and may propose a scope revision at the origin or alternative direction at another Cell. Retain the origin and record actual causal parents. The simulation demonstrates this with deterministic synthetic results, not inference.

## Pivot protocol
![Pivot](../assets/diagrams/11-pivot-lifecycle.svg)

P0 receive; P1 local knowledge update; P2 exploratory experiment; P3 reprioritize; P4 alternative branch; P5 change main hypothesis; P6 propose new/split/merged project. A checked source alone is not sufficient for P4–P6. Require relevant target results, comparison to continuation, bounded budget, independent review, pinned baseline and scope-specific external authorization. The owner may reject the proposal. Store expected outcomes, opportunity cost and recovery plan. Do not conflate proposal, approval, execution and evaluation. No real pivots in the workbench.

## Zones and scientific revision
![Zones](../assets/diagrams/12-knowledge-zones.svg)

Zones have explicit local assumptions and versioned access. Contradictions may coexist as alternatives; import requires a compatibility review. Compare predictions without silently unifying assumptions.

![Rollback](../assets/diagrams/13-scientific-rollback.svg)

Retraction removes one justification source. For each affected record, evaluate support sets (OR of ANDs) and necessary prerequisites, then traverse dependent records to a fixed point. Preserve independent support; mark insufficient support for reassessment rather than false. Handle cycles conservatively without self-support, and distinguish missing evidence from invalid evidence. Work using stale inputs requires revalidation or compensation. Never delete earlier decisions. The reference workbench models a bounded support graph; full truth maintenance, concurrency, signatures and real compensation are research tasks.
