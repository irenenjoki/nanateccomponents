import * as React from "react"

type DirectionProps = {
  dir?: "ltr" | "rtl"
  children: React.ReactNode
}

function Direction({ dir = "ltr", children }: DirectionProps) {
  return <div dir={dir}>{children}</div>
}

export { Direction }
