"use client"

import * as React from "react"

import {
  useCanvasMode,
  CanvasModeToggle,
  ChoiceField,
  CompositionNote,
  Gallery,
  GalleryGroup,
  PropsList,
  SwitchField,
  type Choice,
} from "@/components/playground/canvas-parts"
import { CanvasIntro, PlaygroundShell } from "@/components/playground/playground-shell"
import { Label } from "@/components/ui/label"
import { OTPField, OTPFieldInput, OTPFieldSeparator } from "@/components/ui/otp-field"
import { Separator } from "@/components/ui/separator"

type FieldSize = "default" | "lg"

const sizes: Choice<FieldSize>[] = [
  { label: "Default", value: "default" },
  { label: "Large", value: "lg" },
]

const otpProps = [
  { name: "length", type: "number", defaultValue: "—" },
  { name: "size", type: "string", defaultValue: "default" },
  { name: "disabled", type: "boolean", defaultValue: "false" },
]

function Code({
  size = "default",
  disabled = false,
  separated = true,
  id,
}: {
  size?: FieldSize
  disabled?: boolean
  separated?: boolean
  id?: string
}): React.ReactElement {
  const generatedId = React.useId()
  const fieldId = id ?? generatedId
  const length = separated ? 6 : 4

  return (
    <>
      {!id ? (
        <Label className="sr-only" htmlFor={fieldId}>
          Verification Code
        </Label>
      ) : null}
      <OTPField disabled={disabled} id={fieldId} length={length} size={size}>
        <OTPFieldInput />
        <OTPFieldInput aria-label="Digit 2" />
        <OTPFieldInput aria-label="Digit 3" />
        {separated ? (
          <OTPFieldSeparator />
        ) : (
          <OTPFieldInput aria-label="Digit 4" />
        )}
        {separated ? (
          <>
            <OTPFieldInput aria-label="Digit 4" />
            <OTPFieldInput aria-label="Digit 5" />
            <OTPFieldInput aria-label="Digit 6" />
          </>
        ) : null}
      </OTPField>
    </>
  )
}

function LabeledCode(): React.ReactElement {
  const fieldId = React.useId()

  return (
    <div className="grid gap-2">
      <Label htmlFor={fieldId}>Verification Code</Label>
      <Code id={fieldId} />
    </div>
  )
}

export function OtpFieldPlayground(): React.ReactElement {
  const [mode, setMode] = useCanvasMode()
  const [size, setSize] = React.useState<FieldSize>("default")
  const [separated, setSeparated] = React.useState(true)
  const [disabled, setDisabled] = React.useState(false)

  return (
    <PlaygroundShell
      inspector={
        <div className="flex flex-col gap-5 p-4">
          <h2 className="font-heading text-sm font-semibold tracking-tight">Inspector</h2>
          <ChoiceField id="otp-size" label="Size" onChange={setSize} options={sizes} value={size} />
          <SwitchField
            checked={separated}
            id="otp-separator"
            label="Separator"
            onCheckedChange={setSeparated}
          />
          <SwitchField
            checked={disabled}
            id="otp-disabled"
            label="Disabled"
            onCheckedChange={setDisabled}
          />
          <Separator />
          <PropsList props={otpProps} />
          <CompositionNote>
            Set <span className="font-mono text-foreground">length</span> to the number of slots.
            A separator splits the code visually.
          </CompositionNote>
        </div>
      }
    >
      <CanvasIntro description="Sizes, a label, and a short code." title="OTP field">
        <CanvasModeToggle mode={mode} onModeChange={setMode} />
      </CanvasIntro>
      {mode === "gallery" ? (
        <Gallery>
          <GalleryGroup label="Sizes">
            <Code />
            <Code size="lg" />
          </GalleryGroup>
          <GalleryGroup label="Label">
            <LabeledCode />
          </GalleryGroup>
          <GalleryGroup label="Four digits">
            <Code separated={false} />
          </GalleryGroup>
        </Gallery>
      ) : (
        <div className="flex min-h-80 flex-1 items-center justify-center p-8">
          <Code disabled={disabled} separated={separated} size={size} />
        </div>
      )}
    </PlaygroundShell>
  )
}
