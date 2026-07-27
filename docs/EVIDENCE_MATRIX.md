# Evidence Matrix

Checked: 2026-07-24 to 2026-07-27

| ID | Claim | Evidence type | Validation | Classification |
|---|---|---|---|---|
| HY-E01 | Owner-operated Linux local node | Direct OS/hardware probe | Current | Validated |
| HY-E02 | Local qwen model | Runtime catalog and completion | Current | Implemented and validated |
| HY-E03 | CPU inference | Runtime VRAM allocation and driver probe | Current | Validated |
| HY-E04 | Remote TaiwanLLM | Service, model catalog, and completion | Current | Implemented and validated |
| HY-E05 | Brain/control plane | Service state, source, health, and route response | Current | Implemented |
| HY-E06 | Explicit cloud routing | Bounded Google-provider request | Current | Validated |
| HY-E07 | Automatic fallback | Generic request during provider failure | Current | Failed |
| HY-E08 | Owner-console local route | Configuration, task, and transport state | Current | Configured; unavailable |
| HY-E09 | Blockchain production | Service, signer correlation, and block headers | Current | Validated |
| HY-E10 | AI/blockchain coexistence | Model request during block observation | Bounded | Validated |
| HY-E11 | Chain continuity | 100 consecutive headers | Current | Validated |
| HY-E12 | Public status safety | Existing response-field inspection | Current | Blocked pending sanitization |
| HY-E13 | Mac runtime | Retained-evidence search | Current | Not evidenced |

## Evidence Levels

- **Implemented:** present in source or runtime configuration.
- **Validated:** passed a current behavioral or state check.
- **Degraded:** exists, but a required acceptance check fails.
- **Historical:** previously validated but not current.
- **Not evidenced:** insufficient current artifact.

Raw private endpoints, service definitions, logs, accounts, and topology are intentionally excluded.
