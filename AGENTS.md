<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## COSS customization agent

This repo tracks local changes on top of stock COSS UI. See [COSS-CUSTOMIZATION-LOG.md](COSS-CUSTOMIZATION-LOG.md) and `.cursor/rules/coss-customization-agent.mdc`.

- **Token baseline:** git `04292fa`
- **Custom tokens:** `packages/ui/styles.css`
- **Stock snapshot:** `apps/playground/app/coss-default-preset.css` (COSS preset toggle, also a subtree via `data-ui-preset`)
- **Custom primitives:** `packages/ui/components/ui`. Playground and apps import `brados-ui/<name>`.
- **Frozen original:** `apps/playground/components/coss-stock` (`@/coss-stock/*`), last refreshed from the live registry on 2026-12-23. Refresh with `node scripts/refresh-coss-stock.mjs`. Composer also needs `packages/ui/lib/composer-*` and `packages/ui/hooks/use-composer-editor.ts`.
- **Upstream check:** `pnpm coss:audit` and `.agents/skills/coss-upstream-audit/SKILL.md`. Add new primitives in `packages/ui`, then run `pnpm ui:rewrite-imports`.
- **Only modified primitives (beyond icons):** `packages/ui/components/ui/button.tsx`, `tabs.tsx`, `alert.tsx`, `badge.tsx`, `checkbox.tsx`, `radio-group.tsx`, `toast.tsx`, `switch.tsx`, `toggle.tsx`, `toggle-group.tsx`, plus invalid field chrome on input/select and related fields, plus clickable `cursor-pointer` on menus, selects, labels, sidebar, calendar, and related controls. Global pointer rules live in `packages/ui/styles.css`. Reduced-motion scroll lives there too.
- **Palettes:** Linear is the default (indigo primary). GovOS is `data-palette="govos"`. Header switch or press `g`.
- **Playground:** `apps/playground`. New apps copy `apps/starter`.

## UI copy

Headers, buttons, and other short UI labels use Title Case. This is a strongly held design belief. That includes page titles, section headers, dialog titles, nav items, tabs, menu labels, and button labels.

Sentence case stays for body copy, descriptions, helper text, and placeholders that are full sentences. Proper names stay as names.

Do not rewrite Title Case labels into sentence case.
