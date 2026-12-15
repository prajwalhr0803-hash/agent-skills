# Task to PR

## Description

Turns a task into a GitHub PR, then reviews and fixes it until nothing is left: worktree, branch, code, tests, PR, and up to 10 review rounds, each with a fresh ponytail-review agent that posts inline comments, which get fixed, answered and resolved. Pushes and posts on GitHub, so run it only when the user calls /ponytail-task-to-pr by name, never on your own. Accepts a ticket URL or ID, plain text, or the task discussed in the chat, or a PR link to continue an open PR.

## What this skill does

Take one task from request to a clean, reviewed PR. Leave the PR open for the user to merge.

Needs git, a GitHub repo, the `gh` CLI signed in, and the `ponytail-review` skill, which ships with ponytail.

## Inside this skill

- 1. Get the task
- 2. Worktree and branch
- 3. Implement and open the PR
- 4. Review loop
- 5. Report

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only ponytail-task-to-pr
```

Manual install: copy this folder to `~/.agents/skills/ponytail-task-to-pr` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
