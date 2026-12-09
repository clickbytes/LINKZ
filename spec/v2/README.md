# Draft v2 contracts

These are structural proposal schemas, not a full executable protocol. Each is self-contained JSON Schema 2020-12. Preserve v1 schemas as legacy drafts. The v2 workbench uses representative envelopes and events; not every object is a complete implementation of these contracts. A future adapter must reject unknown versions and perform semantic, graph, authorization and provenance checks in addition to JSON Schema validation.

| Object | Purpose |
|---|---|
| [cell](cell.schema.json) | Proposed cell structural contract |
| [port](port.schema.json) | Proposed port structural contract |
| [link](link.schema.json) | Proposed link structural contract |
| [valve](valve.schema.json) | Proposed valve structural contract |
| [tube](tube.schema.json) | Proposed tube structural contract |
| [assessment](assessment.schema.json) | Proposed assessment structural contract |
| [event](event.schema.json) | Proposed event structural contract |
| [reaction](reaction.schema.json) | Proposed reaction structural contract |
| [impact](impact.schema.json) | Proposed impact structural contract |
| [decision](decision.schema.json) | Proposed decision structural contract |
| [zone](zone.schema.json) | Proposed zone structural contract |
| [ir](ir.schema.json) | Proposed ir structural contract |
| [knowledge-graph](knowledge-graph.schema.json) | Proposed knowledge graph structural contract |

Tube content is immutable; local assessment/delivery is separate. A missing digest in a synthetic envelope is allowed; production canonical serialization and cryptographic binding are open. Event causal parents are actual input event IDs, not simply the previous event. Idempotency and authorization need persistent enforcement in a future implementation. Structured scope does not solve semantic mapping. Graph support sets encode OR of ANDs; empty sets must never yield unsupported claims. Cyclic claims cannot bootstrap their own support. Security, concurrency, migration, independent verification and complete type-specific payload semantics remain open.

Example: [synthetic Tube](../../examples/tubes/discovery-v2.json). See [exchange chapter](../../docs/03-KNOWLEDGE-EXCHANGE/README.md).
