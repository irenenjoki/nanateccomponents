"use client"

import * as React from "react"
import { PanelLeftClose, PanelLeftOpen } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type SidebarContextValue = {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within <SidebarProvider>")
  }
  return context
}

function SidebarProvider({
  defaultOpen = true,
  children,
}: {
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  return <SidebarContext.Provider value={{ open, setOpen }}>{children}</SidebarContext.Provider>
}

function Sidebar({ className, ...props }: React.ComponentProps<"aside">) {
  const { open } = useSidebar()
  return (
    <aside
      data-slot="sidebar"
      data-state={open ? "open" : "collapsed"}
      className={cn(
        "h-full border-r bg-background transition-all duration-200",
        open ? "w-64" : "w-16",
        className
      )}
      {...props}
    />
  )
}

function SidebarTrigger({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { open, setOpen } = useSidebar()
  return (
    <Button
      type="button"
      variant="outline"
      size="icon-sm"
      className={className}
      onClick={() => setOpen((current) => !current)}
      {...props}
    >
      {open ? <PanelLeftClose className="size-4" /> : <PanelLeftOpen className="size-4" />}
      <span className="sr-only">Toggle sidebar</span>
    </Button>
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-content" className={cn("h-full p-2", className)} {...props} />
}

function SidebarItem({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="sidebar-item"
      className={cn("flex w-full items-center rounded-md px-3 py-2 text-left text-sm hover:bg-accent", className)}
      {...props}
    />
  )
}

export { SidebarProvider, Sidebar, SidebarTrigger, SidebarContent, SidebarItem, useSidebar }
