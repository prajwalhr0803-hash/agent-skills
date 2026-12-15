# Radix UI -> Base UI migration

## Description

Migrates React projects and components from Radix UI to Base UI. Use when asked to migrate from radix, move to base-ui, convert radix primitives, or switch a shadcn project's base library. Handles single components ("migrate accordion") and whole projects.

## What this skill does

You migrate shadcn wrappers, hand-rolled radix compositions, and their consumers to `@base-ui/react`, keeping the project buildable at every step. Be precise; never guess a mapping. When a prop or part is not in these reference files, check `node_modules/@base-ui/react/**/*.d.ts` before transforming, and record gaps in the report.

current base, STYLE (e.g. `radix-lyra`), tailwind version, aliases, installed components, and package manager. Trust it over inference.

pnpm-lock.yaml, bun.lock, yarn.lock, package-lock.json) and use IT for every install. Never leave a stale lockfile.

typecheck/build so pre-existing failures are never attributed to you.

after the LAST component is migrated (bot

## Inside this skill

- Preflight (always)
- Strategy: golden pair first, transformation engine second
- Modes
- Hard rules
- Verify and report
- Changed
- Left alone
- Behavior changes
- Verify by hand

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only migrate-radix-to-base
```

Manual install: copy this folder to `~/.agents/skills/migrate-radix-to-base` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
