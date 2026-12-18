# AWE Prototype 0.7.0 — Source Search

A lightweight, local-first continuation of AWE 0.6.1.

## What's new
- Search the selected project's sources by title, filename, source type and full text content.
- Results update as the user types and show how many sources match.
- Search can be cleared without changing any source records.
- Matching documents and notes retain their read-only open controls.
- Search is limited to the currently selected project.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema and import validation.
- Existing projects, briefs, documents, manual notes, citations, results, events and tasks.
- Source Capture limits: 200 KB per source and 800 KB combined source content.
- Existing task lifecycle, priorities, blockers, Project Actions, Dashboard, Project Intelligence and Source Viewer.
- Existing backups remain compatible; no re-import is required.

## Privacy and hosting
- Source search and all workspace operations run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.
