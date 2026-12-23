export const govosSteps = [
  100, 200, 300, 400, 500, 600, 700, 800, 900, 1000,
] as const

export type GovosFamily = {
  name: string
  ramp: string
}

/** GovOS families remapped onto Linear/Tailwind ramps. */
export const govosFamilies: readonly GovosFamily[] = [
  { name: "neutral", ramp: "neutral" },
  { name: "primary", ramp: "blue" },
  { name: "danger", ramp: "red" },
  { name: "warning", ramp: "amber" },
  { name: "success", ramp: "emerald" },
  { name: "highlight", ramp: "orange" },
  { name: "info", ramp: "cyan" },
]

export const govosNeutralEnds = [
  {
    name: "lightest",
    token: "--color-neutral-lightest",
  },
  {
    name: "darkest",
    token: "--color-neutral-darkest",
  },
] as const

export function govosRampStep(step: (typeof govosSteps)[number]): number {
  return step === 1000 ? 950 : step
}
