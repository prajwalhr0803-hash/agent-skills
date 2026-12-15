# agent-skills

One-command agent skill setup for LLM coding agents. Installs UI design skills, Caveman voice skills, Ponytail lean-mode skills, RTK shell filtering, and custom workflow discipline skills into the standard directories your agent already reads.

No manual folder hunting. No setup instructions to repeat per machine.

## Quick start

From npm:

```bash
npx @prajwalraopersonal/agent-skills setup
```

From a clone:

```bash
node bin/setup.mjs
```

Restart your agent host after setup. Then load skills on demand by task. The full trigger table lives in `AGENTS.md` in this package. AI agents should read that file first.

RTK binary installs separately (platform-specific). The setup CLI checks for it and prints the exact next command. See `skills/rtk/SKILL.md`.

## What installs

| Group | Skills |
| --- | --- |
| UI design | better-icons, impeccable, make-interfaces-feel-better, migrate-radix-to-base, shadcn, ui-design-brain |
| Caveman | caveman, cavecrew, caveman-commit, caveman-compress, caveman-discover, caveman-evidence-review, caveman-explore, caveman-help, caveman-learn, caveman-manage, caveman-optimize, caveman-review, caveman-setup, caveman-stats, megacave, ultracave |
| Ponytail | ponytail, ponytail-audit, ponytail-debt, ponytail-gain, ponytail-help, ponytail-review, ponytail-task-to-pr |
| Workflow (custom) | investigate-first, lean-build, migration, safe-refactor, surgical-patch, verify-and-stop |
| Shell output | rtk (skill + OpenCode plugin; binary installed separately) |

36 skills total. Firecrawl and security packs are excluded on purpose. They install from their own sources.

## Setup options

```bash
agent-skills setup --dry-run          # preview only
agent-skills setup --target ~/my-skills
agent-skills setup --only caveman,ponytail,shadcn
agent-skills setup --with-rtk         # also register RTK hooks
agent-skills list
```

Default targets: `~/.agents/skills`, `~/.config/opencode/skills`, `~/.claude/skills`. Re-running overwrites same-name folders. Safe after package updates.

## For agents

Read `AGENTS.md` in this package root. It holds the setup sequence, the skill index with load triggers, cross-skill rules, and verification commands.
