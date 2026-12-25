# COSS customization log

Reference for every change made to the default COSS UI scaffold in this project. Use this when debugging issues against stock COSS behavior or when reverting customizations.

**Baseline:** git commit `04292fa` (`feat: initial commit`) — state after `npx shadcn init @coss/style`.

**Last reviewed:** 2026-12-24 (playground accessibility: skip link, titles, landmarks, keyboard route focus; reduced-motion scroll).

**Last upstream check:** 2026-12-23. Live `@coss` registry imported into `components/coss-stock` and merged onto `components/ui`. See `.agents/skills/coss-upstream-audit/SKILL.md`. Chat was not installed.

---

## Summary

| Area | Files changed | Notes |
|------|---------------|-------|
| Design tokens | `packages/ui/styles.css` | Linear indigo primary, Linear-like surfaces, blue info, 8px radius, font weight tokens |
| Interaction | `packages/ui/styles.css` | Enabled clickable controls use `cursor: pointer`. Disabled controls use `not-allowed`. Text fields keep `cursor: text`. |
| Typography | `app/fonts.ts`, `app/layout.tsx`, `app/globals.css`, `app/coss-default-preset.css` | Custom: Source Sans 3, Source Serif 4, Fira Code, weights 424 / 600 / 720. COSS preset uses Cal Sans and Paper Mono (the faces coss.com ships) and weights 400 / 700. Serif stays Source Serif 4 in both presets. |
| Dependencies | `package.json` | `@base-ui/react` `^1.10.0`. Calendar uses `@daypicker/react`. Custom primitives use `@phosphor-icons/react`. `lucide-react` stays for `components/coss-stock` only. |
| UI primitives | `components/ui/button.tsx` | Custom variants. Height scale matches stock. Labels are `font-normal`. Filled hover and press darken in light and lighten in dark. |
| UI primitives | `components/ui/tabs.tsx` | Segmented tabs: `primary-solid` (default), `primary-outline`, `neutral-solid`, `neutral-outline`. Selected state is flush to the track edge. Underline stays stock. All variants work vertically. `TabsList` `size` is `sm` / `default` / `lg`. |
| UI primitives | `components/ui/alert.tsx` | Neutral `border` on every variant. Default status icon per variant (`icon={false}` hides it; a custom icon child replaces it). Icons are `size-5`. Semantic icons use `*-foreground`. Title is `font-semibold`. Fills: default `bg-secondary`; semantic `/8` light and `/16` dark (stock was transparent / `/4`). |
| UI primitives | `components/ui/badge.tsx` | Default is a primary wash. Status fills use ramp `200` in light and `900` in dark, with near-black `950` text in light. Warning is orange. Highlight is yellow. Solid destructive is removed. |
| UI primitives | `components/ui/checkbox.tsx`, `components/ui/radio-group.tsx` | Rest borders are `foreground/64` in light and `neutral-400` in dark. Selected fill stays primary with a darker light-mode border. Mixed checkbox uses primary fill and a white minus. Invalid uses a destructive fill. Check and radio dot stay the stock marks. Enabled controls use `cursor-pointer`. |
| UI primitives | field chrome + `select.tsx` | Invalid fields use a full destructive border and `red-100` fill (`--invalid` in dark: `red-950` mixed 70% with black). Invalid placeholders use foreground. Select trigger, items, and scroll arrows use `cursor-pointer`. Select group labels stay `cursor-default`. |
| UI primitives | clickable cursors | Menus, context menus, drawer items, combobox/autocomplete/composer options, labels, field labels, calendar day buttons, collapsible triggers, sidebar nav, and toolbar buttons use `cursor-pointer`. Slider thumbs use grab / grabbing. Stock `cursor-default` on menu-like items is overridden in `components/ui` only. |
| UI primitives | `components/ui/toggle-group.tsx` | Outline groups restore the pressed item border so the active toggle is separated from its neighbors. |
| UI primitives | `components/ui/switch.tsx` | Light off track is `neutral-300`. Dark off track stays `--input`. Enabled switch uses `cursor-pointer`. |
| UI primitives | `components/ui/toggle.tsx` | Pressed state matches `primary-outline` tabs. |
| UI primitives | `components/ui/toast.tsx` | Status icons use `*-foreground`. Description uses `foreground/80` instead of muted. |
| UI primitives | 17 icon-swapped files (see below) | `lucide-react` → `@phosphor-icons/react`. Directional carets keep upstream `rtl:rotate-180`. |
| UI primitives | overlay backdrops | Dialog, alert dialog, sheet, drawer, and command: `backdrop-blur-sm` removed. Scrim is `bg-black/48` (stock `bg-black/32`). |
| Accessibility | playground chrome + `packages/ui/styles.css` | Skip to Content targets `#main` and focuses it only when used. `#main` is not a tab stop otherwise, so theme switches do not focus the page container. Component and foundation pages have unique titles. Library sidebar is a named nav. Route focus moves to the new `h1` only after keyboard navigation. Reduced motion sets `scroll-behavior: auto`. Primitive a11y edits are deferred. |
| Preset tooling | `app/coss-default-preset.css`, `components/ui-preset-provider.tsx`, `components/theme-selector.tsx` | Restores baseline tokens at runtime (not part of COSS library). The same attribute also scopes a subtree. |
| Frozen original | `components/coss-stock/`, `scripts/refresh-coss-stock.mjs` | Stock primitives from the live `@coss` registry as of 2026-12-23, including `composer` and `segmented-control`. Token snapshot stays `04292fa`. App still imports `components/ui`. |
| Composer support | `lib/composer-*.ts`, `hooks/use-composer-editor.ts` | Copied for the new Composer primitive. `--from-registry` copies `/ui/` files only. |
| Colors page | `components/color-scale.tsx`, `components/palette-source.ts`, `components/theme-selector.tsx`, `lib/govos-palette.ts`, `app/globals.css`, `app/layout.tsx` | Header Linear / GovOS switch sets `data-palette` on `<html>`. Linear keeps indigo primary. GovOS remaps ramps and Custom semantics. Custom / COSS and light / dark stay separate. |
| Monorepo | `packages/ui`, `apps/playground`, `apps/starter` | Playground stays the workshop. Apps import git-tagged `brados-ui` from `packages/ui`. `apps/starter` replaces clone-and-eject. |

