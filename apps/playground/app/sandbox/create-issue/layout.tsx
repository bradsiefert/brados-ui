import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Create Issue",
}

export default function CreateIssueLayout({
  children,
}: {
  children: ReactNode
}): ReactNode {
  return children
}
