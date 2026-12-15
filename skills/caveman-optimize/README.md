# Evaluate an optimization observation

## Description

Turn a Caveman optimization observation into an operator-chosen candidate with a paired baseline evaluation. Use when asked to inspect or evaluate a Caveman optimization report. Needs explicit approval.

## What this skill does

Use Caveman's report-only observations as diagnostic input. They describe recorded aggregate shapes; they are not Cave Plan moves, savings estimates, implementation recipes, experiment eligibility, or proof that a code change is safe. Keep the workflow operator-chosen and evidence-first.

Require a logged-in Caveman CLI session and run:

## Inside this skill

- 1. Read the exact observations
- 2. Ask the operator to choose
- 3. Design a candidate and paired eval
- 4. Apply only the approved candidate
- 5. Report observations, not savings

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only caveman-optimize
```

Manual install: copy this folder to `~/.agents/skills/caveman-optimize` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
