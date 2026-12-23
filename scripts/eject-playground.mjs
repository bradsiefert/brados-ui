#!/usr/bin/env node
/**
 * Strip the design-system playground and leave a blank app starter.
 *
 * Keeps tokens, fonts, components/ui, light/dark, and the Linear / GovOS switch.
 * Removes playground routes, example pages, COSS comparison tooling, and this script.
 *
 *   pnpm eject
 */

import fs from "node:fs"
import path from "node:path"

const root = process.cwd()

const removePaths = [
  "app/components",
  "app/foundations",
  "app/what-changed",
  "app/kanban",
  "app/sales-crm",
  "app/sandbox",
  "app/todo",
  "app/workflow-editor",
  "components/playground",
  "components/showcase",
  "components/coss-stock",
  "components/kanban",
  "components/sales-crm",
  "components/workflow",
  "components/library-sidebar.tsx",
  "components/color-scale.tsx",
  "components/app-hotkeys.tsx",
  "components/ui-preset-provider.tsx",
  "lib/component-sections.ts",
  "lib/govos-palette.ts",
  "lib/kanban.ts",
  "lib/sales-crm.ts",
  "lib/workflow.ts",
  "app/coss-default-preset.css",
  "app/coss-fonts",
  "scripts/refresh-coss-stock.mjs",
  "scripts/eject-playground.mjs",
  "GLOSSARY.md",
  "COSS-CUSTOMIZATION-LOG.md",
  "docs",
]

function rm(target) {
  fs.rmSync(path.join(root, target), { recursive: true, force: true })
}

function write(relativePath, contents) {
  const fullPath = path.join(root, relativePath)
  fs.mkdirSync(path.dirname(fullPath), { recursive: true })
  fs.writeFileSync(fullPath, contents)
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"))
}

function writeJson(relativePath, value) {
  write(relativePath, `${JSON.stringify(value, null, 2)}\n`)
}

for (const target of removePaths) {
  rm(target)
}

write(
  "app/layout.tsx",
  `import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AnchoredToastProvider, ToastProvider } from "@/components/ui/toast"
import { firaCode, sourceSans, sourceSerif } from "@/app/fonts"
import { cn } from "@/lib/utils"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "font-sans",
        sourceSans.variable,
        sourceSerif.variable,
        firaCode.variable,
      )}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: \`(function(){try{var c=localStorage.getItem("colors-palette-source");if(c==="govos"||c==="gds"){document.documentElement.dataset.palette="govos"}}catch(e){}})();\`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <ToastProvider>
            <AnchoredToastProvider>{children}</AnchoredToastProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
`,
)

write(
  "app/fonts.ts",
  `import { Fira_Code, Source_Sans_3, Source_Serif_4 } from "next/font/google"

export const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
})

export const firaCode = Fira_Code({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  preload: false,
})
`,
)

write(
  "app/page.tsx",
  `import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ThemeSelector } from "@/components/theme-selector"

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col">
      <header className="flex items-center justify-between gap-4 border-b bg-header px-4 py-3 md:px-6">
        <h1 className="font-heading text-xl font-semibold tracking-tight">
          App
        </h1>
        <ThemeSelector />
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-16">
        <div className="space-y-2 text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">
            Ready To Build
          </h2>
          <p className="text-muted-foreground text-sm">
            Tokens, components, and the Linear or GovOS palette are in place.
          </p>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border bg-card p-6">
          <div className="flex flex-wrap gap-2">
            <Button>Continue</Button>
            <Button variant="outline">Preview</Button>
            <Button variant="ghost">Skip</Button>
          </div>
          <Input aria-label="Email" placeholder="Email" />
          <div className="flex items-center justify-between gap-3">
            <Badge>New</Badge>
            <div className="flex items-center gap-2">
              <Label htmlFor="welcome-notifications">Notifications</Label>
              <Switch defaultChecked id="welcome-notifications" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
`,
)

write(
  "components/theme-selector.tsx",
  `"use client"

import { MoonIcon, SunIcon } from "@phosphor-icons/react"
import { useTheme } from "next-themes"
import * as React from "react"

import {
  PaletteHotkey,
  usePaletteSource,
  writePalette,
} from "@/components/palette-source"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

function subscribeToClient() {
  return () => {}
}

function useIsClient() {
  return React.useSyncExternalStore(subscribeToClient, () => true, () => false)
}

export function ThemeSelector() {
  const { resolvedTheme, setTheme } = useTheme()
  const palette = usePaletteSource()
  const isClient = useIsClient()

  if (!isClient) {
    return (
      <>
        <PaletteHotkey />
        <div aria-hidden className="h-9 w-64 shrink-0" />
      </>
    )
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <PaletteHotkey />
      <ToggleGroup
        aria-label="Palette"
        variant="outline"
        value={[palette]}
        onValueChange={(value) => {
          const next = value[0]
          if (next === "linear" || next === "govos") {
            writePalette(next)
          }
        }}
      >
        <ToggleGroupItem value="linear" aria-label="Linear palette">
          Linear
        </ToggleGroupItem>
        <ToggleGroupItem value="govos" aria-label="GovOS palette">
          GovOS
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        variant="outline"
        value={resolvedTheme ? [resolvedTheme] : []}
        onValueChange={(value) => {
          const next = value[0]
          if (next === "light" || next === "dark") {
            setTheme(next)
          }
        }}
      >
        <ToggleGroupItem value="light" aria-label="Light mode">
          <SunIcon aria-hidden="true" />
          Light
        </ToggleGroupItem>
        <ToggleGroupItem value="dark" aria-label="Dark mode">
          <MoonIcon aria-hidden="true" />
          Dark
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
`,
)

write(
  "README.md",
  `# App

Starter built from brados-ui.

## Palettes

The header switches **Linear** and **GovOS**. Linear is the default.

## Develop

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

## Add components

\`\`\`bash
pnpm dlx shadcn@latest add @coss/button
\`\`\`

Import from \`@/components/ui\`:

\`\`\`tsx
import { Button } from "@/components/ui/button"
\`\`\`
`,
)

const pkg = readJson("package.json")
delete pkg.scripts["coss-stock:refresh"]
delete pkg.scripts.eject
if (pkg.dependencies?.["lucide-react"]) {
  delete pkg.dependencies["lucide-react"]
}
writeJson("package.json", pkg)

const tsconfig = readJson("tsconfig.json")
if (tsconfig.compilerOptions?.paths) {
  delete tsconfig.compilerOptions.paths["@/coss-stock/*"]
}
writeJson("tsconfig.json", tsconfig)

let globals = fs.readFileSync(path.join(root, "app/globals.css"), "utf8")
globals = globals.replace('@import "./coss-default-preset.css";\n\n', "")
fs.writeFileSync(path.join(root, "app/globals.css"), globals)

console.log("Ejected the playground. Run pnpm install, then pnpm dev.")
