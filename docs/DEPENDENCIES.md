# Dependencies and participants

Snapshot observed through the GitHub connector on 2026-12-09. See [registry](../integrations/registry.json) for exact main revisions. Gitlinks pin LAMB, OmniThreads and optional MATTER. All are independent repositories; no upstream edits are authorized by this proposal.

| Repository | Role | Boundary |
|---|---|---|
| [LAMB](https://github.com/clickbytes/LAMB/tree/6e4ad6d0654a35786e29ca0f3e8bcd78bb4f7471) | Preferred semantic language; no compiler observed | Submodule at vendor/LAMB |
| [omnithreads](https://github.com/clickbytes/omnithreads/tree/0b27c0c0abd49823188c84d1fbc762dc162e1a03) | Candidate work/execution adapter; existing read-only GitHub P1 | Submodule at vendor/omnithreads |
| [MATTER](https://github.com/clickbytes/MATTER/tree/085534e86d0b36ae0a66dfe65c97a07ce590c74b) | Optional relational/provenance backend | Submodule at vendor/MATTER |
| [MOSAIC](https://github.com/clickbytes/MOSAIC/tree/0bc54db0b95e026c47a5a55d0efdf1703a6a8b30) | Graph methodology and participant | Reference only |
| [NOVA](https://github.com/clickbytes/NOVA/tree/8c82155ae1ead8d1d0085012a99d6682213ee12e) | Reference only; MATTER has a nested pinned NOVA | Reference only |
| [BABE](https://github.com/clickbytes/BABE/tree/5b125bc0c07e5284edc23965d15fd794762716e2) | Research participant | Reference only |
| [NICEIL](https://github.com/clickbytes/NICEIL/tree/855b681e4534351634962480db4592c4d51eea2a) | Participant; lineage case | Reference only |
| [research-boilerplate](https://github.com/clickbytes/research-boilerplate/tree/fe82799afb43a86f905192bdb4c6ac98fd179efc) | Methodology reference; adapted, not vendored | Reference only |

MATTER already contains vendor/NOVA in its own .gitmodules; its pinned nested revision is controlled by MATTER, not by the NOVA main snapshot in the registry. Do not introduce a second incompatible NOVA gitlink. LAMB is concept-only at this pin. OmniThreads documents .NET/P1 local task, evidence and independent review, with read-only GitHub integration; automatic merges are not presumed. MATTER I-0033 found a tie with conventional graph traversal baselines. MOSAIC GRP is experimental. BABE and NICEIL are participants, not runtime dependencies.

Registry includes roles and pins rather than cloning every laboratory project. ANDROMEDA could not be resolved and is not included as a verified dependency. Adapters start read-only; negotiate capability and schema versions; test pinned inputs and review upgrades via PR. No submodule code is required or executed by the static demo. New LINKZ code is not yet a full implementation of research-boilerplate; methodology is adapted, no claim of CLI compatibility. LINKZ is dedicated to the public domain under CC0 1.0; upstream licenses apply to their own code.
