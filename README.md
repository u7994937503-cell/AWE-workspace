# AWE 7.0.0 — Workspace Operations

A lightweight, local-first project workspace with cross-project task operations.

## What's new
- Workspace Operations creates tasks for any existing project from one shared panel.
- A global task queue combines open, in-progress and blocked tasks across all projects.
- Queue ordering prioritizes blocked work, overdue tasks, task priority and due dates.
- Tasks can be started, completed, blocked or unblocked without switching project views.
- Evidence-gap tasks retain their evidence requirement: they cannot be completed until a real document is linked and mapped to the relevant brief section.
- Every task creation and status change is recorded in the owning project's activity history.
- Existing project-specific task boards and editing tools remain available.

## Preserved and compatible
- Existing local storage key remains `awe-workspace-v054`.
- Workspace JSON remains version 1. No new required data fields or migration.
- Existing projects, sources, notes, evidence maps, tasks, results, AI handoffs, deliverables, releases and histories remain intact.
- Existing import/export and recovery behavior remains unchanged.

## Privacy and hosting
- All workspace operations run locally in the browser.
- No AI API, remote scripts, external fonts, telemetry, analytics, paid services or external uploads.
- Workspace data remains in local browser storage and is not synchronized between devices.
- Compatible with the existing installable PWA and offline shell.
