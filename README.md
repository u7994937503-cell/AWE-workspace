# AWE Prototype 1.4.0 — Evidence Resolution

A lightweight, local-first continuation of AWE 1.3.0.

## What's new
- Uncovered brief sections offer a deliberate action to find or create real supporting evidence.
- Each evidence-gap action becomes a normal workspace task linked to its brief section.
- Evidence actions remain normal workspace tasks linked to their brief section.
- An evidence action can be completed only after a real document is linked to the brief and explicitly mapped to that section.
- Completed evidence actions protect their mapped evidence: removing the mapping or source link requires reopening the action first.
- Source Integrity reports completed evidence actions whose mapped evidence is no longer present.
- Duplicate actions for the same project section are prevented.
- Import validation and Source Integrity check evidence-action references against populated brief sections.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema; evidence actions are optional task metadata.
- No migration, deletion, or re-import required. Existing projects, briefs, documents, manual notes, citations, results, events and tasks remain intact.
- Existing Source Capture, Viewer, Search, References, Integrity, Brief Source Linking, Evidence Mapping, Evidence Coverage, task lifecycle, Dashboard and Project Intelligence.

## Privacy and hosting
- Evidence coverage and evidence-action checks run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.
