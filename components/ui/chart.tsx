"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type ChartContainerProps = React.ComponentProps<"div"> & {
  config?: Record<string, { label?: string; color?: string }>
}

function ChartContainer({ className, config, style, ...props }: ChartContainerProps) {
  const cssVars = React.useMemo(() => {
    if (!config) {
      return {}
    }
    return Object.fromEntries(
      Object.entries(config)
        .filter(([, value]) => value.color)
        .map(([key, value]) => [`--color-${key}`, value.color as string])
    ) as React.CSSProperties
  }, [config])

  return (
    <div
      data-slot="chart-container"
      className={cn("w-full", className)}
      style={{ ...cssVars, ...style }}
      {...props}
    />
  )
}

function ChartTooltipContent({
  className,
  active,
  payload,
}: {
  className?: string
  active?: boolean
  payload?: Array<{ name?: string; value?: string | number }>
}) {
  if (!active || !payload?.length) {
    return null
  }

  return (
    <div className={cn("rounded-md border bg-background px-3 py-1.5 text-xs shadow-md", className)}>
      {payload.map((item, index) => (
        <div key={`${item.name}-${index}`} className="flex items-center justify-between gap-4">
          <span className="text-muted-foreground">{item.name}</span>
          <span className="font-medium">{item.value}</span>
        </div>
      ))}
    </div>
  )
}

export { ChartContainer, ChartTooltipContent }
