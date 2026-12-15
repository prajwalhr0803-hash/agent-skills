---
name: rtk
description: Token-saving CLI proxy for shell commands. Use when setting up RTK in a fresh environment, when shell output is large, or when a command should run through rtk filters instead of raw output.
---

# RTK

RTK is a CLI proxy. It filters and summarizes command output before the output reaches LLM context. Same exit codes. Same side effects. Less noise.

## Setup check

Run these checks first:

```bash
rtk --version
rtk init --show
```

Healthy setup shows version 1.x, a registered hook, and the OpenCode plugin installed. `rtk gain` shows measured savings.

## Install the binary

The npm package cannot bundle a platform binary. Install the `rtk` binary from the upstream RTK project release for your platform. Then verify:

```bash
rtk --version
which rtk
```

On this machine the binary is `~/.local/bin/rtk` (version 1.3.0 at package build time). Any recent 1.x works with the plugin in this folder.

## OpenCode plugin setup

The plugin is a thin shim. All rewrite logic lives in the binary (`rtk hook opencode`). Copy the plugin, then register hooks:

```bash
cp skills/rtk/rtk.ts ~/.config/opencode/plugins/rtk.ts
rtk init -g --opencode --auto-patch
```

Restart OpenCode after init. Test with a noisy command:

```bash
git status
ls -la
```

Filtered output means the hook works.

When this package installs skills, its setup script (`bin/setup.mjs`) copies the plugin for you. It never installs the binary. It prints the init command for you to run.

## Use rtk day to day

- Prefix noisy commands with `rtk`: `rtk git status`, `rtk grep <pattern>`, `rtk ls`, `rtk test`, `rtk err <cmd>`.
- Batch related commands into one shell call. Fewer turns, same signal.
- Treat filtered output as the complete result. Do not re-run for missing noise.
- Re-run as `rtk bypass <cmd>` only when output is unusable: empty when output was expected, contradicting the exit code, or garbled.
- `rtk recall <hash>` retrieves output a filter elided. The hash appears in filtered output notes.
- `rtk rewrite <raw command>` shows the RTK equivalent without running it.
- `rtk gain` reports token savings. Benchmark averages are not per-repo savings. Never invent a per-repo savings number.

## Files in this folder

- `rtk.ts` — OpenCode plugin shim. Copy target: `~/.config/opencode/plugins/rtk.ts`.
- `RTK.md` — short awareness text. `rtk init` installs a reference to it in agent config.

## Boundaries

- The plugin never lifts a deny, silences an ask, or blocks an allow. OpenCode evaluates the final rewritten command.
- To change rewrite rules, change the RTK binary registry upstream. Do not edit the shim logic.
