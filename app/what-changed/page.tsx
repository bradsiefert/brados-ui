import type { Metadata } from "next"

import { CanvasIntro, PlaygroundShell } from "@/components/playground/playground-shell"
import { WhatChanged } from "@/components/showcase/what-changed"

export const metadata: Metadata = {
  title: "What Changed",
  description:
    "COSS registry import from December 23, 2026, compared with the previous frozen primitives.",
}

export default function WhatChangedPage() {
  return (
    <PlaygroundShell>
      <CanvasIntro
        description="COSS registry import from December 23, 2026. Compared with the previous frozen primitives in this repo."
        title="What Changed"
      />
      <div className="p-4 md:p-6">
        <WhatChanged />
      </div>
    </PlaygroundShell>
  )
}
