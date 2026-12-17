# Database design

Proposed collections; schemas and indexes require review. All IDs are MongoDB ObjectIds unless external identifiers are needed.

| Collection | Key fields | Candidate indexes |
|---|---|---|
| users | email, passwordHash, name, status | unique normalized email |
| gyms | name, ownerId, timezone | ownerId |
| gymUsers | gymId, userId, role, status | unique gymId+userId |
| membershipPlans | gymId, name, amountMinor, currency, duration | gymId |
| memberships | gymId, memberId, planId, startAt, endAt, status | gymId+memberId+endAt |
| payments | gymId, memberId, membershipId, amountMinor, currency, providerId, status | unique partial providerId; memberId+createdAt |
| exercises | name, muscleGroup, instructions, referenceLinks, reviewStatus | name |
| workoutPlans | gymId, creatorId, exercises | gymId+creatorId |
| workoutAssignments | gymId, memberId, planSnapshot, dueAt, status | gymId+memberId+dueAt |
| workoutLogs | gymId, memberId, assignmentId, sets, completedAt | memberId+completedAt |
| foodLogs | memberId, meal, serving, nutrientSnapshot, loggedAt | memberId+loggedAt |
| attendance | gymId, memberId, localDate, verifiedAt | gymId+memberId+localDate |
| progressLogs | memberId, metric, value, unit, recordedAt | memberId+metric+recordedAt |
| rewardTransactions | gymId, memberId, eventKey, points | unique gymId+eventKey |
| rewards | gymId, name, pointsCost, active | gymId+active |
| notifications | userId, type, readAt | userId+createdAt |
| auditLogs | actorId, gymId, action, targetId, createdAt | gymId+createdAt |

Users relate to gyms via gymUsers if multi-gym approved. Assignments snapshot plan details; payment and food logs snapshot historical values. Use integer minor currency units, UTC timestamps and explicit gym timezone for streaks. Use transactions for coupled financial or reward writes where needed. No raw card data. Define retention, consent, deletion and migration policies before implementation. Attendance uniqueness depends on approved check-in rules.
