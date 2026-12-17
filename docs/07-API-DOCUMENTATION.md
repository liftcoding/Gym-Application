# API documentation

Draft REST contract; no endpoints implemented. Base path `/api/v1`. JSON unless webhook provider requires raw body.

| Method and path | Permission | Request | Success response |
|---|---|---|---|
| POST /auth/register | Public, controlled role | email, password, invite | 201 user |
| POST /auth/login | Public | email, password | 200 session |
| POST /auth/logout | Authenticated | session | 204 |
| GET /members | Owner / assigned trainer | pagination | 200 member list |
| GET /memberships/me | Member | none | 200 membership |
| POST /membership-plans | Owner | name, duration, price | 201 plan |
| POST /payments/order | Member | planId | 201 order |
| POST /payments/webhook | Verified provider | signed event | 200 acknowledgement |
| GET /payments/me | Member | pagination | 200 history |
| GET /exercises | Authenticated | search, page | 200 exercises |
| POST /workouts/assign | Owner / authorized trainer | memberId, planId, dueAt | 201 assignment |
| GET /workouts/me | Member | date range | 200 assignments |
| POST /workout-logs | Member | assignmentId, sets | 201 log |
| POST /nutrition/logs | Member | food, serving, meal | 201 entry |
| GET /nutrition/logs | Member | date | 200 diary |
| POST /attendance/check-in | Member / owner | verification token | 201 attendance |
| GET /progress/me | Member | from, to | 200 series |
| GET /leaderboard | Eligible member | period | 200 public rankings |
| GET /rewards/me | Member | pagination | 200 points history |

Example proposed error: `{"error":{"code":"VALIDATION_ERROR","message":"Invalid input"}}`.
Use 400 for invalid input, 401 unauthenticated, 403 forbidden, 404 missing or inaccessible resource as appropriate, 409 conflict, 429 rate limit and 500 generic server error. Never expose stack traces. Payment amounts derived server-side; verify signatures and deduplicate events. Finalize field-level schemas and OpenAPI examples before coding each module.
