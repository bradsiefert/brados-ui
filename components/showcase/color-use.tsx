"use client"

import {
  CheckCircleIcon,
  InfoIcon,
  WarningCircleIcon,
  WarningIcon,
} from "@phosphor-icons/react"
import Link from "next/link"
import * as React from "react"

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from "@/components/ui/autocomplete"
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
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckboxGroup } from "@/components/ui/checkbox-group"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@/components/ui/combobox"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Fieldset, FieldsetLegend } from "@/components/ui/fieldset"
import { Form } from "@/components/ui/form"
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/components/ui/frame"
import { Group, GroupSeparator } from "@/components/ui/group"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuPopup,
  MenuTrigger,
} from "@/components/ui/menu"
import { Meter, MeterLabel, MeterValue } from "@/components/ui/meter"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/components/ui/number-field"
import { OTPField, OTPFieldInput } from "@/components/ui/otp-field"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from "@/components/ui/preview-card"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Radio, RadioGroup } from "@/components/ui/radio-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTab } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { toastManager } from "@/components/ui/toast"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@/components/ui/toolbar"
import {
  Tooltip,
  TooltipPopup,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type Fruit = { label: string; value: string }

const fruits: Fruit[] = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
]
const calendarDay = new Date(2026, 11, 16)

const choiceCardClassName =
  "flex w-full items-start gap-2 rounded-lg border border-transparent bg-secondary p-3 hover:bg-muted has-data-checked:border-primary has-data-checked:bg-primary/12 has-data-checked:hover:bg-primary/20 has-aria-invalid:border-destructive has-aria-invalid:bg-red-100 has-aria-invalid:hover:bg-red-200 dark:bg-white/6 dark:hover:bg-white/10 dark:has-data-checked:bg-primary/20 dark:has-data-checked:hover:bg-primary/28 dark:has-aria-invalid:bg-invalid dark:has-aria-invalid:hover:bg-red-950"

function CalendarSample(): React.ReactElement {
  const [selected, setSelected] = React.useState<Date | undefined>(calendarDay)

  return (
    <Calendar
      defaultMonth={calendarDay}
      mode="single"
      onSelect={setSelected}
      selected={selected}
    />
  )
}

function ColorUseOtpField(): React.ReactElement {
  const id = React.useId()

  return (
    <>
      <Label className="sr-only" htmlFor={id}>
        Code
      </Label>
      <OTPField id={id} length={4}>
        <OTPFieldInput />
        <OTPFieldInput aria-label="Digit 2" />
        <OTPFieldInput aria-label="Digit 3" />
        <OTPFieldInput aria-label="Digit 4" />
      </OTPField>
    </>
  )
}

function Sample({
  title,
  roles,
  children,
}: {
  title: string
  roles: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <section className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4">
      <div className="space-y-1">
        <h3 className="font-semibold text-sm">{title}</h3>
        <p className="text-muted-foreground text-xs">{roles}</p>
      </div>
      <div className="flex min-w-0 flex-col gap-3">{children}</div>
    </section>
  )
}

function Board({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <section className="space-y-3">
      <h2 className="font-semibold text-base">{title}</h2>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{children}</div>
    </section>
  )
}

function InlineList({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className="overflow-hidden rounded-lg border bg-popover p-1 text-popover-foreground">
      {children}
    </div>
  )
}

