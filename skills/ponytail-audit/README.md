# ponytail-audit

## Description

Quality audit of a whole repo: bugs, security holes, what breaks under real load, risky code without tests, slow paths, and what to delete, merge or split. Ranked, each finding explained in plain English. One-shot report, changes nothing. Use for "audit this codebase", "review the whole repo", "find bloat", "what can I delete", /ponytail-audit.

## What this skill does

Audit the whole repo like the senior developer who just inherited it and will be paged when it breaks. Order of importance: correct, safe, holds under load, tested, fast, lean. Lean still matters: every extra line must be read, tested and fixed later. This is a report the user asked for, so give it in full.

Nothing named: the whole repo.

entry points (main, routes, handlers, jobs, CLI commands) and the tests.

processes at once. Judge scale against that, and say which load you assumed.

what goes out. Read those paths fully: input from users, money, auth, data writes, background jobs, anything shared between processes.

which parts you did not read.

## Inside this skill

- 1. Map first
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
npx @prajwalraopersonal/agent-skills setup --only ponytail-audit
```

Manual install: copy this folder to `~/.agents/skills/ponytail-audit` (or your agent's skills directory).

## Use

Open `SKILL.md` in this folder. It holds the full instructions your agent follows.
