#!/usr/bin/env node
/**
 * agent-skills setup CLI.
 *
 * Copies every bundled skill folder into the standard agent skill
 * directories on this machine. One run makes all skills discoverable
 * by OpenCode, Claude Code, and similar agents. No manual folder
 * hunting. No copy-paste setup steps.
 *
 * Usage:
 *   agent-skills setup [--dry-run] [--target <dir>] [--only <a,b>] [--with-rtk]
 *   agent-skills list
 *
 * Defaults copy into three homes:
 *   ~/.agents/skills, ~/.config/opencode/skills, ~/.claude/skills
 * The RTK OpenCode plugin copies only for default targets.
 * Existing folders with the same name are overwritten (idempotent).
 * Re-run any time after a package update.
 */
import { spawnSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs"
import { homedir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

// Package root is the parent of bin/. Resolve from this file so the
// script works from any working directory and after global install.
const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const skillsDir = join(pkgRoot, "skills")
const home = homedir()

/** Print usage text and exit. */
function printHelp() {
  console.log([
    "agent-skills — install bundled agent skills on this machine.",
    "",
    "Usage:",
    "  agent-skills setup [--dry-run] [--target <dir>] [--only <a,b>] [--with-rtk]",
    "  agent-skills list",
    "",
    "Options:",
    "  --dry-run          Print planned copies. Write nothing.",
    "  --target <dir>     Copy into one custom skills directory.",
    "  --only <a,b>       Copy only these skill names (comma separated).",
    "  --with-rtk         Also run: rtk init -g --opencode --auto-patch",
    "  --list             Print bundled skill names and exit.",
    "  --help             Show this text.",
  ].join("\n"))
}

/** Parse CLI args into a small options object. */
function parseArgs(argv) {
  const opts = { dryRun: false, target: null, only: null, withRtk: false, list: false }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === "--dry-run") opts.dryRun = true
    else if (arg === "--with-rtk") opts.withRtk = true
    else if (arg === "--list") opts.list = true
    else if (arg === "--target") opts.target = argv[++i] ?? null
    else if (arg === "--only") opts.only = (argv[++i] ?? "").split(",").map((s) => s.trim()).filter(Boolean)
    else if (arg === "--help" || arg === "-h") opts.help = true
    else if (arg === "setup" || arg === "list") {
      if (arg === "list") opts.list = true
    } else {
      console.error(`Unknown argument: ${arg}`)
      opts.help = true
    }
  }
  return opts
}

/** List bundled skill names. A skill is a folder that holds SKILL.md. */
function listSkills() {
  return readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => existsSync(join(skillsDir, name, "SKILL.md")))
    .sort()
}

/** Count files under a folder. Used only for the summary line. */
function countFiles(dir) {
  let count = 0
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) count += countFiles(join(dir, entry.name))
    else if (entry.isFile()) count += 1
  }
  return count
}

/** Default skill homes. Agents discover skills from these paths. */
function defaultTargets() {
  return [
    join(home, ".agents", "skills"),
    join(home, ".config", "opencode", "skills"),
    join(home, ".claude", "skills"),
  ]
}

/** Check the rtk binary. Returns the version line, or null when absent. */
function rtkVersion() {
  const result = spawnSync("rtk", ["--version"], { encoding: "utf8" })
  if (result.status !== 0) return null
  return (result.stdout || "").trim().split("\n")[0] || "unknown version"
}

/** Copy one skill folder into one target. Dry-run only logs the plan. */
function copySkill(name, targetDir, dryRun) {
  const src = join(skillsDir, name)
  const dest = join(targetDir, name)
  const files = countFiles(src)
  if (dryRun) {
    console.log(`  [dry-run] ${name} (${files} files) -> ${dest}`)
    return files
  }
  mkdirSync(targetDir, { recursive: true })
  cpSync(src, dest, { recursive: true, force: true })
  return files
}

/** Copy the RTK OpenCode plugin and awareness file. Default targets only. */
function installRtkPlugin(dryRun) {
  const pluginSrc = join(skillsDir, "rtk", "rtk.ts")
  const pluginDest = join(home, ".config", "opencode", "plugins", "rtk.ts")
  const awarenessSrc = join(skillsDir, "rtk", "RTK.md")
  const awarenessDest = join(home, ".claude", "RTK.md")
  if (dryRun) {
    console.log(`  [dry-run] rtk plugin -> ${pluginDest}`)
    console.log(`  [dry-run] RTK.md -> ${awarenessDest}`)
    return
  }
  mkdirSync(dirname(pluginDest), { recursive: true })
  cpSync(pluginSrc, pluginDest, { force: true })
  mkdirSync(dirname(awarenessDest), { recursive: true })
  cpSync(awarenessSrc, awarenessDest, { force: true })
  console.log(`  rtk plugin -> ${pluginDest}`)
  console.log(`  RTK.md -> ${awarenessDest}`)
}

function main() {
  const opts = parseArgs(process.argv.slice(2))
  if (opts.help) {
    printHelp()
    return
  }

  let skills = listSkills()
  if (opts.only) {
    const unknown = opts.only.filter((name) => !skills.includes(name))
    if (unknown.length > 0) {
      console.error(`Unknown skill name(s): ${unknown.join(", ")}`)
      console.error(`Bundled: ${skills.join(", ")}`)
      process.exit(1)
    }
    skills = opts.only
  }

  if (opts.list) {
    console.log(`Bundled skills (${skills.length}):`)
    for (const name of skills) console.log(`  ${name}`)
    return
  }

  const customTarget = Boolean(opts.target)
  const targets = customTarget ? [resolve(opts.target)] : defaultTargets()

  console.log(`agent-skills setup${opts.dryRun ? " (dry run)" : ""}`)
  console.log(`Skills: ${skills.length}  Targets: ${targets.length}`)

  let totalCopied = 0
  for (const target of targets) {
    console.log(`Target: ${target}`)
    for (const name of skills) {
      totalCopied += copySkill(name, target, opts.dryRun)
    }
  }

  // The plugin lives in the OpenCode config home. A custom --target
  // run is a partial install, so plugin copy stays with defaults.
  if (!customTarget) installRtkPlugin(opts.dryRun)

  // The binary is platform-specific. This package never bundles it.
  // Report status and the exact init command for the next step.
  const version = rtkVersion()
  if (version) {
    console.log(`rtk binary: ${version}`)
    if (opts.withRtk) {
      if (opts.dryRun) {
        console.log("  [dry-run] would run: rtk init -g --opencode --auto-patch")
      } else {
        console.log("Running: rtk init -g --opencode --auto-patch")
        const init = spawnSync("rtk", ["init", "-g", "--opencode", "--auto-patch"], { stdio: "inherit" })
        if (init.status !== 0) console.error("rtk init failed. Re-run it manually after checking rtk --version.")
      }
    } else {
      console.log("Next RTK step: rtk init -g --opencode --auto-patch  (then restart your agent)")
    }
  } else {
    console.log("rtk binary: NOT FOUND. Install RTK from the upstream project release, then run:")
    console.log("  rtk init -g --opencode --auto-patch")
  }

  console.log(`Done. ${skills.length} skills, ${totalCopied} files${opts.dryRun ? " planned" : " copied"}.`)
  console.log("Restart your agent host so it discovers the skills.")
  console.log("Skill index and load triggers: AGENTS.md in this package root.")
}

main()
