"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/docs/code-block"
import { cn } from "@/lib/utils"

type ComponentPreviewProps = {
  children: React.ReactNode
  code: string
  language?: string
  className?: string
}

export function ComponentPreview({
  children,
  code,
  language = "tsx",
  className,
}: ComponentPreviewProps) {
  const [tab, setTab] = React.useState<"preview" | "code">("preview")

  return (
    <div className={cn("overflow-hidden rounded-xl border", className)}>
      <div className="flex items-center gap-1 border-b bg-muted/30 p-1">
        <Button
          size="sm"
          variant={tab === "preview" ? "secondary" : "ghost"}
          onClick={() => setTab("preview")}
        >
          Preview
        </Button>
        <Button
          size="sm"
          variant={tab === "code" ? "secondary" : "ghost"}
          onClick={() => setTab("code")}
        >
          Code
        </Button>
      </div>
      {tab === "preview" ? (
        <div className="p-8">{children}</div>
      ) : (
        <CodeBlock code={code} language={language} className="rounded-none border-0" />
      )}
    </div>
  )
}
