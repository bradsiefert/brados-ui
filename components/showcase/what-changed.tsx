import Link from "next/link"
import type { ReactElement, ReactNode } from "react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type ChangeRow = {
  name: string
  href?: string
  change: string
  local?: string
}

const snapshot = [
  { label: "Imported", value: "Dec 23, 2026" },
  { label: "Stock Files", value: "56" },
  { label: "Changed", value: "27" },
  { label: "New", value: "2" },
] as const

const packages: ChangeRow[] = [
  {
    name: "@base-ui/react",
    change: "Bumped to 1.10.0. OTP uses OTPField. Drawer uses VirtualKeyboardProvider. Combobox exports createComboboxItems.",
  },
  {
    name: "@daypicker/react",
    change: "Replaces react-day-picker. Calendar imports DayPicker from the scoped package.",
  },
]

const newPrimitives: ChangeRow[] = [
  {
    name: "Composer",
    change: "Chat and AI input with a growing draft, actions, mentions, and slash commands. Needs lib/composer-* and hooks/use-composer-editor.ts.",
    local: "No playground page yet.",
  },
  {
    name: "Segmented Control",
    change: "Presentation layer with a sliding indicator. Radio Group, links, or Toggle Group still own the behavior.",
    local: "No playground page yet. Stock Tabs now share this sizing.",
  },
]

const apiChanges: ChangeRow[] = [
  {
    name: "Avatar",
    href: "/components/avatar",
    change: "Size comes from --avatar-size. AvatarGroup and AvatarGroupCount are new. Fallback fill is bg-border.",
    local: "Playground still sizes with size-* classes.",
  },
  {
    name: "Calendar",
    href: "/components/calendar",
    change: "fixedWeeks defaults to true. Month dropdown uses DayPicker DateLib. classNames and formatters merge more carefully.",
  },
  {
    name: "Combobox",
    href: "/components/combobox",
    change: "Adds createComboboxItems. Chip remove no longer hardcodes aria-label=\"Remove\".",
  },
  {
    name: "OTP Field",
    href: "/components/otp-field",
    change: "Base UI export renamed from OTPFieldPreview to OTPField.",
  },
  {
    name: "Scroll Area",
    href: "/components/scroll-area",
    change: "Overscroll contain is opt-in via overscrollContain. Nested dialogs, sheets, drawers, lists, and the sidebar pass it.",
  },
  {
    name: "Slider",
    href: "/components/slider",
    change: "getAriaLabel can be set on the root and is forwarded to each thumb.",
  },
  {
    name: "Drawer",
    href: "/components/drawer",
    change: "Bottom drawers wrap VirtualKeyboardProvider. Left and right swipe follow RTL.",
  },
]

const visualChanges: ChangeRow[] = [
  {
    name: "Overlay titles",
    href: "/components/dialog",
    change: "Dialog, alert dialog, sheet, drawer, and empty titles use font-bold.",
    local: "Alert title stays font-semibold.",
  },
  {
    name: "Overlays",
    href: "/components/dialog",
    change: "Backdrops add supports-[-webkit-touch-callout:none]:absolute for iOS. Dialogs skip scale when motion is reduced.",
    local: "Custom scrim stays bg-black/48 with no blur.",
  },
  {
    name: "Fields",
    href: "/components/text-inputs",
    change: "Inputs keep foreground text on autofill. Textarea wrapper is inline-grid. Autofill wash classes were dropped from combobox chips and number field.",
    local: "Field chrome and invalid fill stay.",
  },
  {
    name: "Menus and lists",
    href: "/components/select",
    change: "Select, combobox, and drawer menu labels wrap instead of overflowing.",
  },
  {
    name: "RTL",
    href: "/components/pagination",
    change: "Carets flip with rtl:rotate-180. Switch and menu checkbox thumbs travel the other way.",
    local: "Phosphor icons stay on custom primitives.",
  },
  {
    name: "Toast",
    href: "/components/toast",
    change: "Enter and exit skip travel when motion is reduced. Anchored toasts sit at z-60.",
  },
  {
    name: "Tabs",
    href: "/components/tabs",
    change: "Stock default tabs use the segmented-control surface. Indicator skips transition when motion is reduced.",
    local: "Custom variants, sizes, and flush selected state stay.",
  },
  {
    name: "Card",
    href: "/components/card",
    change: "Card title uses font-heading.",
  },
]

