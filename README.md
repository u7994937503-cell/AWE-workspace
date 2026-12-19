# AWE 4.0.0 — Project Delivery

A lightweight, local-first project workspace that now stores concrete project outputs as first-class records.

## What's new
- Dedicated Deliverables area inside each project.
- Create deliverables directly in AWE: documents, written content, designs, research and other outputs.
- Manage lifecycle states: Draft, In review, Approved and Published.
- Edit deliverables with automatic version snapshots; the previous title, type, status, content and links are retained in a version history (up to 100 snapshots per deliverable).
- Link deliverables to supporting project documents and related tasks.
- Open linked source documents directly from a deliverable.
- Export an individual deliverable as Markdown with project metadata, status, version, supporting sources and related tasks.
- Source Integrity now checks deliverable project, source and task references.

## Preserved and compatible
- Existing local storage key remains `awe-workspace-v054`.
- Workspace JSON remains version 1. The new `deliverables` collection is optional; older backups without it import as an empty collection.
- Existing projects, sources, notes, brief evidence, tasks, results, AI handoffs, citations, histories and activity remain intact.
- Existing deliverables are included in normal workspace JSON exports.
- No deletion function is introduced for deliverables; previous versions remain recoverable.
- Deliverable content is capped at 500 KB per item; version history is capped at 100 snapshots per item.

## Privacy and hosting
- All workspace operations run locally in the browser.
- No AI API, remote scripts, external fonts, telemetry, analytics, paid services or external uploads.
- Deliverables and workspace data remain in local browser storage. Export backups regularly.
- Compatible with the existing installable PWA and offline shell.
