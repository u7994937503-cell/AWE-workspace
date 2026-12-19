# AWE 10.2.0 — Learning Mode

A lightweight, local-first project workspace with a simpler guided entry point, contextual section help and an optional Advanced view.

## What's included
- Guided is the default view. It starts with the user's goal rather than the workspace's internal architecture.
- The offline AWE Guide recommends a useful next step from the selected project's existing local data.
- Direct shortcuts open the right place to create a project, add sources, complete a brief, plan tasks, create a deliverable or prepare an external AI handoff.
- Collapsible, plain-language help is now available inside every main workspace area, including advanced operations, automation, intelligence, integrity, delivery and release management.
- Basic terms are explained in the guide.
- Advanced view reveals the full workspace.
- Learning Mode provides seven practical lessons that open the relevant workspace areas and let users track completion locally.
- Learning progress is stored in the existing version 1 workspace data and travels with JSON backups.

## Truthful capability boundaries
- The guide and contextual help work locally and offline; they are not connected AI agents.
- Project Intelligence and Workspace Intelligence are deterministic, rule-based local checks.
- AI Handoff prepares information for a third-party AI tool selected and operated by the user. AWE does not connect to that provider or send information automatically.
- The current Learning Mode is a general practical introduction; age-specific modes and conversational AI agents remain future development.\n- A separate server-side endpoint skeleton for the Romanian Learning pilot exists under `server/learning/`, but it is not deployed, configured or included in the public Pages artifact. It has no AI provider, session store or live API route.

## Preserved and compatible
- Existing local storage key remains `awe-workspace-v054`.
- Workspace JSON remains version 1. No migration, schema change or re-import is required.
- Existing projects, sources, notes, briefs, evidence maps, task dependencies, tasks, results, AI handoffs, deliverables, releases, automations and histories remain intact.
- Guided/Advanced preference remains stored separately from project data.

## Privacy and hosting
- Workspace data remains in local browser storage and is not synchronised between devices.
- The public PWA has no AI API connection, remote scripts, external fonts, telemetry, analytics, paid services or external uploads. The server-side endpoint skeleton is inactive and requires a separately chosen and secured host before it can receive requests.
