# TRACE Hybrid AI Runtime

[![CI](https://github.com/0xChrisSKR/trace-hybrid-ai-runtime-showcase/actions/workflows/ci.yml/badge.svg)](https://github.com/0xChrisSKR/trace-hybrid-ai-runtime-showcase/actions/workflows/ci.yml)
[![Portfolio](https://img.shields.io/badge/Portfolio-Chris%20Chuang-0f172a?style=flat-square)](https://github.com/0xChrisSKR)
![Status](https://img.shields.io/badge/Status-Validated%20with%20degraded%20paths-b45309?style=flat-square)
![Runtime](https://img.shields.io/badge/Runtime-Local%20%2B%20Remote-2563eb?style=flat-square)

An evidence-backed showcase of an owner-operated hybrid AI runtime: CPU local-LLM serving, a Linux VPS Brain/control plane, explicit multi-provider routing, health boundaries, and a separately isolated blockchain validator.

This is not a generic architecture proposal. The core services and bounded tests described below were inspected against running systems between 2026-07-24 and 2026-07-27. Failed paths are reported alongside passing ones.

## Why Hybrid

A single model endpoint does not solve the whole operating problem.

- A local node provides owner control and a private inference option.
- A remote Brain keeps routing and application services reachable.
- Cloud providers add model choice when explicitly selected.
- The owner console retains review and approval.
- Evidence and health checks make degraded behavior visible.
- Blockchain signing remains outside the AI control path.

## Current Evidence Snapshot

| Area | Verified state | Boundary |
|---|---|---|
| Local AI node | Owner-operated Linux lab, CPU inference | No public endpoint |
| Local model | Ollama with a small Qwen model | CPU inference; exact short-response compliance failed |
| Remote private model | TaiwanLLM through llama.cpp | Private service; Traditional Chinese completion passed |
| Brain / control plane | Application, orchestration, provider registry, and AI gateway services active | Internal topology omitted |
| Provider routing | Explicit Google route returned a model response | Bounded test; not an availability guarantee |
| Default fallback | Failed to recover from a provider-credit error | Current state is degraded |
| Owner-console local route | Configured | Current gateway/tunnel transport unavailable |
| Blockchain coexistence | Local inference ran while block production continued | Bounded test, not a soak test |

## Architecture

```mermaid
flowchart LR
  Owner["Owner console"] --> Workspace["TRACE workspace"]
  Workspace --> Brain["Remote Brain / control plane"]
  Workspace -. "configured, currently degraded" .-> Local["Owner-operated local model"]
  Brain --> PrivateModel["Remote private TaiwanLLM"]
  Brain --> Providers["Approved cloud providers"]
  Brain --> Evidence["Tasks, evidence, approval"]

  Validator["Isolated blockchain validator"] --> Chain["Private experimental chain"]
  Chain --> Gate["Read-only public RPC gate"]
  Local -. "bounded coexistence test" .-> Validator
```

Private addresses, ports, peer identities, validator identity, service accounts, and provider details are intentionally omitted.

## Local AI Node

The local node is an owner-operated Linux lab running CPU inference. Hardware identifiers, capacity figures, and device inventories are omitted from this public README.

Current model evidence:

- A private local Ollama service successfully handled generation and chat requests.
- Traditional Chinese response passed.
- The workload is classified as CPU inference.
- Exact short-response instruction compliance failed.

Historical TaiwanLLM sidecar work on the local node is documented as historical only. The current TaiwanLLM runtime is on the remote model-serving node.

## VPS Brain / Control Plane

The remote node is more than a transport hop. Evidence verifies:

- TaiwanLLM model serving through llama.cpp.
- Ollama model serving.
- An AI application and authentication boundary.
- A LangGraph-based orchestration runtime.
- Provider registry, model selection, routing classes, and fallback-order configuration.
- An AI gateway that requires explicit routing context.
- Health and supporting evidence/runtime services.

Nginx and Docker were inactive at the audit snapshot and are not listed as current runtime capabilities.

## Multi-Provider Routing

The routing layer was tested in two ways:

1. **Explicit provider route: pass.** A Google fast-route request selected Gemini 2.5 Flash and returned a model response without fallback.
2. **Default route: fail.** A generic request selected an unavailable xAI path and did not recover through the configured fallback.

This supports “explicit multi-provider routing implemented and validated.” It does not support “automatic fallback is healthy.”

## Blockchain Coexistence

A private experimental chain was running in a process isolated from the AI control path. A bounded test showed local model inference overlapping continued block production. No all-time uptime, public-mainnet, decentralization, or adoption claim is made.

## Verification Matrix

| Verification | Result |
|---|---|
| Local model server and catalog | Pass |
| Local Traditional Chinese generation | Pass |
| Local exact short-response format | Fail |
| Remote TaiwanLLM health/model/completion | Pass |
| Explicit cloud-provider routing | Pass |
| Default provider fallback | Fail |
| Local AI and block production coexistence | Pass, bounded |
| Owner-console end-to-end local route | Down |

Full evidence and boundaries:

- [Evidence matrix](docs/EVIDENCE_MATRIX.md)
- [Current status](docs/CURRENT_STATUS.md)
- [Public status design](docs/PUBLIC_STATUS_DESIGN.md)
- [Claim boundary](docs/CLAIM_BOUNDARY.md)
- [Security](docs/SECURITY.md)

## Public Live Status

A public status surface is proposed but not deployed. If it is published later, it should expose only coarse states such as `healthy`, `degraded`, `offline`, or `unknown`, and must omit private infrastructure details.

## My Role

Owner-led, AI-assisted.

I led node-role design, local/remote architecture, provider and security boundaries, requirements, validation, integration review, and release decisions. AI tools assisted implementation, scripts, and documentation. I do not claim sole manual authorship of every generated line.

## Resume Evidence

Evidence-backed skills:

- Local LLM deployment.
- Hybrid AI runtime design.
- Linux and systemd.
- Ollama and llama.cpp model serving.
- AI provider routing.
- Private-network boundary design.
- VPS operations.
- Health checks and degraded-state modeling.
- Blockchain-node operations and continuity verification.

Excluded or qualified:

- GPU inference.
- Healthy automatic fallback.
- Healthy end-to-end OpenClaw local routing.
- Active Nginx or Docker on the Brain node.
- Current Mac runtime operation.

## Claim Boundary

This repository does not expose live controls, private infrastructure, raw logs, credentials, model endpoints, network topology, deployment history, validator material, private repositories, or production data. No production change or deployment was made for this showcase.

## Related Work

- [C-Chain System Showcase](https://github.com/0xChrisSKR/cchain-system-showcase)
- [TRACE AI Platform Showcase](https://github.com/0xChrisSKR/trace-ai-platform-showcase)
- [GitHub Profile](https://github.com/0xChrisSKR)
