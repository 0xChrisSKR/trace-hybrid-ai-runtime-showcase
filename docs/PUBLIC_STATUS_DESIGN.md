# Public Status Design

No live status endpoint was deployed for this showcase.

## Public Schema

```json
{
  "schemaVersion": 1,
  "generatedAt": "ISO-8601 timestamp",
  "cacheAgeSeconds": 0,
  "components": {
    "chain": {
      "status": "healthy",
      "blockHeight": 0,
      "latestBlockAgeSeconds": 0,
      "startDate": "2025-12-12",
      "ageDays": 0
    },
    "localAi": { "status": "healthy" },
    "brain": { "status": "degraded" },
    "publicRpc": { "status": "healthy" },
    "explorer": { "status": "unknown" },
    "proofFeed": { "status": "unknown" }
  },
  "stale": false
}
```

## Rules

- Probe private dependencies server-side.
- Use strict timeout and bounded concurrency.
- Cache responses and rate-limit callers.
- Return only `healthy`, `degraded`, `offline`, or `unknown`.
- Project allowlisted fields; never proxy raw upstream JSON or errors.
- Omit endpoints, addresses, ports, service names, peer IDs, validator identity, provider accounts, and model paths.
- Timestamp every live value and expose staleness.
- Derive chain age from the first nonzero-timestamp block.
- Do not publish uptime percentages without retained time-series evidence.

## Deployment Gate

An existing application-side local-model status response includes a private endpoint field. The public endpoint must be implemented as a new sanitized projection and reviewed before any deployment.
