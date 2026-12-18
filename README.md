# AWE Prototype 1.1.0 — Brief Evidence Mapping

A lightweight, local-first continuation of AWE 1.0.0.

## What's new
- Map each linked project document to the brief sections it supports: intended outcome, audience, constraints and success criteria.
- Evidence mappings are explicit user choices; AWE does not claim to judge document relevance automatically.
- Save mappings locally and record the change in project activity.
- Removing a document link also removes its mappings, but never deletes the document.
- Source Integrity checks evidence-map source ownership, document type, linked status and valid brief-section keys.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema and import validation.
- No migration or re-import required. The optional `brief.sourceSupport` field extends existing brief data without replacing it.
- Existing `brief.sourceIds` associations remain intact.
- Existing projects, briefs, documents, manual notes, citations, results, events and tasks.
- Existing Source Capture, Viewer, Search, References, Integrity, task lifecycle, Dashboard and Project Intelligence.
- Mapping or unmapping evidence never deletes a source document.

## Privacy and hosting
- All evidence mapping runs locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.