All other files under `packages/ui/components/ui/` match current `apps/playground/components/coss-stock` except `button.tsx`, `tabs.tsx`, `alert.tsx`, `badge.tsx`, `checkbox.tsx`, `radio-group.tsx`, `toast.tsx`, `switch.tsx`, `toggle.tsx`, `toggle-group.tsx`, field-chrome controls, the overlay backdrops, the icon-swapped primitives, and the clickable-cursor edits. Package files use relative imports. Consumers import `brados-ui/<name>`.

---

## Token changes (`app/globals.css`)

Custom values live in `:root:not([data-ui-preset="coss-default"]), [data-ui-preset="custom"]` and `.dark:not([data-ui-preset="coss-default"]), .dark [data-ui-preset="custom"]`. Stock values live in `app/coss-default-preset.css` on `:root[data-ui-preset="coss-default"], [data-ui-preset="coss-default"]` and `.dark[data-ui-preset="coss-default"], .dark [data-ui-preset="coss-default"]`. Semantic token values are unchanged. The extra selectors set those same values on the element that carries the attribute, so a subtree can use stock tokens while the rest of the page stays custom (and the reverse). Dark mode still follows `.dark` on `<html>`. The header toggle and the `p` hotkey still set or remove the attribute on `<html>`.

That snapshot **must** be `@import`ed from `app/globals.css` (after `@import "tailwindcss"`) so Tailwind compiles `--alpha()` at build time. Do not import it from `layout.tsx` as a sibling CSS file — `--alpha()` is not valid CSS in the browser, so border/input/muted/secondary/accent tokens get dropped and the COSS preset looks broken. `@theme inline` emits utilities as `var(--primary)` (and the other semantic names), so a subtree override of those variables changes `bg-primary` and the other color utilities inside it.

### Light mode (`:root`)

| Token | COSS default | Your custom |
|-------|-------------|-------------|
| `--background` | `var(--color-white)` | `var(--color-white)` |
| `--foreground` | `var(--color-neutral-800)` | `oklch(28.5% 0.011 271)` (`#282A30`) |
| `--sidebar` | `var(--color-neutral-50)` | `oklch(97.9% 0 0)` (`#F8F8F8`) |
| `--sidebar-foreground` | `color-mix(in srgb, var(--color-neutral-800) 64%, var(--sidebar))` | `oklch(28.5% 0.011 271)` |
| `--sidebar-primary-foreground` | `var(--color-neutral-50)` | `oklch(97.9% 0 0)` |
| `--muted-foreground` | `color-mix(in srgb, var(--color-neutral-500) 90%, var(--color-black))` | `oklch(54.2% 0.014 291)` (`#6F6E77`) |
| `--primary` | `var(--color-neutral-800)` | `var(--color-indigo-500)` (`#5E6AD2`) |
| `--primary-foreground` | `var(--color-neutral-50)` | `var(--color-white)` |
| `--info` | `var(--color-blue-500)` | `var(--color-blue-500)` |
| `--destructive` | `var(--color-red-500)` | `oklch(from var(--color-red-600) l calc(c * 0.78) h)` |
| `--border` | `--alpha(var(--color-black) / 8%)` | `--alpha(var(--color-black) / 8%)` |
| `--input` | `--alpha(var(--color-black) / 10%)` | `--alpha(var(--color-black) / 12%)` |
| `--muted` | `--alpha(var(--color-black) / 4%)` | `--alpha(var(--color-black) / 8%)` |
| `--ring` | `var(--color-neutral-400)` | `var(--color-indigo-500)` |
| `--radius` | `0.625rem` | `0.5rem` |

### Dark mode (`.dark`)

