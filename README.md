# AWE 2.0.0 — Project Setup

A lightweight, local-first project workspace. This release moves AWE beyond imported demo workspaces by allowing projects and their working briefs to be created and maintained directly in the app.

## What's new
- Create a project from the Projects panel without preparing a JSON file.
- Edit the project name and brief: intended outcome, audience, constraints and success criteria.
- Add or revise a project plan as one step per line, then convert those steps into tasks using the existing task workflow.
- Record project creation and detail updates in the activity history.
- Protect mapped evidence: a brief section with mapped documents cannot be silently changed to a different claim, and a section with an evidence action cannot be cleared while that action remains.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema; all new fields are already part of the existing project shape.
- Existing projects, documents, manual notes, citations, results, evidence mappings, lifecycle histories, tasks and activity remain intact.
- No reset, deletion, migration or re-import is required.
- Existing Source Capture, Viewer, Search, References, Source Integrity, Brief Source Linking, Evidence Mapping, Evidence Coverage, Evidence Actions, Evidence Lifecycle, Evidence Traceability, Dashboard and Project Intelligence remain available.

## Privacy and hosting
- All workspace operations run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage. Export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's private workspace backup.
