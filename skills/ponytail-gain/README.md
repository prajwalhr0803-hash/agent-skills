# Ponytail Gain

## Description

Show ponytail's measured savings (code, cost, speed) from the benchmark. One-shot display. Use for /ponytail-gain, "what does ponytail save", "ponytail impact".

## What this skill does

Display this scoreboard when invoked. One-shot: do NOT change mode, write flag files, or persist anything.

The figures are the published agentic benchmark of Ponytail 5: headless Claude Code (Opus 5.5, default effort) on 39 tasks (feature tickets in a real FastAPI + React repo, bug fixes, security and privacy cases, small apps), 5 runs each, against the same agent without the skill. 18 of the tasks have hidden checks for correctness and safety. Each figure is the geometric mean of the per-task medians. They are measured, not computed from the current repo. Source: `benchmarks/results/2026-10-07-agentic.md` and the README.

## Inside this skill

- Scoreboard
- Honesty boundary
- Boundaries

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only ponytail-gain
```

Manual install: copy this folder to `~/.agents/skills/ponytail-gain` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
