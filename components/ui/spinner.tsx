import * as React from "react"

import { cn } from "@/lib/utils"

function Spinner({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="spinner"
      className={cn(
        "size-4 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-foreground",
        className
      )}
      role="status"
      aria-label="Loading"
      {...props}
    />
  )
}

export { Spinner }
