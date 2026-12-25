"use client"

import type { MouseEvent, ReactElement } from "react"

function focusMain(event: MouseEvent<HTMLAnchorElement>) {
  const main = document.getElementById("main")
  if (!(main instanceof HTMLElement)) {
    return
  }

  event.preventDefault()
  main.setAttribute("tabindex", "-1")
  main.focus()

  function release() {
    main.removeAttribute("tabindex")
    main.removeEventListener("focusout", release)
  }

  main.addEventListener("focusout", release)
}

export function SkipLink(): ReactElement {
  return (
    <a
      className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:ring-2 focus:ring-ring"
      href="#main"
      onClick={focusMain}
    >
      Skip to Content
    </a>
  )
}
