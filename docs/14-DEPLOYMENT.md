# Deployment

Draft; hosting providers and budget pending approval.

- [ ] Define local, test, staging and production environments.
- [ ] Pin dependencies and configure CI lint/build/test gates.
- [ ] Configure Atlas or approved MongoDB host with restricted access and backups.
- [ ] Configure backend secrets, health endpoint and redacted logs.
- [ ] Deploy backend to approved host after explicit approval.
- [ ] Deploy React build to approved frontend host after explicit approval.
- [ ] Configure HTTPS, allowed origins and payment webhook endpoint.
- [ ] Run smoke tests and verify alerts.
- [ ] Test backup restore and rollback in staging.

Environment examples: MONGODB_URI, JWT_SECRET, CLIENT_ORIGIN, PORT; optional payment and food API credentials. Never put secrets in client VITE_ variables.

Rollback: retain previous build and configuration, stop rollout on failures, restore previous compatible version, verify health and critical flows. Database migrations require reviewed backup and rollback/forward-fix plan. Never restore or modify production data without approval.
