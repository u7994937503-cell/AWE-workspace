# AWE 2.4.0 — Task Board

A lightweight, local-first project workspace. This release adds practical task discovery and organization without changing task records or existing workflows.

## What's new
- Switch between the existing filtered task list and a four-column Kanban board: Open, In progress, Blocked and Completed.
- Board cards show task priority, due date and description, with the existing task status and blocker actions.
- The list and its search, filters and sorting remain available; switching views does not change saved task data.
- Search tasks by title and description.
- Filter by status: Open, In progress, Blocked and Completed.
- Filter by priority: High, Normal and Low.
- Filter by due date: Overdue, Due today, Upcoming and No due date.
- Sort by priority, due date, newest first or oldest first.
- See how many tasks match the current filters; reset filters in one step.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema; no migration or re-import.
- Existing projects, documents, manual notes, citations, results, evidence mappings, lifecycle histories, tasks and activity remain intact.
- Existing task creation, editing, statuses, blockers, priorities, due dates and plan-to-task conversion remain available.
- Filters are temporary interface state; they do not modify saved task records.

## Privacy and hosting
- All workspace operations run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage. Export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's private workspace backup.
