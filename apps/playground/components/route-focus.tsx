"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

export function RouteFocus(): null {
  const pathname = usePathname()
  const isFirst = useRef(true)

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }

    const heading = document.querySelector("h1")
    const main = document.getElementById("main")
    const target = heading ?? main
    if (!(target instanceof HTMLElement)) {
      return
    }

    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1")
    }
    target.focus()
  }, [pathname])

  return null
}
