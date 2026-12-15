# Agent guide — agent-skills package

Canonical setup instructions for any LLM agent. Read this file first when this package is installed or present in the workspace. It replaces manual setup instructions. The user does not need to explain where skills live or how to install them.

## One-command setup (do this first)

From npm (publishes after the maintainer pushes this repo):

```bash
npx @prajwalraopersonal/agent-skills setup
```

From a clone of this repo:

```bash
node bin/setup.mjs
```

The setup CLI copies every folder in `skills/` into the standard agent skill directories (`~/.agents/skills`, `~/.config/opencode/skills`, `~/.claude/skills`). It also copies the RTK OpenCode plugin to `~/.config/opencode/plugins/rtk.ts`. Re-running is safe. Existing same-name folders are overwritten.

Options:

| Flag | Effect |
| --- | --- |
| `--dry-run` | Print planned copies. Write nothing. |
| `--target <dir>` | Copy into one custom skills directory. RTK plugin copy is skipped. |
| `--only <a,b>` | Copy only the named skills. |
| `--with-rtk` | Also run `rtk init -g --opencode --auto-patch` when the rtk binary exists. |
| `--list` | Print bundled skill names. |

After setup, restart the agent host (OpenCode, Claude Code, or equivalent) so it discovers the skills. Then load a skill only when a task matches its description in the index below. Loading every skill up front wastes context.

## RTK binary step (manual, platform-specific)

This package cannot bundle the rtk binary (15 MB, platform-specific). The setup CLI checks for it and prints the result.

1. Run `rtk --version`. Healthy output starts with `rtk 1.`.
2. If missing, install the rtk binary from the upstream RTK project release for your platform. Verify with `rtk --version` again.
3. Run `rtk init -g --opencode --auto-patch`.
4. Restart the agent host.
5. Test with `git status` or `ls`. Filtered output means the hook works.

Skill details: `skills/rtk/SKILL.md`.

## Skill index

Load triggers are the first sentence of each SKILL.md description. Open the named folder for full instructions when a task matches.

