# AWE Prototype 1.6.0 — Evidence Traceability

A lightweight, local-first continuation of AWE 1.5.1.

## What's new
- Evidence lifecycle events now expose the document references recorded with that event.
- From each lifecycle entry, open the exact supporting document directly in the existing read-only Source Viewer.
- Completion entries link to the document IDs captured at resolution time, not merely the current evidence map.
- If a recorded document is no longer available in the project, the history reports the unavailable reference instead of silently dropping it.
- Events that did not record document evidence are clearly identified.
- This is navigation and traceability only; it does not change evidence mappings, task statuses, or source contents.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema; no new required fields or migration.
- No deletion, reset, or re-import. Existing projects, briefs, documents, manual notes, citations, results, events, tasks and lifecycle histories remain intact.
- Existing evidence requirements, completed-evidence protection, Source Integrity, Source Capture, Viewer, Search, References, Brief Source Linking, Evidence Mapping, Evidence Coverage, task lifecycle, Dashboard and Project Intelligence.

## Privacy and hosting
- Evidence traceability runs locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.

### 1.6.0
Lifecycle history now provides direct links to the source documents captured by each event. Older lifecycle entries remain unchanged and can only open sources if their event already recorded document IDs.
