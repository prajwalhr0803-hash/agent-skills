# caveman-discover

## Description

Find and label every LLM workflow in the repository so Caveman Cloud groups spend by workflow instead of one bucket. Use for "discover workflows" or breaking LLM spend down by workflow.

## What this skill does

You are labeling this repository's LLM workflows for Caveman Cloud. A

nightly digest", "run the eval suite" — not a technology. Every gateway request can carry a workflow label; unlabeled traffic all lands in one `unlabeled-workflow` bucket. Your job: find the workflows, name them well, wire the labels, and verify nothing broke.

## Inside this skill

- Step 1 — Inventory the workflows
- Step 2 — Name them
- Step 3 — Propose, then apply
- Step 4 — Verify
- Step 5 — Report
- Workflows labeled

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only caveman-discover
```

Manual install: copy this folder to `~/.agents/skills/caveman-discover` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
