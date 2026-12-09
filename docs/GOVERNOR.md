# Governor and threat model — proposed

Governor is a set of bounded roles, not an unrestricted agent: Observer (events), Cartographer (candidate links), Analyst (impact), Skeptic (counterexamples), Strategist (alternatives), Allocator (cost), Historian (audit), and Arbiter (deterministic policy). One model may fill several advisory roles, but independent review must not be claimed on that basis.

Action ladder: inform → quarantine or request verification → propose scoped work → request review → propose branch/pivot → external authorization → controlled execution by a separate actor. Unverified information may be visible in quarantine, not accepted as checked knowledge. A pivot requires relevant checked evidence, target applicability, independent review, explicit authorization and budget. A retraction overrides pending acceptance and marks affected work stale. Local reversible operations are lower risk; all remote writes, policy changes, merges and deployments need their own capability and approval. Approval in the demonstrator is only a simulated flag.

Decision record: ID, triggering event and source revision, target, action, required evidence, policy version, budget, alternative actions, reason, reviewer, authorization and outcome. Log denied operations and unresolved states. Policy is versioned independently from proposals. No agent may rewrite its own authority or reward oracle.

Threats and controls:
- Hallucinated discovery → source resolution, evidence review and quarantine.
- Circular corroboration → root closure, shared roots and unknown lineage; multiple LLMs are not independent evidence.
- False semantic match → candidate edge, scoped target validation.
- Prompt injection in source/artifact → inert data, no tool/permission instruction authority.
- Propagation storm → idempotency, causal IDs, fanout, rate and budget limits.
- Concurrent revisions → version-pinned decisions, stale write rejection, replay; design transactional outbox.
- Confidentiality → least privilege, zone-specific grants, redaction and audit; no secrets in Tubes.
- Reward gaming → independent frozen oracle, negative information, cost and safety constraints.
- Governor capture or self-modification → external approval, immutable policy snapshots, isolated candidate runner, revocation and stop switch.
- Retraction of partially supported claims → review support alternatives, do not erase records.
- Supply chain → pin submodules and dependencies; inspect before execution; no automatic upstream update.

These controls are requirements, not implemented security guarantees. The HTML simulation has no network or remote action capability.
