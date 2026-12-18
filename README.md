# AWE Prototype 0.8.0 — Source References

A lightweight, local-first continuation of AWE 0.7.0.

## What's new
- Workflow results now provide direct links back to the exact document or manual note they reference.
- “Open cited document” clears source search, opens the matching source viewer and scrolls it into view.
- “Open context note” does the same for manual notes.
- Document evidence and manual-note context remain visibly distinct.
- Reference navigation is read-only and does not change source records or workflow history.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema and import validation.
- Existing projects, briefs, documents, manual notes, citations, results, events and tasks.
- Source Capture limits: 200 KB per source and 800 KB combined source content.
- Existing task lifecycle, priorities, blockers, Project Actions, Dashboard, Project Intelligence, Source Viewer and Source Search.
- Existing backups remain compatible; no re-import is required.

## Privacy and hosting
- Reference navigation and all workspace operations run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.
