# 02 / Foundations

## Research Cell
A Cell is a stable namespace, not a single agent or a repository URL. It has a versioned manifest, charter, owner, revision, declared objectives and needs, local research graph, assumptions, work capabilities, budgets and input/output ports. Internal code, artifacts and private data remain local by default. A Cell can use research-boilerplate records, MOSAIC graph protocol or a different method via adapters. Registry snapshots do not imply live connectivity.

![Research cell](../assets/diagrams/03-research-cell.svg)

## Vocabulary and ownership

| Object | Identity / responsibility |
|---|---|
| Cell | Stable project identity; owns local claims and actions |
| Port | Versioned typed boundary capability and scope |
| Link | Directed logical channel from output to input; no scientific inference |
| Tube | Immutable versioned envelope referencing scoped knowledge |
| Valve | Versioned import/export policy evaluated per delivery |
| Zone | Versioned local assumption set and access domain |
| Reaction | Local response to a receipt, e.g. ask, test, reject or adopt |
| Impact | Predicted or observed consequence with uncertainty and reason |
| Decision | Versioned proposed/authorized/denied action with evidence |
| Ledger | Append-only causal events and reconstructible projections |

## Six graph views
![Graph layers](../assets/diagrams/08-multilayer-graph.svg)

Portfolio: objectives/cells. Exchange: port links/receipts. Epistemic: scoped claims, supports, contradicts, necessary dependencies. Provenance: actual derivation and artifact roots. Execution: work prerequisites (acyclic). Governance: authority, review and decisions. Use globally qualified identifiers (cell, record, revision) and typed edges with source, scope, validity and provenance. Scientific cycles and bidirectional exchange do not create an execution DAG cycle. A candidate link is not a support edge or causal fact.

Maintain local knowledge assessment separately from receipt status. A claim may have several justification sets (OR across sets, AND within each). Unknown/absent/inapplicable/contradictory remain distinct. Do not equate loss of support with refutation.

See [draft v2 wire contracts](../../spec/v2/README.md).
