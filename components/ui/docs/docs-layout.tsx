"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { type ReactNode } from "react"

import { cn } from "@/lib/utils"

type NavItem = {
  href: string
  label: string
}

type DocsLayoutProps = {
  children: ReactNode
  nav: NavItem[]
}

export function DocsLayout({ children, nav }: DocsLayoutProps) {
  const currentPath = usePathname()

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 md:grid-cols-[220px_minmax(0,1fr)] md:px-8">
      <aside className="md:sticky md:top-8 md:h-fit">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Documentation
        </h2>
        <nav className="space-y-1">
          {nav.map((item) => {
            const isActive = currentPath === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-md px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </aside>
      <main className="space-y-10">{children}</main>
    </div>
  )
}
