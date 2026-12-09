# 09 / Authority and failure recovery

Project owners define charter, local evidence acceptance and merge rules. LINKZ may coordinate and propose; a transport grant is not action authorization. A future adapter must bind an approval to an exact actor, action, target, scope, baseline revision, expiry and policy revision. Check again at execution. The deterministic Arbiter is separate from any LLM. No model may update its own permissions, oracle or safety rules.

P0–P2 may be delegated under local policy; P3–P4 require explicit bounded authority, P5–P6 require owner approval. Exact thresholds remain a policy research question. Budget, access, independent review and scope gates are separately evaluated. Simulated toggles authorize nothing outside the workbench.

Threats: prompt injection in imported records; fabricated evidence; shared-data corroboration; stale decisions; cycles and storms; privacy leakage; supply-chain drift; inconsistent local semantics; reward gaming; central Governor failure. Controls to investigate: inert data, scoped capabilities, digest/identity checks, provenance and independent review, idempotency, rate and budget limits, append-only audit, revocation, circuit breakers, recovery snapshots and compensating actions. Do not claim cryptographic security or exactly-once side effects without tests.

Failure recovery: pause affected links/work, preserve event history, reconcile versions and receipts, determine stale support, revalidate or compensate, obtain renewed authority before execution. Preserve local autonomy during control-plane downtime. See [governor chapter](../04-INTELLIGENCE/README.md).
