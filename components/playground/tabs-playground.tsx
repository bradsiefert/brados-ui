"use client"

import { GearIcon, HouseIcon, UserIcon } from "@phosphor-icons/react"
import * as React from "react"

import {
  useCanvasMode,
  CanvasModeToggle,
  ChoiceField,
  CompositionNote,
  Gallery,
  GalleryGroup,
  PropsList,
  type Choice,
} from "@/components/playground/canvas-parts"
import { CanvasIntro, PlaygroundShell } from "@/components/playground/playground-shell"
import { Separator } from "@/components/ui/separator"
import {
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  type TabsSize,
  type TabsVariant,
} from "@/components/ui/tabs"

type Orientation = "horizontal" | "vertical"

const variants: Choice<TabsVariant>[] = [
  { label: "Primary Solid", value: "primary-solid" },
  { label: "Primary Outline", value: "primary-outline" },
  { label: "Neutral Solid", value: "neutral-solid" },
  { label: "Neutral Outline", value: "neutral-outline" },
  { label: "Underline", value: "underline" },
]

const orientations: Choice<Orientation>[] = [
  { label: "Horizontal", value: "horizontal" },
  { label: "Vertical", value: "vertical" },
]

const sizes: Choice<TabsSize>[] = [
  { label: "Small", value: "sm" },
  { label: "Default", value: "default" },
  { label: "Large", value: "lg" },
]

const tabsProps = [
  { name: "variant", type: "string", defaultValue: "primary-solid" },
  { name: "size", type: "string", defaultValue: "default" },
  { name: "orientation", type: "string", defaultValue: "horizontal" },
  { name: "defaultValue", type: "string", defaultValue: "—" },
]

function SampleTabs({
  variant,
  orientation = "horizontal",
  size = "default",
  icons = false,
}: {
  variant: TabsVariant
  orientation?: Orientation
  size?: TabsSize
  icons?: boolean
}): React.ReactElement {
  return (
    <Tabs className="w-full max-w-md" defaultValue="overview" orientation={orientation}>
      <TabsList size={size} variant={variant}>
        <TabsTab value="overview">
          {icons ? <HouseIcon aria-hidden="true" /> : null}
          Overview
        </TabsTab>
        <TabsTab value="account">
          {icons ? <UserIcon aria-hidden="true" /> : null}
          Account
        </TabsTab>
        <TabsTab value="settings">
          {icons ? <GearIcon aria-hidden="true" /> : null}
          Settings
        </TabsTab>
      </TabsList>
      <TabsPanel className="text-sm" value="overview">
        Project activity from the last seven days.
      </TabsPanel>
      <TabsPanel className="text-sm" value="account">
        Name, email, and connected sign-in methods.
      </TabsPanel>
      <TabsPanel className="text-sm" value="settings">
        Theme, density, and notification preferences.
      </TabsPanel>
    </Tabs>
  )
}

function TabsGallery(): React.ReactElement {
  return (
    <Gallery>
      <GalleryGroup label="Sizes" layout="stack">
        <div className="flex w-full max-w-md flex-col items-center gap-2">
          <p className="text-muted-foreground text-xs">Small</p>
          <SampleTabs size="sm" variant="primary-solid" />
        </div>
        <div className="flex w-full max-w-md flex-col items-center gap-2">
          <p className="text-muted-foreground text-xs">Default</p>
          <SampleTabs variant="primary-solid" />
        </div>
        <div className="flex w-full max-w-md flex-col items-center gap-2">
          <p className="text-muted-foreground text-xs">Large</p>
          <SampleTabs size="lg" variant="primary-solid" />
        </div>
      </GalleryGroup>
      <GalleryGroup label="Primary Solid" layout="stack">
        <SampleTabs variant="primary-solid" />
      </GalleryGroup>
      <GalleryGroup label="Primary Outline" layout="stack">
        <SampleTabs variant="primary-outline" />
      </GalleryGroup>
      <GalleryGroup label="Neutral Solid" layout="stack">
        <SampleTabs variant="neutral-solid" />
      </GalleryGroup>
      <GalleryGroup label="Neutral Outline" layout="stack">
        <SampleTabs variant="neutral-outline" />
      </GalleryGroup>
      <GalleryGroup label="Underline" layout="stack">
        <SampleTabs variant="underline" />
      </GalleryGroup>
      <GalleryGroup label="Icons" layout="stack">
        <SampleTabs icons variant="primary-solid" />
      </GalleryGroup>
      <GalleryGroup label="Vertical Primary Solid" layout="stack">
        <SampleTabs orientation="vertical" variant="primary-solid" />
      </GalleryGroup>
      <GalleryGroup label="Vertical Primary Outline" layout="stack">
        <SampleTabs orientation="vertical" variant="primary-outline" />
      </GalleryGroup>
      <GalleryGroup label="Vertical Neutral Solid" layout="stack">
        <SampleTabs orientation="vertical" variant="neutral-solid" />
      </GalleryGroup>
      <GalleryGroup label="Vertical Neutral Outline" layout="stack">
        <SampleTabs orientation="vertical" variant="neutral-outline" />
      </GalleryGroup>
      <GalleryGroup label="Vertical Underline" layout="stack">
        <SampleTabs orientation="vertical" variant="underline" />
      </GalleryGroup>
    </Gallery>
  )
}

export function TabsPlayground(): React.ReactElement {
  const [mode, setMode] = useCanvasMode()
  const [variant, setVariant] = React.useState<TabsVariant>("primary-solid")
  const [size, setSize] = React.useState<TabsSize>("default")
  const [orientation, setOrientation] = React.useState<Orientation>("horizontal")

  return (
    <PlaygroundShell
      inspector={
        <div className="flex flex-col gap-5 p-4">
          <h2 className="font-heading text-sm font-semibold tracking-tight">Inspector</h2>
          <ChoiceField
            id="tabs-variant"
            label="Variant"
            onChange={setVariant}
            options={variants}
            value={variant}
          />
          <ChoiceField
            id="tabs-size"
            label="Size"
            onChange={setSize}
            options={sizes}
            value={size}
          />
          <ChoiceField
            id="tabs-orientation"
            label="Orientation"
            onChange={setOrientation}
            options={orientations}
            value={orientation}
          />
          <Separator />
          <PropsList props={tabsProps} />
          <CompositionNote>
            <span className="font-mono text-foreground">variant</span> and{" "}
            <span className="font-mono text-foreground">size</span> live on the list.
            Primary Solid and Neutral Solid fill the active tab. Primary Outline and Neutral
            Outline use a ring. Underline stays stock. Each tab and panel share a{" "}
            <span className="font-mono text-foreground">value</span>.
          </CompositionNote>
        </div>
      }
    >
      <CanvasIntro
        description="Primary and neutral solid and outline, plus underline, sizes, horizontal and vertical."
        title="Tabs"
      >
        <CanvasModeToggle mode={mode} onModeChange={setMode} />
      </CanvasIntro>
      {mode === "gallery" ? (
        <TabsGallery />
      ) : (
        <div className="flex min-h-80 flex-1 items-center justify-center p-8">
          <SampleTabs orientation={orientation} size={size} variant={variant} />
        </div>
      )}
    </PlaygroundShell>
  )
}
