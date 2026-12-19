# AWE 10.0.0 — Guided Workspace

A lightweight, local-first project workspace with a simpler guided entry point and an optional Advanced view.

## What's new
- Guided is the default view. It starts with the user's goal rather than the workspace's internal architecture.
- The offline AWE Guide recommends a useful next step from the selected project's existing local data.
- Direct shortcuts open the right place to create a project, add sources, complete a brief, plan tasks, create a deliverable or prepare an external AI handoff.
- Advanced view reveals the full workspace: operations, automation, intelligence, control center, integrity checks, dashboard, releases and provenance.
- Basic terms are explained in plain language inside the workspace.
- The guide clearly distinguishes local guidance from a connected AI agent. No AI model is connected and no external processing is claimed.

## Preserved and compatible
- Existing local storage key remains `awe-workspace-v054`.
- Workspace JSON remains version 1. No migration, schema change or re-import is required.
- Existing projects, sources, notes, briefs, evidence maps, task dependencies, tasks, results, AI handoffs, deliverables, releases, automations and histories remain intact.
- Guided/Advanced preference is stored separately from project data; it does not modify workspace exports.

## Privacy and hosting
- The guide uses fixed local rules and the data already stored in the browser.
- All existing workspace operations remain local unless the user deliberately copies a prepared handoff into an external AI tool.
- No AI API, remote scripts, external fonts, telemetry, analytics, paid services or external uploads are introduced.
- Workspace data remains in local browser storage and is not synchronized between devices.
