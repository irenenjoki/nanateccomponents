"use client"

import { useMemo, useState } from "react"
import { AlertCircle, ChevronRight } from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { ChartContainer } from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Combobox } from "@/components/ui/combobox"
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { DataTable } from "@/components/ui/data-table"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Direction } from "@/components/ui/direction"
import { ComponentDoc } from "@/components/ui/docs/component-doc"
import { ComponentPreview } from "@/components/ui/docs/component-preview"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Item } from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { NativeSelect } from "@/components/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Sidebar, SidebarContent, SidebarItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Toaster as ToastToaster, toast } from "@/components/ui/toast"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { H1, H2, H3, Lead, Muted, P } from "@/components/ui/typography"

const badgeCode = `import { Badge } from "@/components/ui/badge"

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  )
}`

const cardCode = `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function Example() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one click.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Ready when you are.</p>
      </CardContent>
      <CardFooter>
        <Button>Continue</Button>
      </CardFooter>
    </Card>
  )
}`

const formCode = `import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function Example() {
  return (
    <form className="w-full max-w-md space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@example.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" placeholder="Tell us what you need..." />
      </div>
      <Button type="submit">Submit</Button>
    </form>
  )
}`

const alertCode = `import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function Example() {
  return (
    <Alert>
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>
        You can add components and documentation side by side.
      </AlertDescription>
    </Alert>
  )
}`

const skeletonCode = `import { Skeleton } from "@/components/ui/skeleton"

export function Example() {
  return (
    <div className="space-y-2">
      <Skeleton className="h-4 w-[220px]" />
      <Skeleton className="h-4 w-[180px]" />
      <Skeleton className="h-24 w-full max-w-md" />
    </div>
  )
}`

const accordionCode = `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function Example() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-xl">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It follows WAI-ARIA patterns.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`

const inputGroupCode = `import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export function Example() {
  return (
    <InputGroup className="max-w-md">
      <InputGroupAddon>https://</InputGroupAddon>
      <InputGroupInput placeholder="your-site.com" />
    </InputGroup>
  )
}`

const allComponents = [
  "Accordion",
  "Alert",
  "Alert Dialog",
  "Aspect Ratio",
  "Avatar",
  "Badge",
  "Breadcrumb",
  "Button",
  "Button Group",
  "Calendar",
  "Card",
  "Carousel",
  "Chart",
  "Checkbox",
  "Collapsible",
  "Combobox",
  "Command",
  "Context Menu",
  "Data Table",
  "Date Picker",
  "Dialog",
  "Direction",
  "Drawer",
  "Dropdown Menu",
  "Empty",
  "Field",
  "Hover Card",
  "Input",
  "Input Group",
  "Input OTP",
  "Item",
  "Kbd",
  "Label",
  "Menubar",
  "Native Select",
  "Navigation Menu",
  "Pagination",
  "Popover",
  "Progress",
  "Radio Group",
  "Resizable",
  "Scroll Area",
  "Select",
  "Separator",
  "Sheet",
  "Sidebar",
  "Skeleton",
  "Slider",
  "Sonner",
  "Spinner",
  "Switch",
  "Table",
  "Tabs",
  "Textarea",
  "Toast",
  "Toggle",
  "Toggle Group",
  "Tooltip",
  "Typography",
]

