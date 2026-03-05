"use client"

import { Toaster as SonnerToaster, toast } from "sonner"

type ToastProps = React.ComponentProps<typeof SonnerToaster>

function Toaster(props: ToastProps) {
  return <SonnerToaster richColors closeButton position="top-right" {...props} />
}

export { Toaster, toast }
