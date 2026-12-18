# AWE Prototype 1.0.0 — Brief Source Linking

A lightweight, local-first continuation of AWE 0.9.0.

## What's new
- Added Brief Source Linking for each selected project.
- Link existing document sources to the project brief using the existing `brief.sourceIds` field.
- Show the documents currently supporting the brief and open each one in the read-only Source Viewer.
- Remove a brief association with confirmation; the original document remains in Sources.
- Only documents belonging to the selected project can be linked. Manual notes remain context, not document evidence.
- Record link changes in the local activity history.
- Existing Source Integrity checks validate brief source references.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema and import validation.
- No migration or re-import required; existing `brief.sourceIds` values remain intact.
- Existing projects, briefs, documents, manual notes, citations, results, events and tasks.
- Existing Source Capture, Viewer, Search, References, Integrity, task lifecycle, Dashboard and Project Intelligence.
- Unlinking never deletes a source document.

## Privacy and hosting
- All source-link management runs locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.