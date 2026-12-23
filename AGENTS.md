<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## COSS customization agent

This repo tracks local changes on top of stock COSS UI. See [COSS-CUSTOMIZATION-LOG.md](COSS-CUSTOMIZATION-LOG.md) and `.cursor/rules/coss-customization-agent.mdc`.

- **Token baseline:** git `04292fa`
- **Custom tokens:** `app/globals.css`
- **Stock snapshot:** `app/coss-default-preset.css` (COSS preset toggle, also a subtree via `data-ui-preset`)
- **Custom primitives:** `components/ui` (`@/components/ui`). The app imports these.
- **Frozen original:** `components/coss-stock` (`@/coss-stock/*`), last refreshed from the live registry on 2026-12-23. Refresh with `node scripts/refresh-coss-stock.mjs`. Do not retarget the `ui` alias. Composer also needs `lib/composer-*` and `hooks/use-composer-editor.ts`.
- **Upstream check:** `pnpm coss:audit` and `.agents/skills/coss-upstream-audit/SKILL.md`. Do not `shadcn add @coss/*` into `components/ui`.
- **Only modified primitives (beyond icons):** `components/ui/button.tsx`, `components/ui/tabs.tsx`, `components/ui/alert.tsx`, `components/ui/badge.tsx`, `components/ui/checkbox.tsx`, `components/ui/radio-group.tsx`, `components/ui/toast.tsx`, `components/ui/switch.tsx`, `components/ui/toggle.tsx`, `components/ui/toggle-group.tsx`, plus invalid field chrome on input/select and related fields, plus clickable `cursor-pointer` on menus, selects, labels, sidebar, calendar, and related controls. Global pointer rules live in `app/globals.css`.
- **Palettes:** Linear is the default (indigo primary). GovOS is `data-palette="govos"`. Header switch or press `g`.
- **Playground:** foundations and components stay until `pnpm eject`.

## UI copy

Headers, buttons, and other short UI labels use Title Case. This is a strongly held design belief. That includes page titles, section headers, dialog titles, nav items, tabs, menu labels, and button labels.

Sentence case stays for body copy, descriptions, helper text, and placeholders that are full sentences. Proper names stay as names.

Do not rewrite Title Case labels into sentence case.