const keptLocal = [
  "Linear and GovOS palettes, custom semantic tokens, and the 8px radius.",
  "Phosphor icons on components/ui. Lucide stays on components/coss-stock.",
  "Overlay scrims at 48% black with no backdrop blur.",
  "Field chrome, invalid fill, and invalid placeholder color.",
  "Button, tabs, alert, badge, checkbox, radio, toast, switch, toggle, and toggle-group restyles.",
  "App imports stay on @/components/ui.",
]

const skipped = [
  "Chat was not installed. It still needs motion, Lucide, and a Base UI 1.8 pin.",
  "Custom semantic tokens did not change.",
  "app/coss-default-preset.css stayed on the 04292fa token snapshot.",
  "Composer and Segmented Control landed in both primitive copies. They are not in the playground nav yet.",
]

function ChangeTable({ rows }: { rows: ChangeRow[] }): ReactElement {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Item</TableHead>
          <TableHead>What Changed</TableHead>
          <TableHead className="hidden md:table-cell">Local</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.name}>
            <TableCell className="whitespace-normal align-top font-medium">
              {row.href ? (
                <Link
                  className="underline-offset-4 hover:underline"
                  href={row.href}
                >
                  {row.name}
                </Link>
              ) : (
                row.name
              )}
            </TableCell>
            <TableCell className="whitespace-normal align-top text-muted-foreground">
              {row.change}
              {row.local ? (
                <span className="mt-1 block md:hidden">{row.local}</span>
              ) : null}
            </TableCell>
            <TableCell className="hidden whitespace-normal align-top text-muted-foreground md:table-cell">
              {row.local ?? "—"}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function Section({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}): ReactElement {
  return (
    <section className="flex flex-col gap-3">
      <div className="space-y-1">
        <h3 className="font-heading text-lg font-semibold tracking-tight">
          {title}
        </h3>
        <p className="max-w-2xl text-muted-foreground text-sm">{description}</p>
      </div>
      {children}
    </section>
  )
}

export function WhatChanged(): ReactElement {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {snapshot.map((item) => (
          <Card key={item.label}>
            <CardHeader>
              <CardDescription>{item.label}</CardDescription>
              <CardTitle>{item.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Alert>
        <AlertTitle>Tokens Stayed Put</AlertTitle>
        <AlertDescription>
          This import refreshed primitives from the live COSS registry. Custom
          colors, type, and the COSS preset snapshot did not change.
        </AlertDescription>
      </Alert>

      <Section
        description="These packages had to move before the registry files would typecheck."
        title="Dependencies"
      >
        <ChangeTable rows={packages} />
      </Section>

      <Section
        description="Both files were added to components/ui and components/coss-stock."
        title="New Primitives"
      >
        <ChangeTable rows={newPrimitives} />
      </Section>

      <Section
        description="Call sites that used the old APIs or defaults should be checked."
        title="API Changes"
      >
        <ChangeTable rows={apiChanges} />
      </Section>

      <Section
        description="Most of the rest of the import is visual, motion, wrapping, or RTL polish."
        title="Visual And Behavior"
      >
        <ChangeTable rows={visualChanges} />
      </Section>

      <Section
        description="The merge kept local restyles and ported upstream behavior onto them."
        title="Kept Local"
      >
        <Card>
          <CardPanel className="flex flex-col gap-2">
            {keptLocal.map((item) => (
              <p className="text-sm" key={item}>
                {item}
              </p>
            ))}
          </CardPanel>
        </Card>
      </Section>

      <Section
        description="These were left out of the import on purpose."
        title="Not Imported"
      >
        <Card>
          <CardPanel className="flex flex-col gap-2">
            {skipped.map((item) => (
              <p className="text-sm" key={item}>
                {item}
              </p>
            ))}
          </CardPanel>
        </Card>
      </Section>

      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">Registry Snapshot</Badge>
        <Badge variant="outline">Custom Restyles Kept</Badge>
        <Badge variant="outline">Chat Skipped</Badge>
      </div>
    </div>
  )
}
