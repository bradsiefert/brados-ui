#!/usr/bin/env node
/**
 * Read-only COSS upstream audit.
 *
 * Diffs the live @coss registry against apps/playground/components/coss-stock, then
 * three-way-merges that delta onto packages/ui/components/ui in temp files.
 * Writes nothing in the repo.
 *
 *   node scripts/audit-coss-upstream.mjs
 *   node scripts/audit-coss-upstream.mjs --json
 */

import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

const root = process.cwd()
const stockDir = path.join(root, "apps", "playground", "components", "coss-stock")
const customDir = path.join(root, "packages", "ui", "components", "ui")
const registryIndexUrl = "https://coss.com/ui/r/registry.json"
const jsonMode = process.argv.includes("--json")

function fail(message) {
  console.error(message)
  process.exit(1)
}

function rewriteToStock(source) {
  return source
    .replaceAll("@/registry/default/ui/", "@/coss-stock/")
    .replaceAll("@/registry/default/hooks/", "@/hooks/")
    .replaceAll("@/registry/default/lib/", "@/lib/")
    .replaceAll("@/components/ui/", "@/coss-stock/")
}

function rewriteCustomImportsToStock(source) {
  return source
    .replaceAll("../../lib/", "@/lib/")
    .replaceAll("../../hooks/", "@/hooks/")
    .replaceAll(/from "\.\/([^"]+)"/g, 'from "@/coss-stock/$1"')
    .replaceAll(/from '\.\/([^']+)'/g, "from '@/coss-stock/$1'")
    .replaceAll("@/components/ui/", "@/coss-stock/")
}

function uiRelative(filePath) {
  const marker = "/ui/"
  const index = filePath.lastIndexOf(marker)
  if (index === -1) {
    return path.posix.basename(filePath)
  }
  return filePath.slice(index + marker.length)
}

async function fetchJson(url) {
  let response
  try {
    response = await fetch(url)
  } catch (error) {
    fail(
      `Could not fetch ${url}: ${error instanceof Error ? error.message : String(error)}`,
    )
  }
  if (!response.ok) {
    fail(`Could not fetch ${url}: ${response.status}`)
  }
  return response.json()
}

function readTree(dir) {
  if (!fs.existsSync(dir)) {
    return new Map()
  }
  const files = new Map()
  const entries = fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  for (const entry of entries) {
    if (!entry.isFile()) {
      continue
    }
    const parent = entry.parentPath ?? entry.path
    const fullPath = path.join(parent, entry.name)
    if (!fullPath.endsWith(".ts") && !fullPath.endsWith(".tsx")) {
      continue
    }
    files.set(path.relative(dir, fullPath), fs.readFileSync(fullPath, "utf8"))
  }
  return files
}

function lineDelta(previous, next) {
  const prevLines = previous.split("\n")
  const nextLines = next.split("\n")
  const prevSet = new Map()
  for (const line of prevLines) {
    prevSet.set(line, (prevSet.get(line) ?? 0) + 1)
  }
  let added = 0
  let removed = 0
  const nextSet = new Map()
  for (const line of nextLines) {
    nextSet.set(line, (nextSet.get(line) ?? 0) + 1)
  }
  for (const [line, count] of nextSet) {
    added += Math.max(0, count - (prevSet.get(line) ?? 0))
  }
  for (const [line, count] of prevSet) {
    removed += Math.max(0, count - (nextSet.get(line) ?? 0))
  }
  return { added, removed }
}

function mergePreview(customSource, baseSource, nextSource) {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "coss-audit-merge-"))
  const ours = path.join(tempDir, "ours")
  const base = path.join(tempDir, "base")
  const theirs = path.join(tempDir, "theirs")
  fs.writeFileSync(ours, rewriteCustomImportsToStock(customSource))
  fs.writeFileSync(base, baseSource)
  fs.writeFileSync(theirs, nextSource)
  try {
    execFileSync(
      "git",
      ["merge-file", "-p", "--diff3", ours, base, theirs],
      { encoding: "utf8" },
    )
    return { status: "clean", conflicts: 0 }
  } catch (error) {
    const stdout =
      error && typeof error === "object" && "stdout" in error
        ? String(error.stdout ?? "")
        : ""
    const status =
      error && typeof error === "object" && "status" in error
        ? Number(error.status)
        : 1
    if (status > 0) {
      return {
        status: "conflict",
        conflicts: stdout.split("<<<<<<<").length - 1,
      }
    }
    fail(error instanceof Error ? error.message : String(error))
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
  return { status: "clean", conflicts: 0 }
}

