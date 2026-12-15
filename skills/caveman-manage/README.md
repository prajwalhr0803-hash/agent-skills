# Manage eval-gated experiments

## Description

Inspect Caveman Cloud's experiment lifecycle and block unsafe execution. Use when asked to start, approve, cancel, promote or roll back a Caveman experiment.

## What this skill does

Treat every lifecycle change as a production control action. Read current state and results, then report one supported recommendation or block. Current agent MCP is intentionally read-only: control-api does not yet enforce a complete lifecycle transition table and evidence gate atomically.

guardrails are absent, or whose evidence reports a breach.

traffic plus provider-causal, provider-complete ledger evidence can do that.

logged-in Caveman identity and server RBAC.

`<action>:<experiment_id>` strings are agent-generatable and are not proof of human intent.

`cave_snake_code`.

## Inside this skill

- Non-negotiable gates
- Step 1 — Load project and experiment
- Step 2 — Evaluate evidence
- Step 3 — Propose one action
- Step 4 — Block unsafe execution
- Step 5 — Re-read after external operator action

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only caveman-manage
```

Manual install: copy this folder to `~/.agents/skills/caveman-manage` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
