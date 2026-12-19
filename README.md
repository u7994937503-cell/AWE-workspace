# AWE 9.0.0 — Workspace Automation

A lightweight, local-first project workspace with opt-in, rule-based task completion automations.

## What's new
- Configure rules that trigger when a task is completed.
- Each rule can apply to one project or all projects.
- A rule creates a follow-up task in the same project as the completed task, using a user-defined title, description and priority.
- Use the `{task}` token in the follow-up title or description to insert the completed task's title.
- Each rule runs at most once per source task, preventing duplicate follow-ups when a task is reopened and completed again.
- Rules can be enabled or disabled at any time.
- Automation-created tasks are clearly marked in their local activity history.
- Rules run synchronously only when a user changes a task to Completed through AWE; no background jobs are used.

## Preserved and compatible
- Existing local storage key remains `awe-workspace-v054`.
- Workspace JSON remains version 1. The optional `automationRules` collection defaults to empty when absent; no migration or re-import is required.
- Existing projects, sources, notes, evidence maps, task dependencies, tasks, results, AI handoffs, deliverables, releases and histories remain intact.
- Existing evidence safeguards, dependency checks, release snapshots, export and recovery behavior remain available.

## Privacy and hosting
- All rules execute locally in the browser.
- No AI API, remote scripts, external fonts, telemetry, analytics, paid services or external uploads.
- Workspace data remains in local browser storage and is not synchronized between devices.
- Automations are explicit, visible, opt-in and disableable.
