# brados-ui

Starter template built on COSS UI. Custom tokens live in `app/globals.css`. The playground is the design-system viewer.

## Palettes

The header switches **Linear** and **GovOS**.

- **Linear** (default): indigo primary, Linear surfaces, Tailwind color families.
- **GovOS**: GovOS ramps, blue primary, GovOS neutrals and status colors.

The choice is stored in `localStorage` as `colors-palette-source`. Custom / COSS (`p`) and light / dark (`d`) stay separate.

## Develop

```bash
pnpm install
pnpm dev
```

## Eject the playground

When you start a real app from this template:

```bash
pnpm eject
```

That removes the playground, foundations, example pages, COSS comparison tooling, and leaves tokens, fonts, `components/ui`, light/dark, and the Linear / GovOS switch.

## Add components

```bash
pnpm dlx shadcn@latest add @coss/button
```

Import from `@/components/ui`:

```tsx
import { Button } from "@/components/ui/button"
```
