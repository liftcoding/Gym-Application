# Security

All controls below are pending implementation and verification.

- [ ] SEC-01 Hash passwords; secure reset and session expiry.
- [ ] SEC-02 Enforce role and resource ownership checks; tenant isolation if applicable.
- [ ] SEC-03 Validate request bodies, params and queries; prevent NoSQL injection.
- [ ] SEC-04 Configure HTTPS, secure cookies if used, CSRF protection as applicable, CORS and headers.
- [ ] SEC-05 Rate limit authentication and sensitive endpoints.
- [ ] SEC-06 Verify payment signatures, amounts and idempotency; never store card details.
- [ ] SEC-07 Keep secrets in environment variables; maintain .env.example and .gitignore.
- [ ] SEC-08 Restrict private nutrition, progress and photo access; consent and retention policies.
- [ ] SEC-09 Redact sensitive logs; audit administrative changes.
- [ ] SEC-10 Review dependencies, backup access and restore procedures.
- [ ] SEC-11 Validate external URLs and upload types/sizes; prevent SSRF and unsafe embeds.
- [ ] SEC-12 Test leaderboard privacy and reward abuse prevention.

Threats: account takeover, cross-gym data leakage, duplicate payment/reward events, malicious uploads, exposed secrets and health-data disclosure. Record evidence and residual risks before release.
