# AWE Prototype 1.3.0 — Evidence Gaps & Actions

A lightweight, local-first continuation of AWE 1.2.0.

## What's new
- Uncovered brief sections offer a deliberate action to find or create real supporting evidence.
- Each evidence-gap action becomes a normal workspace task linked to its brief section.
- Existing task controls manage the action lifecycle: Open → In progress → Completed, with the existing blocked state.
- A section remains uncovered until a real document is linked and explicitly mapped; completing the task never counts as evidence.
- Duplicate actions for the same project section are prevented.
- Import validation and Source Integrity check evidence-action references against populated brief sections.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema; evidence actions are optional task metadata.
- No migration, deletion, or re-import required. Existing projects, briefs, documents, manual notes, citations, results, events and tasks remain intact.
- Existing Source Capture, Viewer, Search, References, Integrity, Brief Source Linking, Evidence Mapping, Evidence Coverage, task lifecycle, Dashboard and Project Intelligence.

## Privacy and hosting
- All evidence-gap calculations run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.