| Token | COSS default | Your custom |
|-------|-------------|-------------|
| `--background` | `color-mix(in srgb, var(--color-neutral-950) 95%, var(--color-white))` | `oklch(13.9% 0.003 246.3)` (`#08090A`) |
| `--foreground` | `var(--color-neutral-100)` | `oklch(97.8% 0.001 197.1)` (`#F7F8F8`) |
| `--sidebar` | `color-mix(in srgb, var(--color-neutral-950) 97%, var(--color-white))` | `oklch(17.2% 0.003 248)` (`#0F1011`) |
| `--header` | — | Same as the sidebar: `#F8F8F8` in light, `#0F1011` in dark. |
| `--sidebar-foreground` | `color-mix(in srgb, var(--color-neutral-100) 64%, var(--sidebar))` | `oklch(97.8% 0.001 197.1)` |
| `--card`, `--code` | `color-mix(in srgb, var(--background) 98%, var(--color-white))` | `oklch(17.2% 0.003 248)` (`#0F1011`) |
| `--popover` | `color-mix(in srgb, var(--background) 98%, var(--color-white))` | `oklch(21.7% 0.002 247.9)` (`#191A1B`) |
| `--muted-foreground` | `color-mix(in srgb, var(--color-neutral-500) 90%, var(--color-white))` | `oklch(64.9% 0.015 262.4)` (`#8A8F98`) |
| `--primary` | `var(--color-neutral-100)` | `oklch(from var(--color-indigo-600) l calc(c * 1.16) h)` |
| `--primary-foreground` | `var(--color-neutral-800)` | `var(--color-white)` |
| `--destructive` | `color-mix(in srgb, var(--color-red-500) 90%, var(--color-white))` | `oklch(from var(--color-red-600) l calc(c * 0.78) h)` |
| `--border` | `--alpha(var(--color-white) / 6%)` | `oklch(26.4% 0.01 268.3)` (`#23252A`) |
| `--destructive-foreground` | `var(--color-red-400)` | `var(--color-red-500)` |
| `--info` | `var(--color-blue-500)` | `var(--color-blue-500)` |
| `--info-foreground` | `var(--color-blue-400)` | `var(--color-blue-400)` |
| `--input` | `--alpha(var(--color-white) / 8%)` | `oklch(26.4% 0.01 268.3)` (`#23252A`) |
| `--input-border` | `--input` | `oklch(29.5% 0.01 268.3)` (`#2A2C32`). Outline buttons, field chrome, and selects use this in dark mode. Fills still read `--input`. |
| `--muted` | `--alpha(var(--color-white) / 4%)` | `--alpha(var(--color-white) / 8%)` |
| `--ring` | `var(--color-neutral-500)` | `var(--color-indigo-400)` |
| `--radius` | `0.625rem` | `0.5rem` |

### Tokens added (not in scaffold)

These do not exist in the default COSS theme. Components or utilities may depend on them.

| Token | Light value | Dark value |
|-------|-------------|------------|
| `--border-destructive` | `var(--color-red-500)` | `var(--color-red-500)` |
| `--destructive-outline-border` | `var(--destructive)` | `oklch(from var(--color-red-400) l calc(c * 0.84) h)` |
| `--destructive-outline-foreground` | `var(--destructive-foreground)` | `oklch(from var(--color-red-400) l calc(c * 0.84) h)` |
| `--primary-outline-border` | Linear `var(--color-indigo-600)`. GovOS `var(--primary)`. | Linear `var(--color-indigo-400)`. GovOS `var(--color-blue-400)`. |
| `--primary-outline-foreground` | Linear `var(--color-indigo-700)`. GovOS `var(--color-blue-700)`. | Linear `var(--color-indigo-400)`. GovOS `var(--color-blue-400)`. |
| `--invalid` | `var(--color-red-100)` | `color-mix(in oklch, var(--color-red-950) 70%, var(--color-black))` |
| `--warning` | Linear `var(--color-orange-500)`. GovOS `var(--color-amber-500)` (GovOS amber is orange). | Linear `var(--color-orange-400)`. GovOS `var(--color-amber-400)`. |
| `--warning-badge` / `--warning-badge-foreground` | Linear `orange-200` / `orange-950`. GovOS `amber-200` / `amber-950`. | Linear `orange-900` / `orange-100`. GovOS `amber-900` / `amber-100`. |
| `--highlight` / `--highlight-foreground` | Linear `amber-500` / `amber-800`. GovOS `orange-500` / `orange-800` (GovOS orange is yellow). | Linear `amber-400` / `amber-300`. GovOS `orange-400` / `orange-300`. |
| `--highlight-badge` / `--highlight-badge-foreground` | Linear `amber-200` / `amber-950`. GovOS `orange-200` / `orange-950`. | Linear `amber-900` / `amber-100`. GovOS `orange-900` / `orange-100`. |
| `--input-border` | `var(--input)` | Linear `oklch(29.5% 0.01 268.3)` (`#2A2C32`). GovOS stays on `--input`. |
| `--header` | `oklch(97.9% 0 0)` | `oklch(17.2% 0.003 248)` |
| `--neutral-lightest` | — | `#ffffff` |
| `--neutral-darkest` | — | Linear `neutral-950` (`oklch(14.5% 0 0)`). GovOS `#121212` |

### Font weight tokens added (shared `:root`)

| Token | Value | Maps to |
|-------|-------|---------|
| `--font-weights-regular` | `424` | Tailwind `font-normal` |
| `--font-weights-semibold` | `600` | Tailwind `font-semibold` |
| `--font-weights-bold` | `720` | Tailwind `font-bold` |

Defined on shared `:root` for the custom preset. The COSS preset overrides `--font-weights-regular` to `400` and `--font-weights-bold` to `700`, and points `--font-sans`, `--font-heading`, and `--font-mono` at Cal Sans and Paper Mono. `font-medium` (500) and `font-semibold` (600) stay the same in both presets.

### `@theme inline` font mappings

| Token | COSS default | Your custom |
|-------|-------------|-------------|
| `--font-heading` | separate `--font-heading` variable | `var(--font-sans)` (single Source Sans 3 instance) |
| `--font-serif` | — | `var(--font-serif)` (Source Serif 4) |
| `--font-weight-normal` | `400` | `var(--font-weights-regular)` (`424`) |
| `--font-weight-semibold` | `600` | `var(--font-weights-semibold)` |
| `--font-weight-bold` | `700` | `var(--font-weights-bold)` (`720`) |

