# Requirements

Status: Draft; core feature intent confirmed in conversation, business rules pending.

| ID | Functional requirement | Acceptance criterion (proposed) |
|---|---|---|
| FR-01 | Authentication and roles | Unauthorized requests are rejected server-side |
| FR-02 | Membership and payment history | Member sees own membership and recorded transactions |
| FR-03 | Exercise assignment | Authorized owner assigns tasks; member records completion |
| FR-04 | Exercise guidance | Searchable instructions and reviewed reference links are available |
| FR-05 | Food diary | Member can add, edit and remove own meal entries |
| FR-06 | Progress | Charts reflect workout logs and selected date range |
| FR-07 | Rewards and streaks | Eligible events award points once; recovery rules respected |
| FR-08 | Leaderboard | Eligible consenting members see rankings without private health data |

## Roles
Owner and member are confirmed. Trainer and super admin are proposals. Define permissions before implementation.

## Non-functional requirements
Server-side authorization, input validation, accessible responsive UI, secure secrets, privacy controls, recoverable backups, structured logs and automated tests. Performance targets and retention periods require approval.

## Business rules to approve
- [ ] Single gym or multi-gym; onboarding and role permissions.
- [ ] Online payments, offline records, refunds and renewal rules.
- [ ] Attendance verification and membership expiry behavior.
- [ ] Workout assignment, completion and editing permissions.
- [ ] Nutrition fields, target age and consent to share records.
- [ ] Leaderboard scope, opt-in, points caps, rest days and reward redemption.
- [ ] Budget, team size, deadline and MVP scope.

Exercise guidance is educational, not diagnosis or a guarantee of injury prevention. Do not reward excessive exercise or weight loss. Avoid restrictive nutrition targets for minors.
