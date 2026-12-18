# AWE Prototype 0.6.0 — Source Capture

A lightweight, local-first continuation of AWE 0.5.9.

## What's new
- Add text documents directly to the selected project from the workspace.
- Supported document formats: `.txt`, `.md` and `.csv`.
- Add manual notes directly in AWE.
- Documents remain evidence for traceable workflow citations; manual notes remain separate context.
- Source capture enforces the same 200 KB per-source and 800 KB combined source limits used by workspace validation.
- New sources are saved locally and included in workspace exports.
- No source editing or deletion is introduced in this release.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema and import validation.
- Existing projects, briefs, documents, manual notes, citations, results, events and tasks.
- Existing task lifecycle, priorities, blockers, Project Actions, Dashboard and Project Intelligence.
- Existing backups remain compatible; no re-import is required.

## Privacy and hosting
- Source capture, project intelligence and workflow reviews run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.
