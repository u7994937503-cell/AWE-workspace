# AWE Prototype 1.5.1 — Evidence Lifecycle

A lightweight, local-first continuation of AWE 1.4.0.

## What's new
- Evidence-gap actions now keep a chronological lifecycle history: created, started, evidence updated, completed and reopened.
- Each completion records a snapshot of the document IDs mapped to the relevant brief section at resolution time.
- Evidence Coverage shows the latest lifecycle entries and the number of evidence sources recorded when an action was completed.
- Source Integrity checks lifecycle-history structure and flags completed actions whose recorded resolution evidence is no longer mapped.
- Import validation accepts older workspaces unchanged and validates optional lifecycle metadata when present.
- Lifecycle history is capped at the latest 100 entries per evidence action to keep the local workspace lightweight.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema; lifecycle details are optional metadata inside existing evidence actions.
- No migration, deletion, or re-import required. Existing projects, briefs, documents, manual notes, citations, results, events and tasks remain intact.
- Existing evidence requirements, completed-evidence protection, Source Integrity, Source Capture, Viewer, Search, References, Brief Source Linking, Evidence Mapping, Evidence Coverage, task lifecycle, Dashboard and Project Intelligence.

## Privacy and hosting
- Evidence lifecycle tracking and integrity checks run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's workspace backup.


### 1.5.1

Legacy evidence actions now display a clear note explaining that lifecycle history is recorded only from AWE 1.5.0 onward; earlier activity is not reconstructed. Existing workspace data and mappings remain unchanged.