### `@theme inline` color mappings added

Tailwind color aliases wired to the new outline tokens:

```css
--color-destructive-outline-border: var(--destructive-outline-border);
--color-destructive-outline-foreground: var(--destructive-outline-foreground);
--color-primary-outline-border: var(--primary-outline-border);
--color-primary-outline-foreground: var(--primary-outline-foreground);
--color-invalid: var(--invalid);
--color-input-border: var(--input-border);
--color-highlight: var(--highlight);
--color-highlight-foreground: var(--highlight-foreground);
```

### Palette source (`data-palette`)

The header Linear / GovOS control sets `data-palette="govos"` on `<html>` (stored as `colors-palette-source`). Absent attribute means Linear. A blocking script in `app/layout.tsx` applies the stored choice before paint. Stored `gds` still maps to GovOS.

`html[data-palette="govos"]` in `app/globals.css` rewrites `--palette-*`. `@theme static inline` points each `--color-*` ramp at the matching `--palette-*` variable, and utilities inline that same variable. White and black are unchanged.

Linear Custom `--primary` reads `--color-indigo-500` in light. Dark keeps indigo-600 lightness and hue, with chroma at 116% of that step. Linear Custom `--destructive` keeps red-600 lightness and hue, with chroma at 78% of the active red ramp. Dark destructive outline uses 84% chroma of red-400. Info reads the blue ramp, matching stock COSS. Linear light canvas is white, with sidebar and header on `#F8F8F8`. Dark canvas is `#08090A`, cards and sidebar `#0F1011`, popovers `#191A1B`.

GovOS Custom overrides those semantics: primary is GovOS blue (`blue-600` in light and dark), status colors follow the GovOS ramps, and surfaces follow GovOS neutrals. Field chrome still uses `neutral-lightest` / `neutral-darkest`.

Tailwind drops `--color-*` declarations that sit outside `@theme`, so the switch cannot write those names directly. `--palette-*` is a normal custom property, which is why the override survives the build.

| Linear family | GovOS family |
|-----------------|------------|
| neutral | neutral |
| blue, cyan | primary / info |
| red, rose | danger |
| emerald, teal | success |
| amber | warning |
| orange, purple | highlight |

Steps `50` and `100` share GovOS `100`. Step `950` uses GovOS `1000`. The other steps match by number (`200`→`200` … `900`→`900`). Hex values are copied into the GovOS CSS block.

### Base layer / global CSS

| Change | COSS default | Your custom |
|--------|-------------|-------------|
| `html` font | `@apply font-sans font-mono` | `@apply font-sans` only |
| `body` background | via `@apply bg-background` only | extra rule: `body { background-color: var(--background); }` |
| `--radius` location | inside `:root` token block | shared `:root { --radius: 0.625rem; }`. Custom selectors override to `0.5rem`. |

---

## Typography (`app/fonts.ts`, `app/layout.tsx`, `app/globals.css`)

| Change | COSS default (`04292fa`) | Your custom |
|--------|--------------------------|-------------|
| Sans font | Inter (`--font-sans`) | Source Sans 3 via `next/font/google` |
| Serif font | — | Source Serif 4 via `next/font/google` (`preload: false`) |
| Heading font | Inter (`--font-heading`, second instance) | Same Source Sans 3 instance; `--font-heading: var(--font-sans)` in `@theme` |
| Mono font | Geist Mono (`--font-mono`) | Fira Code (`preload: false`) |
| Font definitions | Inline in `layout.tsx` | Centralized in `app/fonts.ts` |
| `<html className>` | `"antialiased", "font-mono", …` then `"font-sans", …` | `"antialiased", "font-sans"` plus Source Sans 3, Source Serif 4, Fira Code, Cal Sans, and Paper Mono variables |
| Display | (default) | `display: "swap"` on all five fonts |

One `Source_Sans_3()` call only (not two) — avoids duplicate hosted font instances per Next.js docs. One `Source_Serif_4()` call sets `--font-serif`. The `04292fa` scaffold loaded Inter and Geist Mono. The COSS preset instead loads the faces coss.com ships, Cal Sans and Paper Mono, from `app/coss-fonts`. Those overrides sit on the same `data-ui-preset="coss-default"` selectors as the stock color tokens, including a subtree. The preset does not override `--font-serif`.

---

## Dependencies (`package.json`)

| Package | COSS default | Your custom |
|---------|-------------|-------------|
| `@base-ui/react` | `^1.10.0` | Same. OTP uses `OTPField`. Drawer uses `VirtualKeyboardProvider`. Combobox exports `createComboboxItems`. |
| Calendar | `@daypicker/react` | Same package. `react-day-picker` was removed. |
| Icons | `lucide-react` | `@phosphor-icons/react` on custom primitives. `lucide-react` stays installed for `components/coss-stock`. |
| Dropzone | — | Removed with the unused drop-in sandbox |

---

## Component changes

### Control height scale (desktop `sm:`)

Control heights match stock again: `sm`/`default`/`lg`/`xl` desktop 28 / 32 / 36 / 40. Showcase `#sizes` columns show 36 / 40.

