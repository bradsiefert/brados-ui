"use client"

import { MoonIcon, SunIcon } from "@phosphor-icons/react"
import { useTheme } from "next-themes"
import * as React from "react"

import {
  PaletteHotkey,
  usePaletteSource,
  writePalette,
} from "./palette-source"
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group"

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
