# AWE 6.0.0 — Workspace Control Center

A lightweight, local-first project workspace with a unified, read-only overview across projects and their work.

## What's new
- Workspace Control Center summarizes every project in one view.
- Cross-project metrics show task workload, overdue/blocked items, deliverables and release activity.
- Project cards show task completion, source counts, deliverable counts, release counts and the latest release.
- Attention queue surfaces overdue tasks, blocked tasks, deliverables in review and releases awaiting approval, with direct navigation to the relevant project section.
- Recent release activity is visible across the workspace.
- The overview is derived from existing local records. It does not duplicate, move, or silently change project data.
- Existing project-specific Dashboard, Intelligence, Actions and Workspace Overview remain available.

## Preserved and compatible
- Existing local storage key remains `awe-workspace-v054`.
- Workspace JSON remains version 1. No new required data fields or migration.
- Existing projects, sources, notes, evidence maps, tasks, results, AI handoffs, deliverables, release snapshots and histories remain intact.
- All existing export/import and recovery behavior remains unchanged.

## Privacy and hosting
- All workspace operations run locally in the browser.
- No AI API, remote scripts, external fonts, telemetry, analytics, paid services or external uploads.
- Workspace data remains in local browser storage and is not synchronized between devices.
- Compatible with the existing installable PWA and offline shell.
