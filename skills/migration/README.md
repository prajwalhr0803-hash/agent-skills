# Migration

## Description

Implement reversible compatibility-safe transitions. Use for schema, data, API, protocol, configuration, or dependency migrations requiring rollback and preservation proof.

## What this skill does

Map current readers, writers, data shape, compatibility window, and ownership before editing.

Stop after requested stage passes; do not perform later destructive contraction implicitly.

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only migration
```

Manual install: copy this folder to `~/.agents/skills/migration` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