function findInstalledPackage(name) {
  for (const base of [
    path.join(root, "packages", "ui", "node_modules"),
    path.join(root, "apps", "playground", "node_modules"),
    path.join(root, "node_modules"),
  ]) {
    const pkgPath = path.join(base, name, "package.json")
    if (fs.existsSync(pkgPath)) {
      return path.join(base, name)
    }
  }
  return null
}

function installedVersion(name) {
  const dir = findInstalledPackage(name)
  if (!dir) {
    return null
  }
  return JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).version ?? null
}

function readPackageJson(relativePath) {
  const pkgPath = path.join(root, relativePath)
  if (!fs.existsSync(pkgPath)) {
    return {}
  }
  return JSON.parse(fs.readFileSync(pkgPath, "utf8"))
}

function declaredRange(name) {
  for (const relativePath of [
    "packages/ui/package.json",
    "apps/playground/package.json",
    "package.json",
  ]) {
    const pkg = readPackageJson(relativePath)
    const range =
      pkg.dependencies?.[name] ??
      pkg.devDependencies?.[name] ??
      pkg.peerDependencies?.[name]
    if (range) {
      return range
    }
  }
  return null
}

function packageRootName(specifier) {
  return specifier.startsWith("@")
    ? specifier.split("/").slice(0, 2).join("/")
    : specifier.split("/")[0]
}

