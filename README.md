# AWE 8.0.0 — Workspace Intelligence

A lightweight, local-first project workspace with explicit cross-project task dependencies and explainable operational analysis.

## What's new
- Workspace Intelligence shows tasks ready to advance, tasks waiting on dependencies, explicitly blocked work and overdue work.
- Every recommendation is explainable from recorded status, priority, due date and dependency data; no opaque score or inferred relationship is used.
- Tasks can explicitly depend on tasks in the same or another project, managed from the task editor.
- A task cannot start or complete while its recorded prerequisites remain unfinished.
- Circular dependencies are rejected. A prerequisite cannot be reopened or blocked while completed downstream work still depends on it.
- Workspace Operations shows dependency waits and prevents invalid completion.
- Import validation checks dependency references, uniqueness, graph cycles and completed-task consistency.

## Preserved and compatible
- Existing local storage key remains `awe-workspace-v054`.
- Workspace JSON remains version 1. The optional `dependsOn` task field defaults to an empty list when absent; no migration or re-import is required.
- Existing projects, sources, notes, evidence maps, tasks, results, AI handoffs, deliverables, releases and histories remain intact.
- Existing task workflows, evidence-gap safeguards, release snapshots, export and recovery behavior remain available.

## Privacy and hosting
- All analysis and task operations run locally in the browser.
- No AI API, remote scripts, external fonts, telemetry, analytics, paid services or external uploads.
- Workspace data remains in local browser storage and is not synchronized between devices.
- Compatible with the existing installable PWA and offline shell.
