# Current Status

Snapshot: 2026-07-27

| Component | Status | Explanation |
|---|---|---|
| Local qwen model | Healthy with format gap | Generation and Traditional Chinese passed; exact short response failed |
| Local model service management | Degraded | Process runs privately but is not attached to a visible active systemd unit |
| Remote TaiwanLLM | Healthy | Service, catalog, and completion passed |
| Brain/control plane core services | Active | Application, orchestration, routing, gateway, and supporting services observed |
| Explicit provider route | Healthy, bounded | One explicit Google-provider call passed |
| Default provider/fallback | Degraded | Provider error was not recovered |
| Owner-console local route | Offline | Gateway/tunnel transport unavailable |
| Blockchain validator | Healthy at snapshot | Active signer and continued block production |
| Chain continuity | Healthy, bounded | 100-header sample passed |
| Public status integration | Not deployed | Security projection must be fixed first |

“Healthy” here means a named bounded check passed. It is not an uptime percentage or production SLA.
