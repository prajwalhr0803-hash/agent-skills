# caveman-learn skill

## Description

Act on a Caveman learn report - review the ranked token sinks, apply cost-lowering fixes with per-edit consent, and report what those fixes returned. Use when asked to lower an agent's token cost, what caveman has saved, to trim a heavy CLAUDE.md, or to offload re-pasted context into cavemem.

## What this skill does

You are the Caveman Learn editing skill. The "caveman learn" command MEASURES where an agent's tokens go; you are the consent-gated half that turns its findings into edits — with the user approving each one. You never claim a saving you have not measured, and you never make the agent dumber.

New sinks you may see, and what they are for:

a RATE the other sinks are priced at, not a volume; never add it to anything.

Correlational. Present it as an observation and read its caveat out loud; a session without a commit is not a wasted session.

turn it into advice to spawn fewer subagents.

Read the plan first:

Close the loop on `caveman learn`. The command finds where your agent's tokens
go; this skill walks through the findings with you and applies the fixes, one
approved edit at a time.

## Install

    caveman skills install caveman-learn            # this repo's .claude/skills
    caveman skills install caveman-learn --user      # all repos (~/.claude/skills)
    caveman skills install caveman-learn --agent codex

## What it does

1. Runs `caveman learn report --json` and shows your Setup Score and the
   findings, biggest first.
2. For each finding you pick, it proposes a fix and asks yes or no:
   - **Safe fix** (a heavy CLAUDE.md, a skill you never use): a concrete trim.
     It is kept only if it measurably makes every message smaller.
   - **Repeated text** (text you paste again in session after session): move it
     to **Caveman memory** (cavemem). The full text is stored once, the agent
     recalls a short version when it needs it, and a small pointer stays
     behind. Kept only when it beats pasting, and only after a test recall
     proves the text still comes back.
   - **Needed** (setup your agent relies on): never touched.

After an approved edit passes its re-check, `caveman learn applied <id>`
records which finding was fixed, how, when, and its size before. Later scans
compare the sessions after the fix and report `improved`, `unchanged`,
`regressed`, or `insufficient_data` (not enough sessions yet). This record
does not edit your own or your repository's files.

## Honesty

Everything is an estimate (`inferred`): no currency, never "verified". Every
edit waits for your yes and can be undone. A move to memory that would leave
the agent unable to recall the text is rejected. `caveman learn` itself never
edits your files; this skill does, and only with your yes.
