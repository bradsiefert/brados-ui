"use client"

import * as React from "react"

export type PaletteSource = "linear" | "govos"

const PALETTE_STORAGE_KEY = "colors-palette-source"

function normalizePalette(value: string | null): PaletteSource {
  if (value === "govos" || value === "gds") {
    return "govos"
  }

  return "linear"
}

function readStoredPalette(): PaletteSource {
  try {
    return normalizePalette(window.localStorage.getItem(PALETTE_STORAGE_KEY))
  } catch {
    return "linear"
  }
}

let currentPalette: PaletteSource = "linear"
let paletteLoaded = false
const paletteListeners = new Set<() => void>()

function subscribePalette(listener: () => void) {
  paletteListeners.add(listener)
  return () => {
    paletteListeners.delete(listener)
  }
}

function getPaletteSnapshot(): PaletteSource {
  if (!paletteLoaded) {
    paletteLoaded = true
    currentPalette = readStoredPalette()
    applyPalette(currentPalette)
  }

  return currentPalette
}

function applyPalette(next: PaletteSource) {
  if (next === "govos") {
    document.documentElement.dataset.palette = "govos"
    return
  }

  delete document.documentElement.dataset.palette
}

export function writePalette(next: PaletteSource) {
  currentPalette = next
  paletteLoaded = true
  applyPalette(next)

  try {
    window.localStorage.setItem(PALETTE_STORAGE_KEY, next)
  } catch {
    // The choice still applies for this page load.
  }

  for (const listener of paletteListeners) {
    listener()
  }
}

export function usePaletteSource(): PaletteSource {
  return React.useSyncExternalStore(
    subscribePalette,
    getPaletteSnapshot,
    () => "linear",
  )
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

export function PaletteHotkey(): null {
  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) {
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      if (event.key.toLowerCase() !== "g") {
        return
      }

      if (isTypingTarget(event.target)) {
        return
      }

      event.preventDefault()
      writePalette(getPaletteSnapshot() === "linear" ? "govos" : "linear")
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  return null
}
