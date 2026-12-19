# AWE 2.1.0 — Project Workspace

A lightweight, local-first project workspace. This release adds a unified project overview that connects the existing brief, plan, sources, evidence, tasks, results and recent activity without duplicating or moving their data.

## What's new
- A selected-project overview with live brief completeness, task progress, source counts and evidence coverage.
- Project plan steps shown alongside their matching task status.
- Recent activity and latest workflow review surfaced in the project overview.
- Shortcuts jump directly to the brief, sources, results and tasks sections.
- Convert missing plan steps into tasks directly from the overview; existing matching tasks are preserved.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema; no migration or re-import.
- Existing projects, documents, manual notes, citations, results, evidence mappings, lifecycle histories, tasks and activity remain intact.
- Existing editing, source integrity, evidence lifecycle, dashboard and task controls remain in place.
- The overview is a read-only aggregation except for the explicit plan-to-task conversion action.

## Privacy and hosting
- All workspace operations run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage. Export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's private workspace backup.
