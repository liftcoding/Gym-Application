# Architecture

Proposed modular monolith; approval pending.

```mermaid
flowchart TD
 U[Owner / Member / optional Trainer] --> R[React UI]
 R --> E[Express REST API]
 E --> A[Authentication and authorization]
 A --> S[Domain services]
 S --> M[(MongoDB)]
 S --> X[Optional external integrations]
```

React sends validated requests to Express; middleware authenticates and authorizes; services enforce business rules; Mongoose persists data. External secrets remain server-side.

## Workflows
Membership: select plan -> record or verify payment -> activate membership -> show history.
Workout: owner assigns plan -> member logs completion -> progress aggregation -> feedback.
Nutrition: search or manual entry -> save serving snapshot -> private diary.
Rewards: eligible verified event -> idempotent points ledger -> streak and leaderboard projection.

If multi-gym is approved, enforce gym membership and tenant scope on every relevant query. Never trust client-provided gym or role claims alone. Keep health data private. Use synchronous services initially; add durable jobs only when required.
