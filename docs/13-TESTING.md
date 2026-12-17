# Testing

No application tests executed. Actual results remain not run.

| Test ID | Scenario | Expected | Actual | Status |
|---|---|---|---|---|
| TC-01 | Invalid login | Generic rejection | Not run | Pending |
| TC-02 | Member accesses owner endpoint | Denied | Not run | Pending |
| TC-03 | Cross-gym resource access | Denied if multi-gym | Not run | Pending |
| TC-04 | Duplicate payment webhook | One activation | Not run | Pending |
| TC-05 | Invalid payment signature | Rejected | Not run | Pending |
| TC-06 | Assigned workout completed | Correct log and chart | Not run | Pending |
| TC-07 | Food serving edited | Correct totals | Not run | Pending |
| TC-08 | Private diary access by another user | Denied | Not run | Pending |
| TC-09 | Duplicate reward event | Points awarded once | Not run | Pending |
| TC-10 | Planned rest day | Approved streak rule applied | Not run | Pending |
| TC-11 | Empty progress data | Accessible empty state | Not run | Pending |
| TC-12 | Backup restore | Data restored in test environment | Not run | Pending |

Unit tests for services, integration tests for API/database, E2E tests for core workflows. Use isolated test database and sandbox payments. Record command, environment, date and output. Do not mark passed without execution.
