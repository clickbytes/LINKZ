# 08 / Workbench design

![Workbench layout](../assets/diagrams/18-workbench-preview.svg)

The offline browser workbench is a communication instrument and bounded deterministic reference model. It should let a reader inspect project Cells, ports, Links, Valves, typed Tubes, local reactions, second-order results, the Governor queue, Zones, support graphs and causal history. Use editable fixtures and per-target policies rather than fixed three-target logic. View canonical plan and task dependencies; compare an illustrative LAMB expression with structured JSON. Display explicit simulation labels.

The user can change configuration, generate a synthetic Tube, step or replay, inspect candidate and actual routes, compare local outcomes, propose a conditional fork and retract evidence. Never expose real repository write operations, credentials, LLM calls or external network access. The simulation uses limited graph semantics and simple matching; no claim of general inference, security guarantee, real scheduling or scientific evaluation. See [prototype guide](../../prototype/README.md) and [validation report](../PROTOTYPE_VALIDATION.md) for shipped behavior and known gaps.
