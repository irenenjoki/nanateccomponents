import * as React from "react"

import { cn } from "@/lib/utils"

function Item({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item"
      className={cn(
        "flex items-center justify-between rounded-md border px-3 py-2 text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Item }
