"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

export function RouteFocus(): null {
  const pathname = usePathname()
  const previousPathname = useRef(pathname)
  const lastInput = useRef<"keyboard" | "pointer">("pointer")

  useEffect(() => {
    function onKeyDown() {
      lastInput.current = "keyboard"
    }

    function onPointerDown() {
      lastInput.current = "pointer"
    }

    window.addEventListener("keydown", onKeyDown, true)
    window.addEventListener("pointerdown", onPointerDown, true)

    return () => {
      window.removeEventListener("keydown", onKeyDown, true)
      window.removeEventListener("pointerdown", onPointerDown, true)
    }
  }, [])

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return
    }

    previousPathname.current = pathname

    if (lastInput.current !== "keyboard") {
      return
    }

    const heading = document.querySelector("h1")
    if (!(heading instanceof HTMLElement)) {
      return
    }

    if (!heading.hasAttribute("tabindex")) {
      heading.setAttribute("tabindex", "-1")
    }
    heading.focus({ preventScroll: true })
  }, [pathname])

  return null
}
