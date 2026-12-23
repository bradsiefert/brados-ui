# App

Starter built from brados-ui.

Inside the design-system repo this app uses `workspace:*`. A copied app pins a git tag.

## Palettes

The header switches **Linear** and **GovOS**. Linear is the default.

## Develop

```bash
pnpm install
pnpm dev
```

`pnpm-workspace.yaml` records which dependency install scripts may run. Keep it when you copy this starter.

## Copy this starter

```bash
pnpm dlx tiged bradsiefert/brados-ui/apps/starter my-app
cd my-app
pnpm add 'github:bradsiefert/brados-ui#v0.1.0&path:/packages/ui'
pnpm install
pnpm dev
```

Pin tags. Do not track `main`.

## Update brados-ui

```bash
pnpm add 'github:bradsiefert/brados-ui#v0.2.0&path:/packages/ui'
```

## Add components

New primitives land in `packages/ui` in the brados-ui repo. Import them from `brados-ui/<name>`:

```tsx
import { Button } from "brados-ui/button"
```
