"use client"

import * as React from "react"

import {
  useCanvasMode,
  CanvasModeToggle,
  CompositionNote,
  Gallery,
  GalleryGroup,
  PropsList,
  SwitchField,
} from "@/components/playground/canvas-parts"
import { CanvasIntro, PlaygroundShell } from "@/components/playground/playground-shell"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

const checkboxProps = [
  { name: "checked", type: "boolean", defaultValue: "false" },
  { name: "indeterminate", type: "boolean", defaultValue: "false" },
  { name: "disabled", type: "boolean", defaultValue: "false" },
]

function LabeledCheckbox({
  checked,
  indeterminate = false,
  disabled = false,
  label,
  description,
}: {
  checked?: boolean
  indeterminate?: boolean
  disabled?: boolean
  label: string
  description?: string
}): React.ReactElement {
  const id = React.useId()

  return (
    <div className="flex items-start gap-2">
      <Checkbox
        checked={checked}
        disabled={disabled}
        id={id}
        indeterminate={indeterminate}
      />
      <div className="grid gap-1">
        <Label htmlFor={id}>{label}</Label>
        {description ? (
          <p className="text-muted-foreground text-xs">{description}</p>
        ) : null}
      </div>
    </div>
  )
}

const choiceCardClassName =
  "flex w-full max-w-sm items-start gap-2 rounded-lg border border-transparent bg-secondary p-3 hover:bg-muted has-data-checked:border-primary has-data-checked:bg-primary/12 has-data-checked:hover:bg-primary/20 has-aria-invalid:border-destructive has-aria-invalid:bg-red-100 has-aria-invalid:hover:bg-red-200 dark:bg-white/6 dark:hover:bg-white/10 dark:has-data-checked:bg-primary/20 dark:has-data-checked:hover:bg-primary/28 dark:has-aria-invalid:bg-invalid dark:has-aria-invalid:hover:bg-red-950"

function CardCheckbox(): React.ReactElement {
  return (
    <Label className={choiceCardClassName}>
      <Checkbox defaultChecked />
      <div className="flex flex-col gap-1">
        <p>Enable notifications</p>
        <p className="text-muted-foreground text-xs">
          You can enable or disable notifications at any time.
        </p>
      </div>
    </Label>
  )
}

function CheckboxGallery(): React.ReactElement {
  return (
    <Gallery>
      <GalleryGroup label="States">
        <LabeledCheckbox label="Unchecked" />
        <LabeledCheckbox checked label="Checked" />
        <LabeledCheckbox indeterminate label="Mixed" />
        <LabeledCheckbox disabled label="Disabled" />
      </GalleryGroup>
      <GalleryGroup label="With description" layout="stack">
        <LabeledCheckbox
          checked
          description="Emails about product updates, not marketing."
          label="Product news"
        />
      </GalleryGroup>
      <GalleryGroup label="Card" layout="stack">
        <CardCheckbox />
      </GalleryGroup>
    </Gallery>
  )
}

export function CheckboxPlayground(): React.ReactElement {
  const [mode, setMode] = useCanvasMode()
  const [checked, setChecked] = React.useState(true)
  const [indeterminate, setIndeterminate] = React.useState(false)
  const [disabled, setDisabled] = React.useState(false)
  const [label, setLabel] = React.useState("Product news")

  return (
    <PlaygroundShell
      inspector={
        <div className="flex flex-col gap-5 p-4">
          <h2 className="font-heading text-sm font-semibold tracking-tight">Inspector</h2>
          <div className="flex flex-col gap-2">
            <Label htmlFor="checkbox-label">Label</Label>
            <Input
              id="checkbox-label"
              onChange={(event) => setLabel(event.target.value)}
              value={label}
            />
          </div>
          <SwitchField
            checked={checked}
            id="checkbox-checked"
            label="Checked"
            onCheckedChange={setChecked}
          />
          <SwitchField
            checked={indeterminate}
            id="checkbox-mixed"
            label="Indeterminate"
            onCheckedChange={setIndeterminate}
          />
          <SwitchField
            checked={disabled}
            id="checkbox-disabled"
            label="Disabled"
            onCheckedChange={setDisabled}
          />
          <Separator />
          <PropsList props={checkboxProps} />
          <CompositionNote>
            Pair the checkbox with a <span className="font-mono text-foreground">Label</span>{" "}
            through <span className="font-mono text-foreground">id</span> and{" "}
            <span className="font-mono text-foreground">htmlFor</span>. Use a group when several
            boxes share one value.
          </CompositionNote>
        </div>
      }
    >
      <CanvasIntro
        description="Checked, mixed, disabled, a description, and a card."
        title="Checkbox"
      >
        <CanvasModeToggle mode={mode} onModeChange={setMode} />
      </CanvasIntro>
      {mode === "gallery" ? (
        <CheckboxGallery />
      ) : (
        <div className="flex min-h-80 flex-1 items-center justify-center p-8">
          <LabeledCheckbox
            checked={checked}
            description="Emails about product updates, not marketing."
            disabled={disabled}
            indeterminate={indeterminate}
            label={label}
          />
        </div>
      )}
    </PlaygroundShell>
  )
}