Field chrome (`input`, `textarea`, `select`, `combobox`, `number-field`, `otp-field`, `input-group`) uses `neutral-lightest` in light mode and `neutral-darkest` in dark mode. Stock used the page background, then a translucent `input` wash in dark mode. Rest borders use `border-input-border` so Linear dark can lighten the hairline without changing `--input` fills. Focus still overrides that rest border. Invalid uses a full `destructive` border and a `red-100` fill (`--invalid` in dark), instead of the stock `destructive/36` border on the rest fill. Dark `--invalid` is `red-950` mixed 70% with black so the wash sits darker than the ramp step. Invalid placeholders use `text-foreground` so select, combobox, and input stay readable on the wash.

### `components/ui/button.tsx` (variant customizations)

#### New variant: `primary-outline`

Not present in stock COSS. Uses `--primary-outline-border` and `--primary-outline-foreground` tokens.

Usage in this project: `app/page.tsx` (`<Button variant="primary-outline">`).

#### Modified variant: `destructive-outline`

| Aspect | COSS default | Your custom |
|--------|-------------|-------------|
| Border | `border-input` | `border-destructive-outline-border` |
| Text | `text-destructive-foreground` | `text-destructive-outline-foreground` |
| Hover border | `hover:border-destructive/32` | `hover:border-destructive-outline-border` |
| Dark background | `dark:bg-input/32` | `dark:bg-destructive/16` |
| Dark hover/pressed | (none) | `dark:hover:bg-destructive/24`, `dark:data-pressed:bg-destructive/24` |

#### Label weight

Custom `button.tsx` uses `font-normal` (424). Stock `components/coss-stock/button.tsx` stays `font-medium`.

#### Filled hover

Stock filled buttons used `hover:bg-*/90`, which lightens the fill. Custom `default` and `destructive` darken on hover with `color-mix(..., black 10%)` and on press with 14% black. Dark mode lightens with 12% white on hover and 16% on press. `secondary` follows the same direction. `primary-outline` is unchanged.

#### Filled top highlight

`default` and `destructive` use a 1px white inset in light mode. Stock is 16%. Custom is 10%. Dark mode drops the inset and the colored drop shadow so the fill stays flat. Pressed and disabled still clear the remaining shadow.

#### Dark outline top highlight

Stock `outline` and custom outline variants draw a 1px white inset on the top edge in dark mode (`before:shadow` at white 6%). Custom dark mode drops that highlight so the hairline border stays even. Light mode still uses the stock 4% black bottom inset. Custom outline rest borders use `border-input-border`.

### Overlay backdrops

Stock `DialogBackdrop`, `AlertDialogBackdrop`, `SheetBackdrop`, `DrawerBackdrop`, and `CommandDialogBackdrop` use `bg-black/32 backdrop-blur-sm` and `supports-[-webkit-touch-callout:none]:absolute`. Custom drops the blur and uses `bg-black/48` in light and dark, and keeps the iOS absolute class. The slash is black opacity: 48% black is darker than 32%. Frozen originals in `components/coss-stock` still blur at 32%.

#### Unchanged button variants

`ghost`, `link`, and all `size` options match the scaffold. `secondary` keeps the stock rest fill and changes hover/press direction. `outline` matches the scaffold except the dark top highlight and `border-input-border` above.

### `components/ui/tabs.tsx` (segmented variants)

Stock default tabs used a muted track and a sliding background thumb. Custom segmented tabs keep the segmented shape and put the track on `bg-background` with `border-input`. Dark mode lightens that track to `border-white/16`. Segmented lists have no inset padding or inter-tab gap, so the selected indicator sits flush with the track edge. The indicator uses `rounded-lg` to match the list.

Variants:

- `primary-solid` (default): active tab `bg-primary` and `text-primary-foreground`
- `primary-outline`: primary wash, 1px `border-primary-outline-border`, `text-primary-outline-foreground`. Labels stay `font-medium`. Light text is one step darker than the border: Linear indigo-700, GovOS blue-700. Dark text still matches the border: Linear indigo-400, GovOS blue-400.
- `neutral-solid`: active tab `bg-neutral-600` and `text-white`
- `neutral-outline`: slightly darker foreground wash (`/12`, dark `/16`), 1px `border-neutral-600`, `text-foreground`, `font-semibold`
- `underline`: unchanged

All variants accept `orientation="vertical"`. The sliding indicator follows the active tab on both axes.

`TabsList` also accepts `size="sm" | "default" | "lg"` (default `"default"`). Size lives on the list and applies to every tab. A tab can override with its own `size`. Desktop tab heights stay 26 / 30 / 34. With the inset removed, segmented lists are the tab height plus the track borders. Current stock tabs now also accept `size` and share segmented-control styling. Custom tabs keep the local variants and only took the upstream `motion-reduce:transition-none` indicator class.

```tsx
<TabsList>
  <TabsTab value="overview">Overview</TabsTab>
</TabsList>

<TabsList size="sm">
  <TabsTab value="overview">Overview</TabsTab>
</TabsList>

<TabsList variant="primary-outline">
  <TabsTab value="overview">Overview</TabsTab>
</TabsList>

<TabsList variant="neutral-solid">
  <TabsTab value="overview">Overview</TabsTab>
</TabsList>
```

### `components/ui/alert.tsx`

Stock alerts used a tinted border (`border-destructive/32` and the matching status colors), a 4% fill, and no icon unless the caller passed one. Custom alerts keep the stock layout and use the hairline `--border` on every variant. Default fill is `bg-secondary`. Semantic fills are `/8` in light mode and `/16` in dark mode. Warning reads `--warning`, which is orange on Linear and GovOS.