export default function ComponentsPage() {
  const [framework, setFramework] = useState("")
  const [pickedDate, setPickedDate] = useState<Date | undefined>(new Date())
  const [otp, setOtp] = useState("")
  const [sliderValue, setSliderValue] = useState([40])

  const tableData = useMemo(
    () => [
      { name: "Anne", plan: "Pro", status: "Active" },
      { name: "James", plan: "Starter", status: "Pending" },
      { name: "Mia", plan: "Enterprise", status: "Active" },
    ],
    []
  )

  const tableColumns = useMemo(
    () => [
      { key: "name", header: "Name" },
      { key: "plan", header: "Plan" },
      { key: "status", header: "Status" },
    ],
    []
  )

  const comboboxOptions = useMemo(
    () => [
      { label: "Next.js", value: "next" },
      { label: "React", value: "react" },
      { label: "Vue", value: "vue" },
    ],
    []
  )

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Components</h1>
        <p className="max-w-2xl text-muted-foreground">
          A growing library of reusable primitives in your project.
        </p>
      </header>

      <ComponentDoc
        title="Available Components"
        description="All components currently added to this project."
      >
        <div className="flex flex-wrap gap-2">
          {allComponents.map((component) => (
            <Badge key={component} variant="outline" className="px-2.5 py-1">
              {component}
            </Badge>
          ))}
        </div>
      </ComponentDoc>

      <ComponentDoc title="Accordion" description="Expandable sections for FAQs and details.">
        <ComponentPreview code={accordionCode}>
          <Accordion type="single" collapsible className="w-full max-w-xl">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It follows the WAI-ARIA accordion pattern.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is it customizable?</AccordionTrigger>
              <AccordionContent>
                Everything is local in your codebase and fully editable.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Badge" description="Small status labels and category chips.">
        <ComponentPreview code={badgeCode}>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Card" description="Container with header, content, and footer regions.">
        <ComponentPreview code={cardCode}>
          <Card className="max-w-sm">
            <CardHeader>
              <CardTitle>Create project</CardTitle>
              <CardDescription>Deploy your new project in one click.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Ready when you are.</p>
            </CardContent>
            <CardFooter>
              <Button>Continue</Button>
            </CardFooter>
          </Card>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Form Inputs" description="Input, label, and textarea primitives.">
        <ComponentPreview code={formCode}>
          <form className="w-full max-w-md space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="Tell us what you need..." />
            </div>
            <Button type="button">Submit</Button>
          </form>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Alert" description="Inline messages for contextual feedback.">
        <ComponentPreview code={alertCode}>
          <Alert className="max-w-lg">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>
              You can add components and documentation side by side.
            </AlertDescription>
          </Alert>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Skeleton" description="Placeholder blocks while content loads.">
        <ComponentPreview code={skeletonCode}>
          <div className="space-y-2">
            <Skeleton className="h-4 w-[220px]" />
            <Skeleton className="h-4 w-[180px]" />
            <Skeleton className="h-24 w-full max-w-md" />
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Avatar" description="User identity visuals with fallback text.">
        <ComponentPreview
          code={`import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Avatar><AvatarFallback>AN</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>JD</AvatarFallback></Avatar>
    </div>
  )
}`}
        >
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarFallback>AN</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Input Group" description="Composed input with addon slot.">
        <ComponentPreview code={inputGroupCode}>
          <InputGroup className="max-w-md">
            <InputGroupAddon>https://</InputGroupAddon>
            <InputGroupInput placeholder="your-site.com" />
          </InputGroup>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Select" description="Custom select menu with keyboard support.">
        <ComponentPreview
          code={`import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function Example() {
  return (
    <Select>
      <SelectTrigger className="w-56"><SelectValue placeholder="Select framework" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="next">Next.js</SelectItem>
        <SelectItem value="react">React</SelectItem>
      </SelectContent>
    </Select>
  )
}`}
        >
          <Select>
            <SelectTrigger className="w-56">
              <SelectValue placeholder="Select framework" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="next">Next.js</SelectItem>
              <SelectItem value="react">React</SelectItem>
              <SelectItem value="vue">Vue</SelectItem>
            </SelectContent>
          </Select>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Tabs" description="Switch related panels within a single area.">
        <ComponentPreview
          code={`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Example() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-lg">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage account settings.</TabsContent>
      <TabsContent value="password">Update password policy.</TabsContent>
    </Tabs>
  )
}`}
        >
          <Tabs defaultValue="account" className="w-full max-w-lg">
            <TabsList>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
            </TabsList>
            <TabsContent value="account" className="rounded-md border p-3 text-sm">
              Manage account settings.
            </TabsContent>
            <TabsContent value="password" className="rounded-md border p-3 text-sm">
              Update password policy.
            </TabsContent>
          </Tabs>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Switch, Checkbox, Radio Group" description="Selection controls for forms.">
        <ComponentPreview
          code={`import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

export function Example() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2"><Switch defaultChecked /><span>Enable alerts</span></div>
      <div className="flex items-center gap-2"><Checkbox defaultChecked /><span>Accept terms</span></div>
      <RadioGroup defaultValue="card" className="flex gap-4">
        <div className="flex items-center gap-2"><RadioGroupItem value="card" />Card</div>
        <div className="flex items-center gap-2"><RadioGroupItem value="bank" />Bank</div>
      </RadioGroup>
    </div>
  )
}`}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm">
              <Switch defaultChecked />
              <span>Enable alerts</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Checkbox defaultChecked />
              <span>Accept terms</span>
            </div>
            <RadioGroup defaultValue="card" className="flex gap-4">
              <label className="flex items-center gap-2 text-sm">
                <RadioGroupItem value="card" />
                Card
              </label>
              <label className="flex items-center gap-2 text-sm">
                <RadioGroupItem value="bank" />
                Bank
              </label>
            </RadioGroup>
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Progress" description="Linear progress indicator.">
        <ComponentPreview
          code={`import { Progress } from "@/components/ui/progress"

export function Example() {
  return <Progress value={66} className="max-w-md" />
}`}
        >
          <Progress value={66} className="max-w-md" />
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Table" description="Structured tabular data.">
        <ComponentPreview
          code={`import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function Example() {
  return (
    <Table>
      <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Role</TableHead></TableRow></TableHeader>
      <TableBody><TableRow><TableCell>Anne</TableCell><TableCell>Admin</TableCell></TableRow></TableBody>
    </Table>
  )
}`}
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Anne</TableCell>
                <TableCell>Admin</TableCell>
                <TableCell>Active</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>James</TableCell>
                <TableCell>Editor</TableCell>
                <TableCell>Pending</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Breadcrumb + Pagination" description="Navigation helpers for hierarchy and pages.">
        <ComponentPreview
          code={`import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

export function Example() {
  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="#">Docs</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>Components</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Pagination>
        <PaginationContent>
          <PaginationItem><PaginationPrevious /></PaginationItem>
          <PaginationItem><PaginationLink isActive>1</PaginationLink></PaginationItem>
          <PaginationItem><PaginationNext /></PaginationItem>
        </PaginationContent>
      </Pagination>
    </>
  )
}`}
        >
          <div className="space-y-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Docs</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Components</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <Pagination className="justify-start">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" isActive>
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">2</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Tooltip" description="Contextual hover information.">
        <ComponentPreview
          code={`import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild><Button variant="outline">Hover me</Button></TooltipTrigger>
        <TooltipContent>Quick info</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}`}
        >
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent sideOffset={8}>Quick info</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Button + Button Group" description="Action buttons and grouped controls.">
        <ComponentPreview
          code={`import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export function Example() {
  return (
    <ButtonGroup>
      <Button>Save</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="secondary">Share</Button>
    </ButtonGroup>
  )
}`}
        >
          <ButtonGroup>
            <Button>Save</Button>
            <Button variant="outline">Cancel</Button>
            <Button variant="secondary">Share</Button>
          </ButtonGroup>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Dialog" description="Modal dialog for confirmations and forms.">
        <ComponentPreview code={`import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Update your profile details.</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  )
}`}>
          <Dialog>
            <DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>Update your profile details.</DialogDescription>
              </DialogHeader>
              <DialogFooter showCloseButton />
            </DialogContent>
          </Dialog>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Alert Dialog" description="Destructive action confirmation dialog.">
        <ComponentPreview code={`import { Button } from "@/components/ui/button"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="outline">Delete project</Button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete project?</AlertDialogTitle>
          <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}`}>
          <AlertDialog>
            <AlertDialogTrigger asChild><Button variant="outline">Delete project</Button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete project?</AlertDialogTitle>
                <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Drawer" description="Bottom drawer panel for quick actions.">
        <ComponentPreview code={`import { Button } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

export function Example() {
  return (
    <Drawer>
      <DrawerTrigger asChild><Button variant="outline">Open drawer</Button></DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Quick settings</DrawerTitle>
          <DrawerDescription>Adjust account preferences.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose asChild><Button variant="outline">Close</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`}>
          <Drawer>
            <DrawerTrigger asChild><Button variant="outline">Open drawer</Button></DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Quick settings</DrawerTitle>
                <DrawerDescription>Adjust account preferences.</DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose asChild><Button variant="outline">Close</Button></DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Sheet" description="Side sheet panel pattern.">
        <ComponentPreview code={`import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline">Open sheet</Button></SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Team members</SheetTitle>
          <SheetDescription>Invite and manage access.</SheetDescription>
        </SheetHeader>
        <SheetFooter><Button variant="outline">Done</Button></SheetFooter>
      </SheetContent>
    </Sheet>
  )
}`}>
          <Sheet>
            <SheetTrigger asChild><Button variant="outline">Open sheet</Button></SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Team members</SheetTitle>
                <SheetDescription>Invite and manage access.</SheetDescription>
              </SheetHeader>
              <SheetFooter><Button variant="outline">Done</Button></SheetFooter>
            </SheetContent>
          </Sheet>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Dropdown Menu" description="Action menu from a trigger button.">
        <ComponentPreview code={`import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline">Open menu</Button></DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button variant="outline">Open menu</Button></DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Popover" description="Floating content anchored to a trigger.">
        <ComponentPreview code={`import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button variant="outline">Open popover</Button></PopoverTrigger>
      <PopoverContent className="w-64">
        <PopoverHeader><PopoverTitle>Popover title</PopoverTitle></PopoverHeader>
        <p className="text-sm text-muted-foreground">Extra actions and details.</p>
      </PopoverContent>
    </Popover>
  )
}`}>
          <Popover>
            <PopoverTrigger asChild><Button variant="outline">Open popover</Button></PopoverTrigger>
            <PopoverContent className="w-64">
              <PopoverHeader><PopoverTitle>Popover title</PopoverTitle></PopoverHeader>
              <p className="text-sm text-muted-foreground">Extra actions and details.</p>
            </PopoverContent>
          </Popover>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Hover Card" description="Preview content shown on hover.">
        <ComponentPreview code={`import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild><Button variant="outline">Hover me</Button></HoverCardTrigger>
      <HoverCardContent><p className="text-sm">Hovered user profile preview.</p></HoverCardContent>
    </HoverCard>
  )
}`}>
          <HoverCard>
            <HoverCardTrigger asChild><Button variant="outline">Hover me</Button></HoverCardTrigger>
            <HoverCardContent><p className="text-sm">Hovered user profile preview.</p></HoverCardContent>
          </HoverCard>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Context Menu" description="Right-click context actions.">
        <ComponentPreview code={`import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="rounded-md border px-3 py-2 text-sm">Right click me</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem>Duplicate</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`}>
          <ContextMenu>
            <ContextMenuTrigger className="rounded-md border px-3 py-2 text-sm">Right click me</ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem>Rename</ContextMenuItem>
              <ContextMenuItem>Duplicate</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Command" description="Keyboard-friendly command palette list.">
        <ComponentPreview code={`import { Command, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command"

export function Example() {
  return (
    <div className="rounded-md border">
      <Command>
        <CommandInput placeholder="Type a command..." />
        <CommandList>
          <CommandGroup heading="Suggestions">
            <CommandItem>Dashboard<CommandShortcut>G D</CommandShortcut></CommandItem>
            <CommandItem>Billing<CommandShortcut>G B</CommandShortcut></CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Team">
            <CommandItem>Invite member</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  )
}`}>
          <div className="rounded-md border">
            <Command>
              <CommandInput placeholder="Type a command..." />
              <CommandList>
                <CommandGroup heading="Suggestions">
                  <CommandItem>Dashboard<CommandShortcut>G D</CommandShortcut></CommandItem>
                  <CommandItem>Billing<CommandShortcut>G B</CommandShortcut></CommandItem>
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup heading="Team">
                  <CommandItem>Invite member</CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Combobox" description="Searchable select input.">
        <ComponentPreview code={`import { useState } from "react"
import { Combobox } from "@/components/ui/combobox"

export function Example() {
  const [framework, setFramework] = useState("")
  const options = [{ label: "Next.js", value: "next" }, { label: "React", value: "react" }, { label: "Vue", value: "vue" }]
  return <Combobox options={options} value={framework} onValueChange={setFramework} placeholder="Select framework..." className="w-full max-w-sm" />
}`}>
          <Combobox options={comboboxOptions} value={framework} onValueChange={setFramework} placeholder="Select framework..." className="w-full max-w-sm" />
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Date Picker" description="Date input with calendar popover.">
        <ComponentPreview code={`import { useState } from "react"
import { DatePicker } from "@/components/ui/date-picker"

export function Example() {
  const [pickedDate, setPickedDate] = useState<Date | undefined>(new Date())
  return <DatePicker value={pickedDate} onChange={setPickedDate} className="max-w-xs" />
}`}>
          <DatePicker value={pickedDate} onChange={setPickedDate} className="max-w-xs" />
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Calendar" description="Standalone calendar component.">
        <ComponentPreview code={`import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"

export function Example() {
  const [pickedDate, setPickedDate] = useState<Date | undefined>(new Date())
  return <div className="max-w-xs rounded-md border"><Calendar mode="single" selected={pickedDate} onSelect={setPickedDate} /></div>
}`}>
          <div className="max-w-xs rounded-md border">
            <Calendar mode="single" selected={pickedDate} onSelect={setPickedDate} />
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Aspect Ratio" description="Maintains fixed content proportions.">
        <ComponentPreview code={`import { AspectRatio } from "@/components/ui/aspect-ratio"

export function Example() {
  return (
    <div className="max-w-md overflow-hidden rounded-lg border">
      <AspectRatio ratio={16 / 9}>
        <div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">16:9 Aspect Ratio</div>
      </AspectRatio>
    </div>
  )
}`}>
          <div className="max-w-md overflow-hidden rounded-lg border">
            <AspectRatio ratio={16 / 9}>
              <div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">16:9 Aspect Ratio</div>
            </AspectRatio>
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Carousel" description="Horizontal slide container with controls.">
        <ComponentPreview code={`import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export function Example() {
  return (
    <Carousel className="max-w-md">
      <CarouselContent>
        <CarouselItem><div className="rounded-md border p-8 text-center text-sm">Slide 1</div></CarouselItem>
        <CarouselItem><div className="rounded-md border p-8 text-center text-sm">Slide 2</div></CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}`}>
          <Carousel className="max-w-md">
            <CarouselContent>
              <CarouselItem><div className="rounded-md border p-8 text-center text-sm">Slide 1</div></CarouselItem>
              <CarouselItem><div className="rounded-md border p-8 text-center text-sm">Slide 2</div></CarouselItem>
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Chart" description="Chart container with CSS-variable colors.">
        <ComponentPreview code={`import { ChartContainer } from "@/components/ui/chart"

export function Example() {
  return (
    <ChartContainer config={{ jan: { color: "hsl(var(--chart-1))" }, feb: { color: "hsl(var(--chart-2))" }, mar: { color: "hsl(var(--chart-3))" } }} className="max-w-md">
      <div className="flex h-28 items-end gap-2 rounded-md border p-3">
        <div className="w-8 rounded-sm bg-[var(--color-jan)]" style={{ height: "65%" }} />
        <div className="w-8 rounded-sm bg-[var(--color-feb)]" style={{ height: "40%" }} />
        <div className="w-8 rounded-sm bg-[var(--color-mar)]" style={{ height: "80%" }} />
      </div>
    </ChartContainer>
  )
}`}>
          <ChartContainer config={{ jan: { color: "hsl(var(--chart-1))" }, feb: { color: "hsl(var(--chart-2))" }, mar: { color: "hsl(var(--chart-3))" } }} className="max-w-md">
            <div className="flex h-28 items-end gap-2 rounded-md border p-3">
              <div className="w-8 rounded-sm bg-[var(--color-jan)]" style={{ height: "65%" }} />
              <div className="w-8 rounded-sm bg-[var(--color-feb)]" style={{ height: "40%" }} />
              <div className="w-8 rounded-sm bg-[var(--color-mar)]" style={{ height: "80%" }} />
            </div>
          </ChartContainer>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Data Table" description="Generic data table with columns and rows.">
        <ComponentPreview code={`import { useMemo } from "react"
import { DataTable } from "@/components/ui/data-table"

export function Example() {
  const data = useMemo(() => [{ name: "Anne", plan: "Pro", status: "Active" }], [])
  const columns = useMemo(() => [{ key: "name", header: "Name" }, { key: "plan", header: "Plan" }, { key: "status", header: "Status" }], [])
  return <DataTable columns={columns} data={data} />
}`}>
          <DataTable columns={tableColumns} data={tableData} />
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Collapsible" description="Expandable content block.">
        <ComponentPreview code={`import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger asChild><Button variant="outline" size="sm">Toggle Collapsible</Button></CollapsibleTrigger>
      <CollapsibleContent className="pt-2 text-sm text-muted-foreground">Hidden details are now visible.</CollapsibleContent>
    </Collapsible>
  )
}`}>
          <Collapsible>
            <CollapsibleTrigger asChild><Button variant="outline" size="sm">Toggle Collapsible</Button></CollapsibleTrigger>
            <CollapsibleContent className="pt-2 text-sm text-muted-foreground">Hidden details are now visible.</CollapsibleContent>
          </Collapsible>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Scroll Area" description="Custom scrollable region.">
        <ComponentPreview code={`import { ScrollArea } from "@/components/ui/scroll-area"

