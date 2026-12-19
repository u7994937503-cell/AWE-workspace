# AWE 2.2.0 — Project Execution

A lightweight, local-first project workspace. This release makes project execution actionable with direct task creation, editable task details, priorities and due dates.

## What's new
- Create tasks directly inside the selected project, without first adding a plan step.
- Add an optional description, priority and due date when creating a task.
- Edit task title, description, priority and due date after creation.
- Due dates are shown in the task list, including a clear overdue/today indication.
- Existing task status, blockers, plan-to-task conversion and evidence-action rules remain in place.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema; no migration or re-import.
- Existing projects, documents, manual notes, citations, results, evidence mappings, lifecycle histories, tasks and activity remain intact.
- Existing editing, source integrity, evidence lifecycle, dashboard and task controls remain in place.
- Task records use optional `description` and `dueDate` fields. Existing records remain valid; no migration or re-import is required.

## Privacy and hosting
- All workspace operations run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage. Export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's private workspace backup.
