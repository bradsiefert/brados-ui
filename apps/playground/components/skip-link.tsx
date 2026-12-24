import type { ReactElement } from "react"

export function SkipLink(): ReactElement {
  return (
    <a
      className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:ring-2 focus:ring-ring"
      href="#main"
    >
      Skip to Content
    </a>
  )
}
