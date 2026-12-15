# Review Caveman evidence

## Description

Read-only review of Caveman Cloud evidence: cost, Cave Score, workflows, traces, latency, errors, routing, savings. Use when asked what Caveman found or where LLM spend goes.

## What this skill does

Act as a read-only operator. Build conclusions from current Caveman data, not from repository guesses. Never start, approve, cancel, or roll back an experiment from this skill.

Never add or relabel them.

explicitly asks for payload review. Metadata, spans, timing, models, token counts, status, and optimizer attribution are enough for the default review.

organization id.

aggregate alone.

## Inside this skill

- Hard rules
- Step 1 — Load context
- Step 2 — Establish baseline
- Step 3 — Test the leading explanation with traces
- Step 4 — Inspect representative traces
- Step 5 — Report
- Caveman evidence review

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only caveman-evidence-review
```

Manual install: copy this folder to `~/.agents/skills/caveman-evidence-review` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
