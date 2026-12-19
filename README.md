# AWE 3.0.0 — AI Handoff

A lightweight, local-first project workspace. This release adds a practical bridge between project context in AWE and an AI tool chosen by the user.

## What's new
- Prepare a structured AI context packet from the selected project's brief and plan.
- Choose which project documents to include; each document is numbered so an AI response can refer to precise lines.
- Optionally include manual notes, clearly labelled as context rather than documentary evidence.
- Optionally include current tasks with status, priority, due date and description.
- Copy the prompt or download it as a Markdown file for use in any AI tool.
- Paste an externally generated response back into AWE and save it in Results & provenance.
- Saved handoffs retain the exact prompt, response, task snapshot, document references and note references.
- Open referenced documents and notes directly from the saved handoff result.

## Important boundaries
- AWE does not call an AI model, upload project data, or connect to an external AI service.
- The user chooses where to paste the context and what response to bring back.
- AI output is stored as user-supplied external content; AWE does not claim to verify its accuracy.
- Document evidence and manual-note context remain clearly distinguished.

## Preserved
- Same local storage key: `awe-workspace-v054`.
- Same version-1 JSON workspace schema; no migration or re-import.
- Existing projects, documents, manual notes, citations, results, evidence mappings, lifecycle histories, tasks and activity remain intact.
- Existing task management, filters, Kanban board, dashboard, source integrity and local workflow remain available.
- Handoff prompts and saved responses are stored locally and included in workspace exports.

## Privacy and hosting
- All workspace operations run locally in the browser.
- No remote scripts, fonts, APIs, analytics, telemetry or paid services.
- Workspace data remains in browser local storage. Export backups regularly.
- PWA installation and offline caching require HTTPS.
- This repository contains application code only, not the user's private workspace backup.
