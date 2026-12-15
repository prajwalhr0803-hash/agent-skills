# RTK

## Description

Token-saving CLI proxy for shell commands. Use when setting up RTK in a fresh environment, when shell output is large, or when a command should run through rtk filters instead of raw output.

## What this skill does

RTK is a CLI proxy. It filters and summarizes command output before the output reaches LLM context. Same exit codes. Same side effects. Less noise.

Run these checks first:

## Inside this skill

- Setup check
- Install the binary
- OpenCode plugin setup
- Use rtk day to day
- Files in this folder
- Boundaries

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only rtk
```

Manual install: copy this folder to `~/.agents/skills/rtk` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