Each variant renders a Phosphor status icon by default: `InfoIcon` for `default` and `info`, `CheckCircleIcon` for `success`, `WarningIcon` for `warning`, `WarningCircleIcon` for `error`. Icons are `size-5`. Semantic icons use the matching `*-foreground` token (two steps darker than the `500` fill in light mode). Default icons stay `text-muted-foreground`. `AlertTitle` is `font-semibold`. `icon={false}` hides the icon. A custom icon child still replaces the default. Frozen `components/coss-stock/alert.tsx` stays stock.

```tsx
<Alert variant="error">
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>Check the card and try again.</AlertDescription>
</Alert>
```

### `components/ui/badge.tsx`

Stock badges used a solid primary default and faint status washes (`/8` light, `/16` dark). Custom badges follow the GovOS ramps more closely: default is `bg-primary/16` with foreground text, status fills are ramp `200` in light and `900` in dark, and light status text is ramp `950`. Warning uses `--warning-badge` (orange). Highlight uses `--highlight-badge` (yellow). Secondary is `bg-muted`. Outline stays. Solid `destructive` is removed.

### `components/ui/checkbox.tsx` and `components/ui/radio-group.tsx`

Stock rest borders used `--input`. Custom rest borders are `foreground/64` in light and `neutral-400` in dark. Selected controls keep the stock check and radio dot. Light selected borders mix 40% black into primary. Mixed checkboxes use the same primary fill as checked, with a white minus. Invalid selected and empty controls use a destructive fill.

### `components/ui/switch.tsx`

Stock off track used `--input`. Custom light off track is `neutral-300`, two to three steps darker. Dark off track stays `--input`.

### `components/ui/toggle.tsx`

Stock pressed used `bg-input/64`. Custom pressed matches `primary-outline` tabs: `border-primary-outline-border`, `bg-primary/12` (`/20` dark), `text-primary-outline-foreground`. Labels stay `font-medium`. Hover on pressed darkens in light (`/16`) and lightens in dark (`/28`).

### `components/ui/toggle-group.tsx`

Outline toggle groups collapse shared inner borders. Custom groups restore `border-s` / `border-e` (or `border-t` / `border-b` when vertical) on the pressed item and raise it with `z-1`, so the active toggle keeps a dividing line against its neighbors.

### `components/ui/toast.tsx`

Stock status icons used the `500` status fills. Custom toast icons use the darker `*-foreground` tokens. Description text is `foreground/80` instead of muted.

### Icon swap primitives (`lucide-react` → `@phosphor-icons/react`)

Import and icon component names only, plus upstream `rtl:rotate-180` on directional carets. Restore Lucide from `components/coss-stock` to revert.

| File | Notes |
|------|-------|
| `accordion.tsx` | `CaretDownIcon` |
| `autocomplete.tsx` | `CaretUpDownIcon`, `XIcon` |
| `breadcrumb.tsx` | `CaretRightIcon`, `DotsThreeIcon` |
| `calendar.tsx` | `CaretLeftIcon`, `CaretRightIcon`, `CaretUpDownIcon` |
| `combobox.tsx` | `CaretUpDownIcon`, `XIcon` |
| `command.tsx` | `MagnifyingGlassIcon` |
| `context-menu.tsx` | `CaretRightIcon` |
| `dialog.tsx` | `XIcon` |
| `drawer.tsx` | `CaretRightIcon`, `XIcon` |
| `menu.tsx` | `CaretRightIcon` |
| `number-field.tsx` | `MinusIcon`, `PlusIcon` |
| `pagination.tsx` | `CaretLeftIcon`, `CaretRightIcon`, `DotsThreeIcon` |
| `select.tsx` | `CaretDownIcon`, `CaretUpIcon`, `CaretUpDownIcon` |
| `sheet.tsx` | `XIcon` |
| `sidebar.tsx` | `SidebarSimpleIcon` |
| `spinner.tsx` | `CircleNotchIcon`; added `"use client"` (Phosphor SSR) |
| `toast.tsx` | `WarningCircleIcon`, `CheckCircleIcon`, `InfoIcon`, `CircleNotchIcon`, `WarningIcon` |

### Unmodified primitives

After the 2026-12-23 registry import, compare custom files against `components/coss-stock`, not `04292fa`. Remaining local diffs are the restyles above, overlay backdrops, field chrome, Phosphor swaps, and import-path rewrites.

These match current stock except import paths where a sibling primitive is imported:

`avatar`, `card`, `checkbox-group`, `empty`, `fieldset`, `form`, `frame`, `group`, `kbd`, `meter`, `popover`, `preview-card`, `progress`, `scroll-area`, `segmented-control`, `separator`, `skeleton`, `table`, `tooltip`.

`collapsible`, `composer`, `field`, `label`, `slider`, and `toolbar` match stock except clickable cursor classes.

Dialog, sheet, alert-dialog, empty, and card titles took upstream `font-heading` weights. Field chrome still keeps local fills, borders, and invalid placeholders, and took upstream `text-foreground`, autofill text color, and textarea `inline-grid`.

The showcase page uses stock `Card`, `CardHeader`, `CardTitle`, `CardDescription`, and `CardPanel` with no component-level edits.

## App-only files (not COSS library changes)

These were added for local development and do not change COSS primitives:

