#!/usr/bin/env node
/**
 * Rewrite package-owned `@/` imports to relative paths so consumers
 * do not need to alias `@` at `brados-ui`.
 *
 *   node scripts/rewrite-package-imports.mjs
 */

import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const packageRoot = path.join(root, "packages", "ui")

const targets = [
  path.join(packageRoot, "components"),
  path.join(packageRoot, "hooks"),
  path.join(packageRoot, "lib"),
]

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) {
    return files
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(fullPath, files)
      continue
    }
    if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
      files.push(fullPath)
    }
  }

  return files
}

function toRelative(fromFile, absoluteTarget) {
  let relative = path.relative(path.dirname(fromFile), absoluteTarget)
  if (!relative.startsWith(".")) {
    relative = `./${relative}`
  }
  return relative.replaceAll("\\", "/")
}

function resolveAlias(specifier) {
  if (specifier === "@/lib/utils") {
    return path.join(packageRoot, "lib", "utils")
  }
  if (specifier.startsWith("@/lib/")) {
    return path.join(packageRoot, "lib", specifier.slice("@/lib/".length))
  }
  if (specifier.startsWith("@/hooks/")) {
    return path.join(packageRoot, "hooks", specifier.slice("@/hooks/".length))
  }
  if (specifier.startsWith("@/components/ui/")) {
    return path.join(
      packageRoot,
      "components",
      "ui",
      specifier.slice("@/components/ui/".length),
    )
  }
  if (specifier.startsWith("@/components/")) {
    return path.join(
      packageRoot,
      "components",
      specifier.slice("@/components/".length),
    )
  }
  return null
}

function rewriteFile(filePath) {
  const source = fs.readFileSync(filePath, "utf8")
  const next = source.replaceAll(
    /from\s+["'](@\/[^"']+)["']/g,
    (match, specifier) => {
      const resolved = resolveAlias(specifier)
      if (!resolved) {
        return match
      }
      return match.replace(specifier, toRelative(filePath, resolved))
    },
  )

  if (next !== source) {
    fs.writeFileSync(filePath, next)
    return true
  }

  return false
}

const rewritten = []
for (const dir of targets) {
  for (const filePath of walk(dir)) {
    if (rewriteFile(filePath)) {
      rewritten.push(path.relative(root, filePath))
    }
  }
}

if (rewritten.length === 0) {
  console.log("No package @/ imports to rewrite.")
} else {
  console.log(`Rewrote @/ imports in ${rewritten.length} file(s).`)
}
