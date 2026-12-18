# AWE Prototype 1.2.0 — Evidence Coverage

A lightweight, local-first continuation of AWE 1.1.0.

## What's new
- Evidence Coverage summarizes which brief sections have at least one explicitly mapped document.
- Shows a coverage percentage and per-section covered / no-evidence status.
- Lists the documents mapped to each section with direct open controls.
- Coverage is calculated only from user-saved evidence mappings; no semantic or automatic relevance claims are made.
- Import validation now checks optional evidence maps for valid linked document IDs and supported brief-section keys.
- Source Integrity continues to inspect evidence-map references.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema and existing brief/source link fields.
- No migration or re-import required; old backups without evidence maps remain compatible.
- Existing projects, briefs, documents, manual notes, citations, results, events and tasks.
- Existing Source Capture, Viewer, Search, References, Integrity, Brief Source Linking, Evidence Mapping, task lifecycle, Dashboard and Project Intelligence.
- No source documents or brief text are changed by the coverage view.

## Privacy and hosting
- All coverage calculations run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.