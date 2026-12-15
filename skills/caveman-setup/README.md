# OpenAI-protocol wiring:

## Description

Wire a repository through the Caveman Cloud gateway so every LLM request is measured, with no behavior change. Use for "set up caveman" or adding LLM spend observability.

## What this skill does

You are wiring this repository through the Caveman gateway. Caveman is a byte-preserving LLM proxy: in record mode it measures what your app sends and what it costs, and changes nothing else. Your job is a minimal, verified integration — not a refactor.

The prompt that sent you here provides four values. Refer to them as:

## Inside this skill

- Rules (non-negotiable)
- Step 1 — Find every live LLM callsite
- Step 2 — Pick the app slug
- Step 3 — Wire each callsite
- Step 4 — Verify with one real request
- Step 5 — Report
- Caveman is live in this repo
- Failure templates (use verbatim, filled in — never soften)

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only caveman-setup
```

Manual install: copy this folder to `~/.agents/skills/caveman-setup` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