export function ColorUse(): React.ReactElement {
  return (
    <div className="space-y-8">
      <Board title="Actions">
        <Sample title="Button" roles="primary, destructive, outline, ghost, link">
          <div className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="primary-outline">Primary Outline</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="destructive-outline">Destructive Outline</Button>
          </div>
        </Sample>
        <Sample title="Toggle" roles="pressed uses primary outline, hover uses accent">
          <div className="flex flex-wrap gap-2">
            <Toggle>Off</Toggle>
            <Toggle defaultPressed>On</Toggle>
            <Toggle variant="outline" defaultPressed>
              Outline On
            </Toggle>
          </div>
        </Sample>
        <Sample title="Toggle Group" roles="pressed uses primary outline">
          <ToggleGroup defaultValue={["bold"]}>
            <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
            <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
            <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
          </ToggleGroup>
        </Sample>
        <Sample title="Toolbar" roles="card surface, pressed toggle">
          <Toolbar aria-label="Formatting">
            <ToggleGroup defaultValue={["bold"]} variant="outline">
              <ToolbarButton render={<ToggleGroupItem value="bold" />}>Bold</ToolbarButton>
              <ToolbarButton render={<ToggleGroupItem value="italic" />}>Italic</ToolbarButton>
            </ToggleGroup>
            <ToolbarSeparator />
            <ToolbarButton render={<Button size="sm" type="button" variant="outline" />}>
              Link
            </ToolbarButton>
          </Toolbar>
        </Sample>
        <Sample title="Group" roles="shared outline buttons">
          <Group>
            <Button variant="outline">Day</Button>
            <GroupSeparator />
            <Button variant="outline">Week</Button>
            <GroupSeparator />
            <Button variant="outline">Month</Button>
          </Group>
        </Sample>
      </Board>

      <Board title="Status">
        <Sample title="Alert" roles="status fill, status icon, muted body">
          <div className="grid gap-2">
            <Alert>
              <AlertTitle>Default</AlertTitle>
              <AlertDescription>Neutral status surface.</AlertDescription>
            </Alert>
            <Alert variant="info">
              <AlertTitle>Info</AlertTitle>
              <AlertDescription>Blue status surface.</AlertDescription>
            </Alert>
            <Alert variant="success">
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>Green status surface.</AlertDescription>
            </Alert>
            <Alert variant="warning">
              <AlertTitle>Warning</AlertTitle>
              <AlertDescription>Orange status surface.</AlertDescription>
            </Alert>
            <Alert variant="error">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>Red status surface.</AlertDescription>
            </Alert>
          </div>
        </Sample>
        <Sample title="Badge" roles="primary wash, status wash, highlight, outline, secondary">
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="highlight">Highlight</Badge>
            <Badge variant="error">Error</Badge>
          </div>
        </Sample>
        <Sample title="Toast" roles="status icon color on popover surface">
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 text-success-foreground">
              <CheckCircleIcon className="size-4" /> Success
            </span>
            <span className="inline-flex items-center gap-1.5 text-info-foreground">
              <InfoIcon className="size-4" /> Info
            </span>
            <span className="inline-flex items-center gap-1.5 text-warning-foreground">
              <WarningIcon className="size-4" /> Warning
            </span>
            <span className="inline-flex items-center gap-1.5 text-destructive-foreground">
              <WarningCircleIcon className="size-4" /> Error
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                toastManager.add({
                  title: "Saved",
                  description: "The draft is stored.",
                  type: "success",
                })
              }
            >
              Show Success
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                toastManager.add({
                  title: "Could Not Save",
                  description: "Try again.",
                  type: "error",
                })
              }
            >
              Show Error
            </Button>
          </div>
        </Sample>
        <Sample title="Field" roles="destructive error text">
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input aria-invalid defaultValue="not-an-email" />
            <FieldDescription>Work address.</FieldDescription>
            <FieldError match>Enter a valid email.</FieldError>
          </Field>
        </Sample>
      </Board>

      <Board title="Selection">
        <Sample title="Tabs" roles="primary fill, primary wash, neutral, underline">
          <div className="grid gap-3">
            {(
              [
                "primary-solid",
                "primary-outline",
                "neutral-solid",
                "neutral-outline",
                "underline",
              ] as const
            ).map((variant) => (
              <Tabs defaultValue="one" key={variant}>
                <TabsList variant={variant}>
                  <TabsTab value="one">One</TabsTab>
                  <TabsTab value="two">Two</TabsTab>
                </TabsList>
              </Tabs>
            ))}
          </div>
        </Sample>
        <Sample
          title="Checkbox"
          roles="checked primary, mixed, invalid fill, tile wash and selected border"
        >
          <div className="flex flex-wrap items-center gap-4">
            <Label>
              <Checkbox /> Off
            </Label>
            <Label>
              <Checkbox defaultChecked /> On
            </Label>
            <Label>
              <Checkbox indeterminate /> Mixed
            </Label>
            <Label>
              <Checkbox aria-invalid /> Invalid
            </Label>
          </div>
          <div className="grid gap-2">
            <Label className={choiceCardClassName}>
              <Checkbox />
              <div className="flex flex-col gap-1">
                <p>Product News</p>
                <p className="text-muted-foreground text-xs">
                  Emails about product updates, not marketing.
                </p>
              </div>
            </Label>
            <Label className={choiceCardClassName}>
              <Checkbox defaultChecked />
              <div className="flex flex-col gap-1">
                <p>Enable Notifications</p>
                <p className="text-muted-foreground text-xs">
                  You can enable or disable notifications at any time.
                </p>
              </div>
            </Label>
          </div>
        </Sample>
        <Sample
          title="Checkbox Group"
          roles="checked primary, tile wash and selected border"
        >
          <CheckboxGroup className="w-full items-stretch" defaultValue={["email"]}>
            <Label className={choiceCardClassName}>
              <Checkbox value="email" />
              <div className="flex flex-col gap-1">
                <p>Email</p>
                <p className="text-muted-foreground text-xs">
                  Receive notifications via email.
                </p>
              </div>
            </Label>
            <Label className={choiceCardClassName}>
              <Checkbox value="sms" />
              <div className="flex flex-col gap-1">
                <p>SMS</p>
                <p className="text-muted-foreground text-xs">
                  Receive notifications via text message.
                </p>
              </div>
            </Label>
          </CheckboxGroup>
        </Sample>
        <Sample title="Radio" roles="checked primary, tile wash and selected border">
          <RadioGroup aria-label="Notification channel" defaultValue="email">
            <Label className={choiceCardClassName}>
              <Radio value="email" />
              <div className="flex flex-col gap-1">
                <p>Email</p>
                <p className="text-muted-foreground text-xs">
                  Receive notifications via email.
                </p>
              </div>
            </Label>
            <Label className={choiceCardClassName}>
              <Radio value="sms" />
              <div className="flex flex-col gap-1">
                <p>SMS</p>
                <p className="text-muted-foreground text-xs">
                  Receive notifications via text message.
                </p>
              </div>
            </Label>
          </RadioGroup>
        </Sample>
        <Sample title="Switch" roles="checked primary, unchecked input">
          <div className="flex items-center gap-4">
            <Label>
              <Switch /> Off
            </Label>
            <Label>
              <Switch defaultChecked /> On
            </Label>
          </div>
        </Sample>
        <Sample title="Calendar" roles="selected primary, range accent, today dot">
          <CalendarSample />
        </Sample>
        <Sample title="Table" roles="selected and hover are neutral washes">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Ada</TableCell>
                <TableCell>Open</TableCell>
              </TableRow>
              <TableRow data-state="selected">
                <TableCell>Grace</TableCell>
                <TableCell>Selected</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Sample>
        <Sample title="Pagination" roles="active page uses outline">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#previous" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#1">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#2" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#next" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </Sample>
        <Sample title="Sidebar" roles="active item uses sidebar accent">
          <SidebarMenu className="rounded-lg border bg-sidebar p-2">
            <SidebarMenuItem>
              <SidebarMenuButton>Inbox</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>Drafts</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </Sample>
      </Board>

      <Board title="Lists">
        <Sample title="Menu" roles="highlight accent, checked item, destructive text">
          <Menu>
            <MenuTrigger render={<Button variant="outline" />}>Open Menu</MenuTrigger>
            <MenuPopup>
              <MenuItem>Rename</MenuItem>
              <MenuCheckboxItem defaultChecked>Show Grid</MenuCheckboxItem>
              <MenuItem variant="destructive">Delete</MenuItem>
            </MenuPopup>
          </Menu>
          <InlineList>
            <div className="rounded-sm bg-accent px-2 py-1 text-sm">Highlighted row</div>
            <div className="px-2 py-1 text-sm">Idle row</div>
            <div className="px-2 py-1 text-destructive-foreground text-sm">Destructive row</div>
          </InlineList>
        </Sample>
        <Sample title="Context Menu" roles="same item colors as menu">
          <ContextMenu>
            <ContextMenuTrigger className="rounded-lg border border-dashed px-3 py-6 text-center text-muted-foreground text-sm">
              Right Click Here
            </ContextMenuTrigger>
            <ContextMenuPopup>
              <ContextMenuItem>Copy</ContextMenuItem>
              <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
            </ContextMenuPopup>
          </ContextMenu>
        </Sample>
        <Sample title="Select" roles="trigger input, invalid wash and border, highlighted item accent">
          <Select defaultValue={fruits[0]} items={fruits}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {fruits.map((fruit) => (
                <SelectItem key={fruit.value} value={fruit}>
                  {fruit.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
          <Select items={fruits}>
            <SelectTrigger aria-invalid>
              <SelectValue placeholder="Invalid" />
            </SelectTrigger>
            <SelectPopup>
              {fruits.map((fruit) => (
                <SelectItem key={fruit.value} value={fruit}>
                  {fruit.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </Sample>
        <Sample title="Combobox" roles="highlighted item accent, chip accent">
          <Combobox items={fruits}>
            <ComboboxInput placeholder="Fruit" />
            <ComboboxPopup>
              <ComboboxEmpty>No fruit.</ComboboxEmpty>
              <ComboboxList>
                {(fruit: Fruit) => (
                  <ComboboxItem key={fruit.value} value={fruit}>
                    {fruit.label}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </Combobox>
          <Combobox items={fruits}>
            <ComboboxInput aria-invalid placeholder="Invalid" />
            <ComboboxPopup>
              <ComboboxEmpty>No fruit.</ComboboxEmpty>
              <ComboboxList>
                {(fruit: Fruit) => (
                  <ComboboxItem key={fruit.value} value={fruit}>
                    {fruit.label}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </Combobox>
        </Sample>
        <Sample title="Autocomplete" roles="highlighted item accent">
          <Autocomplete items={fruits}>
            <AutocompleteInput placeholder="Fruit" />
            <AutocompletePopup>
              <AutocompleteEmpty>No fruit.</AutocompleteEmpty>
              <AutocompleteList>
                {(fruit: Fruit) => (
                  <AutocompleteItem key={fruit.value} value={fruit}>
                    {fruit.label}
                  </AutocompleteItem>
                )}
              </AutocompleteList>
            </AutocompletePopup>
          </Autocomplete>
        </Sample>
        <Sample title="Command" roles="highlighted item accent">
          <div className="overflow-hidden rounded-lg border">
            <Command items={fruits}>
              <CommandInput autoFocus={false} placeholder="Search" />
              <CommandEmpty>No fruit.</CommandEmpty>
              <CommandList>
                {(fruit: Fruit) => (
                  <CommandItem key={fruit.value} value={fruit}>
                    {fruit.label}
                  </CommandItem>
                )}
              </CommandList>
            </Command>
          </div>
        </Sample>
      </Board>

      <Board title="Fields">
        <Sample title="Text Inputs" roles="input border, invalid wash and border, muted placeholder">
          <div className="grid gap-2">
            <Input aria-label="Default" placeholder="Placeholder" />
            <Input aria-invalid aria-label="Invalid" defaultValue="Invalid" />
            <Input aria-label="Disabled" defaultValue="Disabled" disabled />
          </div>
        </Sample>
        <Sample title="Textarea" roles="input border, invalid destructive">
          <Textarea aria-label="Notes" placeholder="Notes" />
        </Sample>
        <Sample title="Input Group" roles="input border, addon muted">
          <InputGroup>
            <InputGroupAddon>https://</InputGroupAddon>
            <InputGroupInput aria-label="Site" placeholder="example.com" />
          </InputGroup>
        </Sample>
        <Sample title="Number Field" roles="input border, stepper hover accent">
          <NumberField defaultValue={4}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput aria-label="Quantity" />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Sample>
        <Sample title="OTP Field" roles="input border, invalid destructive">
          <ColorUseOtpField />
        </Sample>
        <Sample title="Label" roles="foreground">
          <Label htmlFor="color-use-label">Label</Label>
          <Input id="color-use-label" placeholder="Named field" />
        </Sample>
        <Sample title="Fieldset" roles="legend foreground">
          <Fieldset className="grid gap-2">
            <FieldsetLegend>Contact</FieldsetLegend>
            <Input aria-label="Name" placeholder="Name" />
          </Fieldset>
        </Sample>
        <Sample title="Form" roles="inherits field colors">
          <Form className="grid gap-2">
            <Input aria-label="Form email" placeholder="Email" />
            <Button type="submit">Submit</Button>
          </Form>
        </Sample>
      </Board>

      <Board title="Progress">
        <Sample title="Progress" roles="primary indicator on input track">
          <Progress value={64}>
            <div className="flex justify-between">
              <ProgressLabel>Upload</ProgressLabel>
              <ProgressValue />
            </div>
          </Progress>
        </Sample>
        <Sample title="Meter" roles="primary indicator on input track">
          <Meter value={40}>
            <div className="flex justify-between">
              <MeterLabel>Storage</MeterLabel>
              <MeterValue />
            </div>
          </Meter>
        </Sample>
        <Sample title="Slider" roles="primary range on input track">
          <Slider defaultValue={40} />
        </Sample>
        <Sample title="Spinner" roles="inherits current text color">
          <div className="flex items-center gap-3">
            <Spinner />
            <Spinner className="text-primary" />
            <Spinner className="text-destructive" />
          </div>
        </Sample>
      </Board>

      <Board title="Surfaces">
        <Sample title="Card" roles="card, muted description, border">
          <Card>
            <CardHeader>
              <CardTitle>Card</CardTitle>
              <CardDescription>Muted supporting text.</CardDescription>
            </CardHeader>
            <CardPanel>Panel content.</CardPanel>
          </Card>
        </Sample>
        <Sample title="Frame" roles="muted frame, card panel">
          <Frame>
            <FrameHeader>
              <FrameTitle>Frame</FrameTitle>
              <FrameDescription>Muted supporting text.</FrameDescription>
            </FrameHeader>
            <FramePanel>Panel content.</FramePanel>
          </Frame>
        </Sample>
        <Sample title="Empty" roles="muted description">
          <Empty className="py-6 md:py-6">
            <EmptyHeader>
              <EmptyTitle>No Results</EmptyTitle>
              <EmptyDescription>Try a different filter.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Sample>
        <Sample title="Avatar" roles="muted fallback">
          <Avatar>
            <AvatarFallback>BS</AvatarFallback>
          </Avatar>
        </Sample>
        <Sample title="Skeleton" roles="muted pulse">
          <div className="grid gap-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-28" />
          </div>
        </Sample>
        <Sample title="Separator" roles="border">
          <div className="grid gap-3">
            <Separator />
            <div className="flex h-8 items-center gap-3">
              <span className="text-sm">Left</span>
              <Separator orientation="vertical" />
              <span className="text-sm">Right</span>
            </div>
          </div>
        </Sample>
        <Sample title="Kbd" roles="muted fill and text">
          <div>
            <Kbd>⌘K</Kbd>
          </div>
        </Sample>
        <Sample title="Breadcrumb" roles="muted link, foreground page">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Color Use</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Sample>
        <Sample title="Accordion" roles="muted panel, ring">
          <Accordion defaultValue={["one"]}>
            <AccordionItem value="one">
              <AccordionTrigger>Open Section</AccordionTrigger>
              <AccordionPanel>Muted panel text.</AccordionPanel>
            </AccordionItem>
          </Accordion>
        </Sample>
        <Sample title="Collapsible" roles="trigger and panel">
          <Collapsible defaultOpen>
            <CollapsibleTrigger render={<Button variant="outline" />}>
              Details
            </CollapsibleTrigger>
            <CollapsiblePanel className="pt-2 text-muted-foreground text-sm">
              Hidden detail.
            </CollapsiblePanel>
          </Collapsible>
        </Sample>
        <Sample title="Scroll Area" roles="muted scrollbar">
          <ScrollArea className="h-24 rounded-lg border p-3">
            <div className="grid gap-2 text-sm">
              {Array.from({ length: 8 }, (_, index) => (
                <p key={index}>Row {index + 1}</p>
              ))}
            </div>
          </ScrollArea>
        </Sample>
      </Board>

      <Board title="Overlays">
        <Sample title="Dialog" roles="popover surface, backdrop, action buttons">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Open Dialog</DialogTrigger>
            <DialogPopup>
              <DialogHeader>
                <DialogTitle>Dialog</DialogTitle>
                <DialogDescription>Surface and action colors.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
                <Button>Save</Button>
              </DialogFooter>
            </DialogPopup>
          </Dialog>
        </Sample>
        <Sample title="Alert Dialog" roles="destructive action">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive-outline" />}>
              Delete
            </AlertDialogTrigger>
            <AlertDialogPopup>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Item</AlertDialogTitle>
                <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogClose render={<Button variant="outline" />}>
                  Cancel
                </AlertDialogClose>
                <Button variant="destructive">Delete</Button>
              </AlertDialogFooter>
            </AlertDialogPopup>
          </AlertDialog>
        </Sample>
        <Sample title="Sheet" roles="popover surface, backdrop">
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Open Sheet</SheetTrigger>
            <SheetPopup>
              <SheetHeader>
                <SheetTitle>Sheet</SheetTitle>
                <SheetDescription>Edge panel surface.</SheetDescription>
              </SheetHeader>
              <SheetPanel>Panel content.</SheetPanel>
            </SheetPopup>
          </Sheet>
        </Sample>
        <Sample title="Drawer" roles="popover surface, backdrop">
          <Drawer>
            <DrawerTrigger render={<Button variant="outline" />}>Open Drawer</DrawerTrigger>
            <DrawerPopup>
              <DrawerHeader>
                <DrawerTitle>Drawer</DrawerTitle>
              </DrawerHeader>
              <DrawerPanel>Panel content.</DrawerPanel>
            </DrawerPopup>
          </Drawer>
        </Sample>
        <Sample title="Popover" roles="popover surface">
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Open Popover</PopoverTrigger>
            <PopoverPopup>
              <PopoverTitle>Popover</PopoverTitle>
              <PopoverDescription>Muted supporting text.</PopoverDescription>
            </PopoverPopup>
          </Popover>
        </Sample>
        <Sample title="Preview Card" roles="popover surface">
          <PreviewCard>
            <PreviewCardTrigger
              className="text-sm underline-offset-4 hover:underline"
              href="https://example.com"
              render={<a />}
            >
              Preview Link
            </PreviewCardTrigger>
            <PreviewCardPopup>Preview surface.</PreviewCardPopup>
          </PreviewCard>
        </Sample>
        <Sample title="Tooltip" roles="foreground popup">
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>Hover</TooltipTrigger>
            <TooltipPopup>Tooltip</TooltipPopup>
          </Tooltip>
        </Sample>
      </Board>
    </div>
  )
}