| Skill | Group | Use when |
| --- | --- | --- |
| better-icons | UI design | Use when working with icons in any project |
| make-interfaces-feel-better | UI design | Design engineering principles for making interfaces feel polished |
| migrate-radix-to-base | UI design | Migrates React projects and components from Radix UI to Base UI |
| shadcn | UI design | Manages shadcn components and projects — adding, searching, fixing, debugging, styling, and composing UI, including chat interfaces |
| ui-design-brain | UI design | Generate production-grade UI using real component patterns and best practices from 60+ documented interface components |
| impeccable | UI design | Use when the user wants to design, redesign, shape, critique, audit, polish, simplify, harden, animate, or otherwise improve a frontend i... |
| caveman | Caveman voice and Cloud | Terse caveman voice: answer first, fluff gone, every technical fact kept |
| cavecrew | Caveman voice and Cloud | When to delegate to `cavecrew-investigator` (locate code), `cavecrew-builder` (1-2 file edit) or `cavecrew-reviewer` (diff review) instea... |
| caveman-commit | Caveman voice and Cloud | Write a Conventional Commits message compressed to intent only |
| caveman-compress | Caveman voice and Cloud | Compress a memory file such as CLAUDE.md or a todo list into caveman format to save input tokens, keeping a readable backup |
| caveman-discover | Caveman voice and Cloud | Find and label every LLM workflow in the repository so Caveman Cloud groups spend by workflow instead of one bucket |
| caveman-evidence-review | Caveman voice and Cloud | Read-only review of Caveman Cloud evidence: cost, Cave Score, workflows, traces, latency, errors, routing, savings |
| caveman-explore | Caveman voice and Cloud | Read-only repository explorer for cold-start orientation, broad cross-file localization, or when a direct search failed |
| caveman-help | Caveman voice and Cloud | Quick-reference card for the three caveman skills and their commands |
| caveman-learn | Caveman voice and Cloud | Act on a Caveman learn report - review the ranked token sinks, apply cost-lowering fixes with per-edit consent, and report what those fix... |
| caveman-manage | Caveman voice and Cloud | Inspect Caveman Cloud's experiment lifecycle and block unsafe execution |
| caveman-optimize | Caveman voice and Cloud | Turn a Caveman optimization observation into an operator-chosen candidate with a paired baseline evaluation |
| caveman-review | Caveman voice and Cloud | Compressed code review - one line per finding with location, problem and fix |
| caveman-setup | Caveman voice and Cloud | Wire a repository through the Caveman Cloud gateway so every LLM request is measured, with no behavior change |
| caveman-stats | Caveman voice and Cloud | Show recorded output and cache-read token usage and mode attribution for the current Claude Code session, or locate the host's native usa... |
| megacave | Caveman voice and Cloud | Caveman in Classical Chinese: 文言文 register, far fewer characters, technical terms verbatim |
| ultracave | Caveman voice and Cloud | Caveman at maximum compression: fragments, one word when one word is enough, each fact once |
| ponytail | Ponytail lean mode | Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read |
| ponytail-audit | Ponytail lean mode | Quality audit of a whole repo: bugs, security holes, what breaks under real load, risky code without tests, slow paths, and what to delet... |
| ponytail-debt | Ponytail lean mode | List every `shortcut:` comment (and older `ponytail:` ones) as a debt ledger |
| ponytail-gain | Ponytail lean mode | Show ponytail's measured savings (code, cost, speed) from the benchmark |
| ponytail-help | Ponytail lean mode | Quick reference for ponytail levels, skills and commands |
| ponytail-review | Ponytail lean mode | Quality review of a change: is the logic right, is it safe, does it hold under real load, is risky code tested, is it fast enough, and is... |
| ponytail-task-to-pr | Ponytail lean mode | Turns a task into a GitHub PR, then reviews and fixes it until nothing is left: worktree, branch, code, tests, PR, and up to 10 review ro... |
| investigate-first | Workflow discipline (custom) | Diagnose ambiguous failures before editing |
| lean-build | Workflow discipline (custom) | Build feature work with high overbuilding risk |
| migration | Workflow discipline (custom) | Implement reversible compatibility-safe transitions |
| safe-refactor | Workflow discipline (custom) | Restructure code while preserving behavior |
| surgical-patch | Workflow discipline (custom) | Fix bugs and small behavior changes at the narrowest responsible layer |
| verify-and-stop | Workflow discipline (custom) | Prove existing work meets acceptance conditions without expanding scope |
| rtk | Shell output (RTK) | Token-saving CLI proxy for shell commands |

## Rules that apply across skills

- A stub skill is never coverage. Empty SKILL.md stubs teach nothing. This package ships content skills only.
- Caveman: terse voice, answer first, facts verbatim. Active only when the user asks for caveman mode. Persisted artifacts (code, commits, docs) stay in plain prose.
- Ponytail: smallest complete change, name skipped work and risk in the reply. Respect the active level (lite, full, ultra).
- UI work: follow the shadcn skill rules and the anti-slop constraints in `skills/shadcn` references when present. Semantic tokens only. No banned fonts, indigo/purple gradients, sparkle icons, or shadow-lg defaults.
- RTK: treat filtered output as complete. Use `rtk bypass` only when output is unusable.
- File discipline: keep files focused. Split by job, not by line count. Prefer deleting code over adding layers.

## Verify the install

```bash
agent-skills list                        # bundled names
ls ~/.agents/skills | wc -l              # includes pre-existing skills
rtk --version                            # binary check
rtk init --show                          # hook and plugin status
git status                               # filtered output smoke test
```

## Package layout

```
skills/<name>/     One folder per skill. SKILL.md holds agent instructions. README.md is the human-readable doc for people browsing the folder.
bin/setup.mjs      Setup CLI. No dependencies. Node 18+.
AGENTS.md          This file. Canonical for LLM agents.
README.md          Human quickstart.
```

Excluded on purpose: firecrawl skill family, security skill packs, and empty stub skills from local manifests. Those install from their own sources.
