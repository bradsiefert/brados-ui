#!/usr/bin/env node
/**
 * Cut an annotated git tag for the installable brados-ui package.
 *
 *   node scripts/release.mjs
 *   node scripts/release.mjs patch
 *   node scripts/release.mjs minor
 *   node scripts/release.mjs major
 */

import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const bumpKinds = new Set(["patch", "minor", "major"])
const versionFiles = [
  "packages/ui/package.json",
  "package.json",
  "apps/playground/package.json",
  "apps/starter/package.json",
]

function fail(message) {
  console.error(message)
  process.exit(1)
}

function git(args, options = {}) {
  return execFileSync("git", args, {
    cwd: root,
    encoding: "utf8",
    ...options,
  }).trim()
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"))
}

function writeVersion(relativePath, version) {
  const filePath = path.join(root, relativePath)
  const pkg = readJson(relativePath)
  pkg.version = version
  fs.writeFileSync(filePath, `${JSON.stringify(pkg, null, 2)}\n`)
}

function parseVersion(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version)
  if (!match) {
    fail(`packages/ui version must be x.y.z, got ${version}`)
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
  }
}

function bumpVersion(version, kind) {
  const parts = parseVersion(version)
  switch (kind) {
    case "major":
      return `${parts.major + 1}.0.0`
    case "minor":
      return `${parts.major}.${parts.minor + 1}.0`
    case "patch":
      return `${parts.major}.${parts.minor}.${parts.patch + 1}`
    default: {
      const exhaustive = kind
      fail(`Unknown bump: ${exhaustive}`)
    }
  }
}

function tagExistsLocally(tag) {
  try {
    git(["rev-parse", "-q", "--verify", `refs/tags/${tag}`])
    return true
  } catch {
    return false
  }
}

function tagExistsRemotely(tag) {
  const output = git(["ls-remote", "--tags", "origin", `refs/tags/${tag}`])
  return output.length > 0
}

const bump = process.argv[2]
if (bump && !bumpKinds.has(bump)) {
  fail("Usage: node scripts/release.mjs [patch|minor|major]")
}

if (git(["status", "--porcelain"])) {
  fail("Working tree is dirty. Commit or stash changes before releasing.")
}

const branch = git(["rev-parse", "--abbrev-ref", "HEAD"])
if (branch !== "main") {
  fail(`Releases must be cut from main, not ${branch}.`)
}

git(["fetch", "origin", "main", "--tags"])

if (git(["rev-parse", "HEAD"]) !== git(["rev-parse", "origin/main"])) {
  fail("HEAD is not on origin/main. Push main before tagging.")
}

const uiVersion = readJson("packages/ui/package.json").version
let version = uiVersion

if (bump) {
  version = bumpVersion(uiVersion, bump)
  for (const relativePath of versionFiles) {
    writeVersion(relativePath, version)
  }
  git(["add", ...versionFiles])
  git(["commit", "-m", `Release v${version}.`])
}

const tag = `v${version}`
if (tagExistsLocally(tag) || tagExistsRemotely(tag)) {
  fail(`Tag ${tag} already exists.`)
}

if (bump) {
  git(["push", "origin", "HEAD:main"])
}

git(["tag", "-a", tag, "-m", `brados-ui ${version}`])
git(["push", "origin", tag])
console.log(`Released ${tag}`)
