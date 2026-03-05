import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog as AlertDialog,
  DialogClose,
  DialogContent as AlertDialogContent,
  DialogDescription as AlertDialogDescription,
  DialogFooter as AlertDialogFooter,
  DialogHeader as AlertDialogHeader,
  DialogTitle as AlertDialogTitle,
  DialogTrigger as AlertDialogTrigger,
} from "@/components/ui/dialog"

function AlertDialogCancel(props: React.ComponentProps<typeof Button>) {
  return (
    <DialogClose asChild>
      <Button variant="outline" {...props} />
    </DialogClose>
  )
}

function AlertDialogAction(props: React.ComponentProps<typeof Button>) {
  return (
    <DialogClose asChild>
      <Button {...props} />
    </DialogClose>
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
}
