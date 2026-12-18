# AWE Prototype 0.6.1 — Source Viewer

A lightweight, local-first continuation of AWE 0.6.0.

## What's new
- Open and read each document or manual note directly from the selected project's Sources list.
- Source content is displayed as plain text in an expandable, read-only view.
- Text is safely escaped before display; source content is never interpreted as HTML.
- Documents remain evidence; manual notes remain separate context.
- No source editing or deletion is introduced in this release.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema and import validation.
- Existing projects, briefs, documents, manual notes, citations, results, events and tasks.
- Source Capture limits: 200 KB per source and 800 KB combined source content.
- Existing task lifecycle, priorities, blockers, Project Actions, Dashboard and Project Intelligence.
- Existing backups remain compatible; no re-import is required.

## Privacy and hosting
- Source viewing, capture, project intelligence and workflow reviews run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.
