---
name: coss-upstream-audit
description: Checks whether COSS UI published updates since this repo's frozen baseline, then audits how those updates would merge into the customized primitives. Use when the user asks to check COSS updates, sync the registry, refresh coss-stock, or audit an upstream COSS import.
---

# COSS upstream audit

Read-only by default. Apply only when the user asks to import.

## Sources

- Changelog: `https://coss.com/ui/docs/changelog.md` (lags the registry)
- Docs map: `https://coss.com/ui/llms.txt`
- Registry index: `https://coss.com/ui/r/registry.json`
- Item JSON: `https://coss.com/ui/r/{name}.json`
- Local baseline: token baseline `04292fa`; frozen primitives `apps/playground/components/coss-stock` (registry snapshot); custom copy `packages/ui/components/ui`
- Customization record: `COSS-CUSTOMIZATION-LOG.md`

The live registry is the source of truth. Changelog entries can miss later registry items.

## Check

1. Read `COSS-CUSTOMIZATION-LOG.md`.
2. Fetch the changelog and note every entry after the baseline date (`2026-06-15`) and after **Last upstream check**.
3. Run `node scripts/audit-coss-upstream.mjs`. It diffs registry ui files against `apps/playground/components/coss-stock`, previews a three-way merge onto `packages/ui/components/ui`, and reports dependency blockers. It writes nothing.
4. Fetch `https://coss.com/ui/r/style.json` if the script reports token mismatches.
5. Treat `@coss/chat` as opt-in. It is not a `components/ui` primitive.

Done when every changed, added, and removed registry ui file is classified, every merge conflict is named, and every dependency blocker is listed.

## Import rules

Keep these when merging:

- Playground and app imports stay on `brados-ui/<name>`. Do not retarget the shadcn `ui` alias.
- Do not run `shadcn add @coss/<name>` or `@coss/ui` or `@coss/style`. Those write through `components.json` into `packages/ui/components/ui` and `packages/ui/styles.css`.
- Refresh stock with `node scripts/refresh-coss-stock.mjs --from-registry`. Preview first with `--diff`. Apply to custom files only with `--apply`.
- `--from-registry` copies `/ui/` files only. Composer libs, composer hooks, and Chat files need a separate copy.
- Keep local visual diffs: Phosphor icons, overlay `bg-black/48` with no blur, field chrome, button/tabs/alert/badge/checkbox/radio/toast/switch/toggle restyles, custom tokens.
- Keep public props aligned on `packages/ui/components/ui` and `apps/playground/components/coss-stock`.
- After adding a custom primitive, run `pnpm ui:rewrite-imports` so package files keep relative imports.
- Do not change custom semantic tokens while refreshing components.
- Do not update `apps/playground/app/coss-default-preset.css` unless stock tokens themselves changed.

Resolve conflicts by keeping the local hunk and porting the upstream behavior onto it. Typical pairs: Phosphor icon plus `rtl:rotate-180`, overlay scrim plus the iOS `supports-[-webkit-touch-callout:none]:absolute` class, field chrome plus upstream text/autofill/grid fixes.

## Dependency gate

Do not land registry files that import APIs the installed packages lack.

Check at least:

- `@base-ui/react` for `OTPField`, `Drawer.VirtualKeyboardProvider`, and `Combobox.createItems`
- `@daypicker/react` if `calendar.tsx` imports it
- Composer lib/hook files if `composer.tsx` is added
- `motion` and Lucide if Chat is installed

Bump packages first, then refresh stock, then merge custom files.

## Report

```markdown
# COSS upstream audit

**Checked:** [date]
**Baseline:** 04292fa / last upstream check [date]
**Registry:** https://coss.com/ui/r/registry.json

## Verdict
[updates available / already current]. [safe to import after X / blocked by Y]

## Upstream changes
- changelog entries
- new / removed / changed primitives
- token / style changes
- extras the ui refresh misses (composer libs, chat)

## Import impact
- clean merges
- conflict files and the local hunk to keep
- new files to add to both copies
- dependency gate

## Recommended import order
1. ...
```

After a check, update **Last upstream check** in `COSS-CUSTOMIZATION-LOG.md`. After an import, also update the customization tables, `apps/playground/components/coss-stock`, and the frozen-original section.
