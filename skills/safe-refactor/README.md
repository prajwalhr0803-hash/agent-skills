# Safe refactor

## Description

Restructure code while preserving behavior. Use for extraction, consolidation, ownership moves, or cleanup where verification must bracket structural edits.

## What this skill does

Define behavior-preservation boundary and establish verification before structural edits.

Run same proof after change. Stop when behavior matches and requested structure is achieved.

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only safe-refactor
```

Manual install: copy this folder to `~/.agents/skills/safe-refactor` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