function installedSpecifierDir(specifier) {
  const pkgName = packageRootName(specifier)
  const pkgDir = findInstalledPackage(pkgName)
  if (!pkgDir) {
    return null
  }
  const subpath = specifier.slice(pkgName.length).replace(/^\//, "")
  return subpath ? path.join(pkgDir, subpath) : pkgDir
}

function packageContains(specifier, exportName) {
  const dir = installedSpecifierDir(specifier)
  if (!dir || !fs.existsSync(dir)) {
    return false
  }
  const pattern = new RegExp(`\\b${exportName}\\b`)
  const stack = [dir]
  while (stack.length > 0) {
    const current = stack.pop()
    const entries = fs.readdirSync(current, { withFileTypes: true })
    for (const entry of entries) {
      const fullPath = path.join(current, entry.name)
      if (entry.isDirectory()) {
        if (entry.name === "esm" || entry.name === "node_modules") {
          continue
        }
        stack.push(fullPath)
        continue
      }
      if (!entry.name.endsWith(".d.ts")) {
        continue
      }
      if (pattern.test(fs.readFileSync(fullPath, "utf8"))) {
        return true
      }
    }
  }
  return false
}

function hasExactExport(specifier, exportName) {
  const dir = installedSpecifierDir(specifier)
  const dts = dir ? path.join(dir, "index.d.ts") : ""
  if (!dts || !fs.existsSync(dts)) {
    return false
  }
  const source = fs.readFileSync(dts, "utf8")
  return (
    source.includes(`as ${exportName} `) ||
    source.includes(`as ${exportName}\n`) ||
    source.includes(` ${exportName},`) ||
    source.includes(`{ ${exportName} `) ||
    source.includes(` ${exportName} `)
  )
}

async function listRegistryUi() {
  const index = await fetchJson(registryIndexUrl)
  const items = Array.isArray(index.items) ? index.items : []
  const uiItems = items.filter((item) => {
    if (!item || item.type !== "registry:ui" || typeof item.name !== "string") {
      return false
    }
    const files = Array.isArray(item.files) ? item.files : []
    return files.some((file) => String(file.path ?? "").includes("/ui/"))
  })
  if (uiItems.length === 0) {
    fail("COSS registry index has no ui primitives")
  }

  const files = new Map()
  const itemMeta = []
  for (const item of uiItems) {
    const body = await fetchJson(`https://coss.com/ui/r/${item.name}.json`)
    itemMeta.push({
      name: item.name,
      dependencies: body.dependencies ?? [],
      registryDependencies: body.registryDependencies ?? [],
    })
    const itemFiles = Array.isArray(body.files) ? body.files : []
    for (const file of itemFiles) {
      const filePath = String(file.path ?? "")
      if (!filePath.includes("/ui/")) {
        continue
      }
      if (typeof file.content !== "string") {
        fail(`${item.name} is missing content for ${filePath}`)
      }
      files.set(uiRelative(filePath), rewriteToStock(file.content))
    }
  }

  const extras = items
    .filter((item) => item && typeof item.name === "string")
    .filter((item) => {
      const filesForItem = Array.isArray(item.files) ? item.files : []
      return filesForItem.some((file) => {
        const filePath = String(file.path ?? "")
        return (
          filePath.includes("/chat/") ||
          filePath.includes("/lib/composer") ||
          filePath.includes("/hooks/use-composer")
        )
      })
    })
    .map((item) => item.name)

  return { files, itemMeta, extras, indexNames: items.map((item) => item.name) }
}

async function compareStyleTokens() {
  const style = await fetchJson("https://coss.com/ui/r/style.json")
  const baseline = execFileSync("git", ["show", "04292fa:app/globals.css"], {
    cwd: root,
    encoding: "utf8",
  })
  const changed = []
  for (const mode of ["light", "dark"]) {
    const vars = style.cssVars?.[mode] ?? {}
    for (const [key, value] of Object.entries(vars)) {
      if (!baseline.includes(String(value))) {
        changed.push({ mode, key, value })
      }
    }
  }
  const radius = style.cssVars?.light?.radius ?? style.cssVars?.theme?.radius
  return {
    changed,
    radius,
    fonts: style.registryDependencies ?? [],
  }
}

async function main() {
  const stock = readTree(stockDir)
  const custom = readTree(customDir)
  const registry = await listRegistryUi()
  const next = registry.files

  const added = []
  const removed = []
  const changed = []
  const unchanged = []

  for (const name of next.keys()) {
    if (!stock.has(name)) {
      added.push(name)
    }
  }
  for (const name of stock.keys()) {
    if (!next.has(name)) {
      removed.push(name)
    }
  }
  for (const [name, nextSource] of next) {
    const previous = stock.get(name)
    if (previous === undefined) {
      continue
    }
    if (previous === nextSource) {
      unchanged.push(name)
      continue
    }
    changed.push({ name, ...lineDelta(previous, nextSource) })
  }

  const merges = []
  for (const name of [...changed.map((item) => item.name), ...added]) {
    const nextSource = next.get(name)
    if (!custom.has(name)) {
      merges.push({ name, status: "new-file", conflicts: 0, local: "missing" })
      continue
    }
    const baseSource = stock.get(name)
    if (baseSource === undefined) {
      merges.push({ name, status: "no-base", conflicts: 0, local: "custom-only" })
      continue
    }
    const localEqualsStock =
      rewriteCustomImportsToStock(custom.get(name)) === baseSource
    const preview = mergePreview(custom.get(name), baseSource, nextSource)
    merges.push({
      name,
      ...preview,
      local: localEqualsStock ? "stock" : "customized",
    })
  }

  const deps = {
    "@base-ui/react": {
      declared: declaredRange("@base-ui/react"),
      installed: installedVersion("@base-ui/react"),
      hasOtpField: hasExactExport("@base-ui/react/otp-field", "OTPField"),
      hasOtpFieldPreview: hasExactExport(
        "@base-ui/react/otp-field",
        "OTPFieldPreview",
      ),
      hasDrawerVirtualKeyboard: packageContains(
        "@base-ui/react/drawer",
        "VirtualKeyboardProvider",
      ),
      hasComboboxCreateItems: packageContains(
        "@base-ui/react/combobox",
        "createItems",
      ),
    },
    "react-day-picker": {
      declared: declaredRange("react-day-picker"),
      installed: installedVersion("react-day-picker"),
    },
    "@daypicker/react": {
      declared: declaredRange("@daypicker/react"),
      installed: installedVersion("@daypicker/react"),
    },
    "lucide-react": {
      declared: declaredRange("lucide-react"),
      installed: installedVersion("lucide-react"),
    },
    "@phosphor-icons/react": {
      declared: declaredRange("@phosphor-icons/react"),
      installed: installedVersion("@phosphor-icons/react"),
    },
    motion: {
      declared: declaredRange("motion"),
      installed: installedVersion("motion"),
    },
  }

  const calendarNext = next.get("calendar.tsx") ?? ""
  const otpNext = next.get("otp-field.tsx") ?? ""
  const drawerNext = next.get("drawer.tsx") ?? ""
  const comboboxNext = next.get("combobox.tsx") ?? ""

  const blockers = []
  if (otpNext.includes("OTPField as OTPFieldPrimitive") && !deps["@base-ui/react"].hasOtpField) {
    blockers.push(
      "otp-field.tsx imports OTPField, which the installed @base-ui/react does not export",
    )
  }
  if (
    drawerNext.includes("VirtualKeyboardProvider") &&
    !deps["@base-ui/react"].hasDrawerVirtualKeyboard
  ) {
    blockers.push(
      "drawer.tsx uses Drawer.VirtualKeyboardProvider, which the installed @base-ui/react does not export",
    )
  }
  if (
    comboboxNext.includes("createComboboxItems") &&
    !deps["@base-ui/react"].hasComboboxCreateItems
  ) {
    blockers.push(
      "combobox.tsx exports createComboboxItems from Combobox.createItems, which the installed @base-ui/react does not export",
    )
  }
  if (calendarNext.includes("@daypicker/react") && !deps["@daypicker/react"].installed) {
    blockers.push(
      "calendar.tsx imports @daypicker/react, which is not installed",
    )
  }
  if (added.includes("composer.tsx")) {
    blockers.push(
      "composer.tsx needs @/lib/composer-editor and related registry lib/hook files; --from-registry only copies /ui/ files",
    )
  }

  const style = await compareStyleTokens()
  const report = {
    registry: registryIndexUrl,
    stockFiles: stock.size,
    registryUiFiles: next.size,
    added,
    removed,
    changed,
    unchangedCount: unchanged.length,
    merges,
    extras: registry.extras,
    deps,
    blockers,
    styleTokenMismatches: style.changed,
  }

  if (jsonMode) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`)
    return
  }

  console.log(`COSS upstream audit`)
  console.log(`Registry: ${registryIndexUrl}`)
  console.log(
    `Stock ${stock.size} files, registry ui ${next.size} files, unchanged ${unchanged.length}`,
  )
  console.log("")
  console.log(`New ui files: ${added.join(", ") || "none"}`)
  console.log(`Removed ui files: ${removed.join(", ") || "none"}`)
  console.log(`Non-ui registry extras: ${registry.extras.join(", ") || "none"}`)
  console.log("")
  console.log("Changed stock files:")
  for (const item of changed) {
    console.log(`  ${item.name}  +${item.added} -${item.removed}`)
  }
  console.log("")
  console.log("Merge preview onto packages/ui/components/ui (imports normalized):")
  for (const item of merges) {
    const conflict =
      item.status === "conflict" ? ` (${item.conflicts} conflict hunk(s))` : ""
    console.log(`  ${item.name}: ${item.status}${conflict}`)
  }
  console.log("")
  console.log("Installed deps:")
  for (const [name, info] of Object.entries(deps)) {
    console.log(
      `  ${name}: declared ${info.declared ?? "none"}, installed ${info.installed ?? "none"}`,
    )
  }
  console.log("")
  console.log("Blockers:")
  if (blockers.length === 0) {
    console.log("  none")
  } else {
    for (const blocker of blockers) {
      console.log(`  - ${blocker}`)
    }
  }
  console.log("")
  console.log(
    `Style token mismatches vs 04292fa globals: ${style.changed.length}`,
  )
}

main().catch((error) => {
  fail(error instanceof Error ? error.message : String(error))
})
