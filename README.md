# brados-ui

Monorepo for the Brados design system.

- [`packages/ui`](packages/ui) — installable `brados-ui` source package
- [`apps/playground`](apps/playground) — prototyping workshop
- [`apps/starter`](apps/starter) — thin Next app template

## Palettes

The header switches **Linear** and **GovOS**.

- **Linear** (default): indigo primary, Linear surfaces, Tailwind color families.
- **GovOS**: GovOS ramps, blue primary, GovOS neutrals and status colors.

The choice is stored in `localStorage` as `colors-palette-source`. Custom / COSS (`p`) and light / dark (`d`) stay separate. The COSS preset toggle lives in the playground only.

## Develop

```bash
pnpm install
pnpm dev
```

Starter app:

```bash
pnpm dev:starter
```

## Start a new app

```bash
pnpm dlx tiged bradsiefert/brados-ui/apps/starter my-app
cd my-app
pnpm add 'github:bradsiefert/brados-ui#v0.1.0&path:/packages/ui'
pnpm install
pnpm dev
```

Keep `pnpm-workspace.yaml` from the starter so pnpm can install Next.js native deps. Pin a tag. Do not track `main`.

## Update an app

```bash
pnpm add 'github:bradsiefert/brados-ui#v0.2.0&path:/packages/ui'
```

## Release

Version lives in `packages/ui/package.json`. Tags are `v` plus that version.

```bash
pnpm release
```

Bumps, then tags:

```bash
pnpm release patch
pnpm release minor
pnpm release major
```

`pnpm release` creates an annotated tag and pushes it. A bump commit is `Release vX.Y.Z.` and updates the workspace package versions. `HEAD` must be a clean `main` that matches `origin/main`.

## Add components

Add primitives in `packages/ui`, then rewrite package `@/` imports:

```bash
pnpm ui:rewrite-imports
```

Import from the package:

```tsx
import { Button } from "brados-ui/button"
```