| File | Purpose |
|------|---------|
| `apps/playground/app/coss-default-preset.css` | Snapshot of `04292fa` tokens; applied when `data-ui-preset="coss-default"`. Imported from playground `globals.css` so `--alpha()` compiles. |
| `apps/playground/components/ui-preset-provider.tsx` | Custom / COSS preset toggle + `p` hotkey |
| `apps/playground/components/theme-selector.tsx` | Linear/GovOS + light/dark + preset UI; Phosphor icons (`MoonIcon`, `SunIcon`, `PaletteIcon`) |
| `packages/ui/components/theme-selector.tsx` | Starter Linear/GovOS + light/dark UI. No COSS preset switch. |
| `apps/playground/app/page.tsx` | Overview canvas for the design system library |
| `apps/playground/components/playground/playground-shell.tsx` | Library chrome: one-row toolbar, page titles in the canvas. `next.config.ts` hides the Next.js dev indicator. |
| Example pages | `/sales-crm`, `/kanban`, `/workflow-editor`, `/todo`, `/sandbox/create-issue`. Sidebar **Examples** group. Copy `apps/starter` for a new app. |
| `apps/playground/components/playground/button-playground.tsx` | Button gallery and specimen follow the header Custom / COSS toggle. COSS renders `coss-stock/button`. Custom renders `brados-ui/button`. |
| `apps/playground/components/showcase/color-use.tsx` | Foundation page `/foundations/color-use` shows every component that uses color, with fills, status, and selected states side by side. |

---

## Frozen original and a future COSS release

Two copies, same public props.

| Copy | Path | Import |
|------|------|--------|
| Custom (what apps use) | `packages/ui/components/ui` | `brados-ui/<name>` |
| Original (frozen COSS) | `apps/playground/components/coss-stock` | `@/coss-stock/...` |

Playground `tsconfig.json` maps `@/coss-stock/*` to `./components/coss-stock/*`. Package files use relative imports. Do not retarget the shadcn `ui` alias.

`apps/playground/components/coss-stock` is the live `@coss` registry snapshot imported on 2026-12-23, with sibling imports rewritten from `@/components/ui/` and `@/registry/default/ui/` to `@/coss-stock/`. Original scaffold commit `04292fa` remains the token baseline. Stock button variants, Lucide icons, and current registry behavior stay in that folder. Custom button variants and Phosphor swaps stay in `packages/ui`.

Button comparison is the component page (`/components/button`), not a second column. The header Custom / COSS toggle (and `p`) swaps tokens for the page and swaps the button implementation in the gallery and specimen. COSS shows the stock button (no `primary-outline`, scaffold heights, Lucide loader and example icons). Custom shows the local button. Other component pages still render the custom primitives only.

### Prop rule

Do not add, remove, or change public props on either copy as part of a refresh. A future COSS release may change props; that upstream change is applied to both copies so they stay aligned. Keep local visual diffs: `primary-outline`, restyled `destructive-outline`, overlay backdrops without `backdrop-blur-sm`, Phosphor icon imports, field chrome, and the semantic token values in `packages/ui/styles.css`. Do not port the 100–1000 color scale. Do not change semantic token values while refreshing components.

### Refresh command

`node scripts/refresh-coss-stock.mjs` (`pnpm coss-stock:refresh`). It replaces `apps/playground/components/coss-stock` only. It rewrites `@/components/ui/` and `@/registry/default/ui/` to `@/coss-stock/`, and `@/registry/default/hooks/` plus `@/registry/default/lib/` to the shared `@/hooks/` and `@/lib/` aliases. It does not run the shadcn CLI and does not overwrite `packages/ui/components/ui`.

```bash
# Preview old stock vs new stock. Exit 1 means they differ. Nothing is written.
node scripts/refresh-coss-stock.mjs --ref <git-ref> --diff
node scripts/refresh-coss-stock.mjs --from-dir /tmp/coss-next --diff
node scripts/refresh-coss-stock.mjs --from-registry --diff

# Replace the frozen original from a git ref whose components/ui tree is stock COSS.
node scripts/refresh-coss-stock.mjs --ref <git-ref>

# Replace the frozen original from a directory of COSS primitive files.
node scripts/refresh-coss-stock.mjs --from-dir /tmp/coss-next

# Replace the frozen original from the live @coss registry (https://coss.com/ui/r/{name}.json).
node scripts/refresh-coss-stock.mjs --from-registry

# Same as a replace, then three-way-merge that old→new stock delta onto packages/ui/components/ui.
node scripts/refresh-coss-stock.mjs --from-registry --apply
```

`--from-dir` and `--from-registry` are the registry paths. `shadcn add @coss/<name>` writes through the `ui` alias into `packages/ui/components/ui`. Do not use it to refresh stock.

Read-only upstream check: `node scripts/audit-coss-upstream.mjs` (`pnpm coss:audit`). Follow `.agents/skills/coss-upstream-audit/SKILL.md`. `--from-registry` copies `/ui/` files only; Composer libs, Composer hooks, and Chat files are outside that copy.

### How the delta is applied

`--apply` snapshots the current `components/coss-stock` as the merge base, writes the new stock, then runs `git merge-file` for each primitive:

- base: previous stock (`@/coss-stock` imports)
- ours: `packages/ui/components/ui/<file>`
- theirs: new stock (`@/coss-stock` imports)

