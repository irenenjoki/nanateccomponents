import type { ReactNode } from "react"

import { DocsLayout } from "@/components/ui/docs/docs-layout"

const nav = [
  { href: "/docs/introduction", label: "Introduction" },
  { href: "/docs/installation", label: "Installation" },
  { href: "/docs/components", label: "Components" },
]

export default function Layout({ children }: { children: ReactNode }) {
  return <DocsLayout nav={nav}>{children}</DocsLayout>
}
