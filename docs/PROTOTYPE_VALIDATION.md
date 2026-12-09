# Proposal demonstrator validation

The pure simulation engine was exercised in the connector's JavaScript execution environment before committing. 14 explicit checks passed: three routes, authorization/review, quarantine, shared roots, contradiction isolation, scope mismatch, retraction, unrelated project isolation, budget, fanout, replay and phase boundaries. These are author-created synthetic checks, not independent scientific validation. A Node test suite is included for repeatable local runs. Browser rendering and full end-to-end UI behavior were not tested in this connector environment. The demo has no network operations or remote actions. No LAMB or OmniThreads live integration has been executed.

Plan graph has 196 nodes, root level 1 and maximum depth 6. Research gates are still planned. The HTML embeds a snapshot of the plan; regenerate it after plan changes.

## Remote verification

The committed tree was read back through the connector. All three Gitlinks match the registry pins. The plan contains 196 unique nodes, reaches level six, has valid parent references and an acyclic nine-gate prerequisite graph. The embedded HTML plan data matches the canonical JSON graph exactly. These checks do not establish browser compatibility, schema completeness, or live integration.
