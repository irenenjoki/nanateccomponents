import * as React from "react"

import { cn } from "@/lib/utils"

type ComponentDocProps = {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}

export function ComponentDoc({
  title,
  description,
  children,
  className,
}: ComponentDocProps) {
  return (
    <section className={cn("space-y-4", className)}>
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  )
}