export function Example() {
  return (
    <ScrollArea className="h-24 w-full max-w-md rounded-md border p-3">
      <div className="space-y-2 text-sm"><p>Scrollable row 1</p><p>Scrollable row 2</p><p>Scrollable row 3</p><p>Scrollable row 4</p><p>Scrollable row 5</p></div>
    </ScrollArea>
  )
}`}>
          <ScrollArea className="h-24 w-full max-w-md rounded-md border p-3">
            <div className="space-y-2 text-sm"><p>Scrollable row 1</p><p>Scrollable row 2</p><p>Scrollable row 3</p><p>Scrollable row 4</p><p>Scrollable row 5</p></div>
          </ScrollArea>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Separator" description="Visual divider between content blocks.">
        <ComponentPreview code={`import { Separator } from "@/components/ui/separator"

export function Example() {
  return (
    <div className="w-full max-w-md">
      <p className="text-sm">Section A</p>
      <Separator className="my-3" />
      <p className="text-sm">Section B</p>
    </div>
  )
}`}>
          <div className="w-full max-w-md">
            <p className="text-sm">Section A</p>
            <Separator className="my-3" />
            <p className="text-sm">Section B</p>
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Resizable" description="Resizable panel group.">
        <ComponentPreview code={`import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export function Example() {
  return (
    <div className="max-w-md rounded-md border">
      <ResizablePanelGroup direction="horizontal" className="h-32">
        <ResizablePanel defaultSize={50} className="p-3 text-sm">Left panel</ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50} className="p-3 text-sm">Right panel</ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`}>
          <div className="max-w-md rounded-md border">
            <ResizablePanelGroup direction="horizontal" className="h-32">
              <ResizablePanel defaultSize={50} className="p-3 text-sm">Left panel</ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50} className="p-3 text-sm">Right panel</ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Sidebar" description="Collapsible sidebar layout primitive.">
        <ComponentPreview code={`import { Sidebar, SidebarContent, SidebarItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

export function Example() {
  return (
    <SidebarProvider defaultOpen>
      <div className="flex h-40 max-w-md overflow-hidden rounded-md border">
        <Sidebar><SidebarContent><SidebarItem>Dashboard</SidebarItem><SidebarItem>Billing</SidebarItem></SidebarContent></Sidebar>
        <div className="flex-1 p-3"><SidebarTrigger /></div>
      </div>
    </SidebarProvider>
  )
}`}>
          <SidebarProvider defaultOpen>
            <div className="flex h-40 max-w-md overflow-hidden rounded-md border">
              <Sidebar><SidebarContent><SidebarItem>Dashboard</SidebarItem><SidebarItem>Billing</SidebarItem></SidebarContent></Sidebar>
              <div className="flex-1 p-3"><SidebarTrigger /></div>
            </div>
          </SidebarProvider>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Navigation Menu" description="Top-level nav menu with dropdown content.">
        <ComponentPreview code={`import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"

export function Example() {
  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#">UI Kit</NavigationMenuLink>
            <NavigationMenuLink href="#">Templates</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`}>
          <NavigationMenu viewport={false}>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuLink href="#">UI Kit</NavigationMenuLink>
                  <NavigationMenuLink href="#">Templates</NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Menubar" description="Application-style top menu bar.">
        <ComponentPreview code={`import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar"

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent><MenubarItem>New</MenubarItem><MenubarItem>Open</MenubarItem></MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent><MenubarItem>Undo</MenubarItem><MenubarItem>Redo</MenubarItem></MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`}>
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent><MenubarItem>New</MenubarItem><MenubarItem>Open</MenubarItem></MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent><MenubarItem>Undo</MenubarItem><MenubarItem>Redo</MenubarItem></MenubarContent>
            </MenubarMenu>
          </Menubar>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Field" description="Composed form field with label and description.">
        <ComponentPreview code={`import { Input } from "@/components/ui/input"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

export function Example() {
  return (
    <Field className="max-w-md">
      <FieldLabel htmlFor="project">Project name</FieldLabel>
      <Input id="project" placeholder="my-ui" />
      <FieldDescription>Used as your public workspace name.</FieldDescription>
    </Field>
  )
}`}>
          <Field className="max-w-md">
            <FieldLabel htmlFor="project">Project name</FieldLabel>
            <Input id="project" placeholder="my-ui" />
            <FieldDescription>Used as your public workspace name.</FieldDescription>
          </Field>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Native Select" description="Styled native HTML select control.">
        <ComponentPreview code={`import { NativeSelect } from "@/components/ui/native-select"

export function Example() {
  return (
    <NativeSelect defaultValue="starter" className="max-w-xs">
      <option value="starter">Starter</option>
      <option value="pro">Pro</option>
    </NativeSelect>
  )
}`}>
          <NativeSelect defaultValue="starter" className="max-w-xs">
            <option value="starter">Starter</option>
            <option value="pro">Pro</option>
          </NativeSelect>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Input OTP" description="One-time password segmented input.">
        <ComponentPreview code={`import { useState } from "react"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

export function Example() {
  const [otp, setOtp] = useState("")
  return (
    <InputOTP maxLength={6} value={otp} onChange={setOtp}>
      <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
    </InputOTP>
  )
}`}>
          <InputOTP maxLength={6} value={otp} onChange={setOtp}>
            <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
          </InputOTP>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Item" description="Simple item row container.">
        <ComponentPreview code={`import { Item } from "@/components/ui/item"

export function Example() {
  return <Item><span>Item label</span><span>Value</span></Item>
}`}>
          <Item><span>Item label</span><span>Value</span></Item>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Kbd" description="Keyboard shortcut key style.">
        <ComponentPreview code={`import { Kbd } from "@/components/ui/kbd"

export function Example() {
  return <Kbd>Ctrl + K</Kbd>
}`}>
          <Kbd>Ctrl + K</Kbd>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Empty" description="Empty state placeholder.">
        <ComponentPreview code={`import { Empty, EmptyDescription, EmptyTitle } from "@/components/ui/empty"

export function Example() {
  return (
    <Empty className="max-w-md p-4 text-center">
      <div className="space-y-1">
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try adjusting your search query.</EmptyDescription>
      </div>
    </Empty>
  )
}`}>
          <Empty className="max-w-md p-4 text-center">
            <div className="space-y-1">
              <EmptyTitle>No results</EmptyTitle>
              <EmptyDescription>Try adjusting your search query.</EmptyDescription>
            </div>
          </Empty>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Direction" description="Direction wrapper for LTR/RTL content.">
        <ComponentPreview code={`import { ChevronRight } from "lucide-react"
import { Direction } from "@/components/ui/direction"

export function Example() {
  return (
    <Direction dir="rtl">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">RTL direction sample <ChevronRight className="size-4" /></div>
    </Direction>
  )
}`}>
          <Direction dir="rtl">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">RTL direction sample <ChevronRight className="size-4" /></div>
          </Direction>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Toggle" description="Single toggle button state.">
        <ComponentPreview code={`import { Toggle } from "@/components/ui/toggle"

export function Example() {
  return <Toggle aria-label="Bold">B</Toggle>
}`}>
          <Toggle aria-label="Bold">B</Toggle>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Toggle Group" description="Grouped toggle choices.">
        <ComponentPreview code={`import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function Example() {
  return (
    <ToggleGroup type="single">
      <ToggleGroupItem value="left">L</ToggleGroupItem>
      <ToggleGroupItem value="center">C</ToggleGroupItem>
      <ToggleGroupItem value="right">R</ToggleGroupItem>
    </ToggleGroup>
  )
}`}>
          <ToggleGroup type="single">
            <ToggleGroupItem value="left">L</ToggleGroupItem>
            <ToggleGroupItem value="center">C</ToggleGroupItem>
            <ToggleGroupItem value="right">R</ToggleGroupItem>
          </ToggleGroup>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Slider" description="Single-value slider control.">
        <ComponentPreview code={`import { useState } from "react"
import { Slider } from "@/components/ui/slider"

export function Example() {
  const [sliderValue, setSliderValue] = useState([40])
  return (
    <div className="max-w-md space-y-1">
      <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
      <p className="text-xs text-muted-foreground">Value: {sliderValue[0]}</p>
    </div>
  )
}`}>
          <div className="max-w-md space-y-1">
            <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
            <p className="text-xs text-muted-foreground">Value: {sliderValue[0]}</p>
          </div>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Toast" description="Trigger toast notifications via sonner API.">
        <ComponentPreview code={`import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

export function Example() {
  return (
    <>
      <Button onClick={() => toast.success("Saved successfully")}>Show Toast</Button>
      <Toaster />
    </>
  )
}`}>
          <>
            <Button onClick={() => toast.success("Saved successfully")}>Show Toast</Button>
            <ToastToaster />
          </>
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Sonner" description="Theme-aware sonner toaster wrapper.">
        <ComponentPreview code={`import { Toaster } from "@/components/ui/sonner"

export function Example() {
  return <Toaster />
}`}>
          <SonnerToaster />
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Spinner" description="Lightweight loading indicator.">
        <ComponentPreview code={`import { Spinner } from "@/components/ui/spinner"

export function Example() {
  return <Spinner className="size-5" />
}`}>
          <Spinner className="size-5" />
        </ComponentPreview>
      </ComponentDoc>

      <ComponentDoc title="Typography" description="Heading and paragraph text primitives.">
        <ComponentPreview code={`import { H1, H2, H3, Lead, Muted, P } from "@/components/ui/typography"

export function Example() {
  return (
    <div className="space-y-1">
      <H1 className="text-2xl">Typography H1</H1>
      <H2 className="text-xl">Typography H2</H2>
      <H3 className="text-lg">Typography H3</H3>
      <Lead className="text-base">Lead text style</Lead>
      <P>Body paragraph sample for docs content readability.</P>
      <Muted>Muted helper text.</Muted>
    </div>
  )
}`}>
          <div className="space-y-1">
            <H1 className="text-2xl">Typography H1</H1>
            <H2 className="text-xl">Typography H2</H2>
            <H3 className="text-lg">Typography H3</H3>
            <Lead className="text-base">Lead text style</Lead>
            <P>Body paragraph sample for docs content readability.</P>
            <Muted>Muted helper text.</Muted>
          </div>
        </ComponentPreview>
      </ComponentDoc>
    </div>
  )
}
