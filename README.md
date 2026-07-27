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
| Local AI node | Ubuntu, Intel i9 CPU, approximately 16 GB RAM | Owner-operated; no public endpoint |
| Local model | Ollama with qwen3:4b Q4_K_M | CPU inference; exact short-response compliance failed |
| Remote local model | TaiwanLLM 7B Q4_K_M through llama.cpp | Private service; Traditional Chinese completion passed |
| Brain / control plane | Application, orchestration, provider registry, and AI gateway services active | Internal topology omitted |
| Provider routing | Explicit Google route returned a model response | Bounded test; not an availability guarantee |
| Default fallback | Failed to recover from a provider-credit error | Current state is degraded |
| Owner-console local route | Configured | Current Gateway/tunnel transport unavailable |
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

Public-safe hardware evidence:

- Ubuntu 22.04.5 LTS.
- Intel Core i9-11900K, 8 cores / 16 threads.
- Approximately 16 GB RAM and 8 GB swap.
- Approximately 98 GiB root storage.
- Two legacy NVIDIA devices are PCI-visible, but no usable driver or VRAM state was verified.

Current model evidence:

- Ollama 0.30.10.
- qwen3:4b, GGUF Q4_K_M.
- Private listener and successful generation/chat requests.
- Traditional Chinese response passed.
- Runtime reported zero VRAM allocation, so the workload is classified as CPU inference.
- Exact short-response instruction compliance failed.
- The process is not attached to a visible active Ollama systemd unit on this node.

Historical TaiwanLLM sidecar work on the local node is documented as historical only. The current TaiwanLLM runtime is on the remote model-serving node.

## VPS Brain / Control Plane

The remote node is more than a transport hop. Evidence verifies:

- TaiwanLLM 7B model serving through llama.cpp.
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

The local AI node also operates the current sole observed signer for a private experimental Clique chain. AI and blockchain processes have separate responsibilities and no observed AI path to validator secrets.

Current public-safe evidence:

- chain start derived from the first nonzero-timestamp block: 2025-12-12 Asia/Taipei;
- chain age at the 2026-07-27 sample: 227 days;
- height at the sample: 3,865,261;
- 100 consecutive headers with zero number gaps and zero parent-hash mismatches;
- exact five-second spacing across the sample;
- model inference overlapped continued block production.

These are bounded observations. No all-time uptime, public-mainnet, decentralization, or adoption claim is made.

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
| 100-header chain continuity | Pass |
| Owner-console end-to-end local route | Down |
| Public status safety | Design complete; deployment blocked by an existing leaking status field |

Full evidence and boundaries:

- [Evidence matrix](docs/EVIDENCE_MATRIX.md)
- [Current status](docs/CURRENT_STATUS.md)
- [Public status design](docs/PUBLIC_STATUS_DESIGN.md)
- [Claim boundary](docs/CLAIM_BOUNDARY.md)
- [Security](docs/SECURITY.md)

## Public Live Status

A public status surface is proposed but not deployed. It must:

- probe upstreams server-side;
- expose only `healthy`, `degraded`, `offline`, or `unknown`;
- timestamp and cache results;
- publish chain height and latest-block age without topology;
- discard raw upstream errors;
- omit endpoints, ports, hostnames, services, peers, validators, accounts, and model paths.

The current application-side local-model status response contains a private endpoint field. It must be replaced by an allowlisted projection before any public integration.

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

Chinese WITS, 104, and interview copy is in [docs/WITS_104_INTERVIEW_COPY_ZH.md](docs/WITS_104_INTERVIEW_COPY_ZH.md).

## Claim Boundary

This repository does not expose live controls, private infrastructure, raw logs, credentials, model endpoints, network topology, deployment history, validator material, private repositories, or production data. No production change or deployment was made for this showcase.

## Related Work

- [C-Chain System Showcase](https://github.com/0xChrisSKR/cchain-system-showcase)
- [TRACE AI Platform Showcase](https://github.com/0xChrisSKR/trace-ai-platform-showcase)
- [GitHub Profile](https://github.com/0xChrisSKR)
