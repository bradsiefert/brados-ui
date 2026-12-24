import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Tasks",
}

export default function TodoLayout({
  children,
}: {
  children: ReactNode
}): ReactNode {
  return children
}
