# AWE 5.0.0 — Project Release Management

A lightweight, local-first project workspace with immutable release snapshots.

## What's new
- Dedicated Project Releases area for each project.
- Prepare releases from selected deliverables that have reached Approved or Published status.
- Readiness checks require at least one eligible deliverable, completed tasks linked to the selected deliverables, and valid supporting document references.
- Incomplete brief fields and unrelated blocked tasks appear as advisory warnings; they do not silently block an otherwise valid release.
- Capture an immutable snapshot of the project name, brief, plan, selected deliverable content and versions, supporting document references, and related task states.
- Move a release through Draft → In review → Approved → Published, with timestamped status history.
- Export a single Markdown release pack containing the snapshot, deliverable contents, source references, task details and release history.
- Later edits to the live project or deliverables do not alter an existing release snapshot.

## Preserved and compatible
- Existing local storage key remains `awe-workspace-v054`.
- Workspace JSON remains version 1. The `releases` collection is optional; older backups without it import as an empty collection.
- Existing projects, sources, notes, brief evidence, tasks, results, AI handoffs, deliverables, citations and histories remain intact.
- Releases are included in normal workspace JSON exports.
- No deletion or external publishing operation is introduced.
- Release snapshots preserve content and references locally; export is a Markdown file, not an external upload.

## Privacy and hosting
- All workspace operations run locally in the browser.
- No AI API, remote scripts, external fonts, telemetry, analytics, paid services or external uploads.
- Workspace data remains in local browser storage. Export backups regularly.
- Compatible with the existing installable PWA and offline shell.