Lines that changed only locally (heights, variants, Phosphor imports) stay, because base and theirs still agree. Lines that changed only upstream are taken. Overlapping edits leave conflict markers. Custom-only files are left alone. Upstream files that disappeared are reported and not deleted from `packages/ui/components/ui`. A new upstream file is added under `packages/ui/components/ui` with imports rewritten to relative package paths.

After `--apply`, review conflicts before keeping them. Keep the local visual hunks. Keep public props identical on both copies. Re-run `--diff` only before the replace; once stock has been replaced, a second `--apply` with the same source is a no-op.

## How to restore COSS defaults

### Tokens only (runtime)

Use the **COSS** preset in the playground header toggle, or press `p`. This applies `apps/playground/app/coss-default-preset.css` (imported from playground `globals.css`) without editing files.

### Tokens (permanent revert)

```bash
git show 04292fa:app/globals.css > packages/ui/styles.css
```

Then strip Tailwind boot and the COSS preset import from `packages/ui/styles.css`. Keep playground `globals.css` as the app stylesheet. Remove the `:not([data-ui-preset="coss-default"])` selectors and shared `:root { --radius }` block if you also remove the preset system.

### Button component

```bash
git show 04292fa:components/ui/button.tsx > packages/ui/components/ui/button.tsx
pnpm ui:rewrite-imports
```

### Tabs component

```bash
git show 04292fa:components/ui/tabs.tsx > packages/ui/components/ui/tabs.tsx
pnpm ui:rewrite-imports
```

### Alert component

```bash
git show 04292fa:components/ui/alert.tsx > packages/ui/components/ui/alert.tsx
pnpm ui:rewrite-imports
```

### Layout / typography

```bash
git show 04292fa:app/layout.tsx > apps/playground/app/layout.tsx
rm -f apps/playground/app/fonts.ts
# Restore Inter + Geist Mono imports; remove Source Sans 3 / Source Serif 4 / Fira Code
```

Revert font weight tokens and `--font-heading` alias in `packages/ui/styles.css` manually or from git.

### Icons (per primitive)

```bash
git show 04292fa:components/ui/<name>.tsx > packages/ui/components/ui/<name>.tsx
pnpm ui:rewrite-imports
pnpm --filter playground add lucide-react
pnpm --filter brados-ui remove @phosphor-icons/react
```

### Full scaffold restore (tokens + button + tabs + layout + icons)

```bash
git show 04292fa:app/globals.css > packages/ui/styles.css
git show 04292fa:components/ui/button.tsx > packages/ui/components/ui/button.tsx
git show 04292fa:components/ui/tabs.tsx > packages/ui/components/ui/tabs.tsx
git show 04292fa:components/ui/alert.tsx > packages/ui/components/ui/alert.tsx
git show 04292fa:app/layout.tsx > apps/playground/app/layout.tsx
pnpm ui:rewrite-imports
```

---

## Quick diagnostic checklist

When something looks wrong compared to stock COSS:

1. **Toggle COSS preset** — if it fixes the issue, a token in the tables above is the cause.
2. **COSS preset missing borders/washes** — inspect computed `--border` / `--input` / `--muted` on `<html>`. If they are empty or still `--alpha(...)`, the snapshot is not going through Tailwind. Keep `@import "./coss-default-preset.css"` in playground `globals.css` after `@import "tailwindcss"` and the package stylesheet.
3. **Check button variants** — `primary-outline` and customized `destructive-outline` only exist in your `button.tsx`.
4. **Check page background** — custom light `--background` is white; dark `--background` is `#08090A`. Cards are white in light and `#0F1011` in dark. Sidebar and header are `#F8F8F8` in light and `#0F1011` in dark. Popover is white in light and `#191A1B` in dark. Scaffold page is white (light) or a mix of `neutral-950` (dark), and its sidebar stays on `neutral-50` / a `neutral-950` mix.
5. **Check input/muted opacity** — custom light input is 12% black; dark `--input` fill stays `#23252A`. Dark control borders use `--input-border` `#2A2C32`. `--border` stays `#23252A`. Muted stays 8%. Scaffold uses 10% / 4% (light) and 8% / 4% (dark).
6. **Confirm primitive** — compare `packages/ui/components/ui/<name>.tsx` with `apps/playground/components/coss-stock/<name>.tsx`. Expect local diffs in `button.tsx`, `tabs.tsx`, `alert.tsx`, `badge.tsx`, `checkbox.tsx`, `radio-group.tsx`, `toast.tsx`, `switch.tsx`, `toggle.tsx`, `toggle-group.tsx`, field chrome files, overlay backdrops, and the icon-swapped files.
7. **Control heights** — desktop `lg` is 36px and Button `xl` is 40px, matching stock. Use `/foundations/sizes` to verify.
8. **Icon appearance** — Phosphor stroke/style differs from Lucide; not a token issue.
9. **Fonts** — custom preset uses Source Sans 3, Source Serif 4, Fira Code, and weights 424 / 600 / 720. COSS preset uses Cal Sans, Paper Mono, and weights 400 / 700. Serif stays Source Serif 4 when the preset is COSS.

---

## Regenerating this log

```bash
git diff 04292fa -- app/globals.css app/layout.tsx
diff -ru apps/playground/components/coss-stock packages/ui/components/ui
```

Token baseline commit: `04292fa`. Stock primitives: live registry snapshot in `apps/playground/components/coss-stock`. Custom tokens live in `packages/ui/styles.css`.
