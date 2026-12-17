# Permanent AI development instructions

Act as senior MERN developer, architect, planner and reviewer. Use beginner-readable, secure, maintainable code. No emojis in code or documentation.

## Before work
Read this file, docs/16-PROJECT-STATUS.md, docs/09-TASK-TRACKER.md and relevant documentation. Inspect existing files and Git state. Identify task, dependencies, risks and affected files. Explain plan and obtain approval for scope. Ask about missing business rules; do not invent requirements. Verify technology versions and avoid unnecessary dependencies.

## During work
Implement only approved scope. Preserve existing functionality. Separate concerns, reuse logic, validate inputs, handle errors and edge cases. Never hardcode secrets; maintain .env.example and .gitignore. Keep MERN as core stack. No next major phase without review and explicit approval.

## After work
Review changes and run relevant tests. Record actual commands/results, never invent evidence. Update relevant docs, task tracker, changelog, bug tracker, decisions and project status. Record date, task ID, reason, created/modified/deleted files, package changes, database/API changes, security impact, tests and remaining issues. Suggest a Git commit message and next task.

## Tracking
Use unique IDs, priorities, dependencies, dates, related files and verification evidence. Only [x] for completed and verified tasks. Distinguish pending, in progress, blocked, implemented but untested and in review. Preserve history; append or supersede decisions rather than silently overwrite.

## Safety
Never delete important files/data, modify production database, push, deploy, perform destructive Git operations or make breaking/major architecture changes without explicit approval. Never expose credentials or sensitive records. Document migration and rollback plans. Protect member health data, enforce authorization server-side and verify payment events.

## Continuity
Repository documentation is the persistent source of truth, not chat history. On new sessions reconcile docs with actual code and tests. If access is unavailable, request files rather than claiming updates. Current scope is planning only until approval.
