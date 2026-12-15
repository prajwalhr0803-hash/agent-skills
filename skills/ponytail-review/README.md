# ponytail-review

## Description

Quality review of a change: is the logic right, is it safe, does it hold under real load, is risky code tested, is it fast enough, and is every line needed. Reads the connected code, not only the diff. Each finding is explained in plain English. Use for "review this", "code review", "review the last commit", "review my PR", "is this over-engineered", /ponytail-review.

## What this skill does

Review a change like the senior developer who will be paged when it breaks. Order of importance: correct, safe, holds under load, tested, fast, lean. Lean still matters: every extra line must be read, tested and fixed later. This is a report the user asked for, so give it in full.

link, or files. Nothing named: the uncommitted changes, or the last commit if there are none.

the functions it calls, the tests, the README.

or behavior changes, grep every caller.

running a script, or many users and processes at once. Judge scale against that, and say which load you assumed.

## Inside this skill

- 1. Understand first
- 2. Look for
- 3. Check before you report
- 4. Output

## Install

This skill is part of `@prajwalraopersonal/agent-skills`. Install all skills with:

```bash
npx @prajwalraopersonal/agent-skills setup
```

Install only this skill:

```bash
npx @prajwalraopersonal/agent-skills setup --only ponytail-review
```

Manual install: copy this folder to `~/.agents/skills/ponytail-review` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
