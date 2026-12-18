# AWE Prototype 0.9.0 — Source Integrity

A lightweight, local-first continuation of AWE 0.8.0.

## What's new
- Added a workspace-wide, read-only Source Integrity check.
- Checks project and source IDs, project ownership, brief source links, workflow document citations, citation line/excerpt accuracy, manual-note context snapshots, task project links and activity project links.
- Separately reports sources that are not yet linked to a brief or saved workflow result. These are informational, not errors.
- The check runs only when requested and does not edit, delete, repair or reassign any records.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema and import validation.
- Existing projects, briefs, documents, manual notes, citations, results, events and tasks.
- Existing Source Capture, Viewer, Search and References.
- Existing task lifecycle, priorities, blockers, Project Actions, Dashboard and Project Intelligence.
- Existing backups remain compatible; no re-import is required.

## Privacy and hosting
- Integrity checks run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.
