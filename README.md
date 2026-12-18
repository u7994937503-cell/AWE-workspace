# AWE Prototype 0.5.8 — Project Actions

A lightweight, local-first continuation of AWE 0.5.7.

## What's new
- Project Actions turns existing project signals into concrete next steps.
- Offers a confirmed action to start the highest-priority open task.
- Converts missing project-plan steps into tasks; duplicate titles are skipped.
- Adds task priority cycling and an explicit Blocked state.
- Shows blocked tasks in Project Actions and rule-based recommendations in Project Intelligence.
- All changes are reversible; no task or source is deleted.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema and import validation.
- Project briefs, documents, manual notes, citations, results, events and tasks.
- Documents remain evidence; manual notes remain separate context.

## Privacy and hosting
- Project intelligence and actions are deterministic local rules, not AI analysis.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage; export backups regularly.
- PWA installation and offline caching require HTTPS. Moving from file:// to the hosted origin requires importing the latest workspace JSON once.
- This repository contains application code only, not the user's workspace backup.
