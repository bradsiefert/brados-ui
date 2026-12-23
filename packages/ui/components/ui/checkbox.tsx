"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import type React from "react";
import { cn } from "../../lib/utils";

export function Checkbox({
  className,
  ...props
}: CheckboxPrimitive.Root.Props): React.ReactElement {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        "group/checkbox relative inline-flex size-4.5 shrink-0 items-center justify-center rounded-[.25rem] border border-foreground/64 bg-background not-dark:bg-clip-padding shadow-xs/5 outline-none ring-ring transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[3px] not-data-disabled:not-data-checked:not-data-indeterminate:not-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-background aria-invalid:border-destructive aria-invalid:bg-destructive focus-visible:aria-invalid:border-destructive focus-visible:aria-invalid:ring-destructive/48 data-checked:border-[color-mix(in_srgb,var(--primary),black_40%)] data-checked:bg-primary data-indeterminate:border-[color-mix(in_srgb,var(--primary),black_40%)] data-indeterminate:bg-primary cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-64 sm:size-4 dark:border-neutral-400 dark:not-data-checked:not-data-indeterminate:bg-input/32 dark:aria-invalid:border-destructive dark:aria-invalid:bg-destructive dark:aria-invalid:ring-destructive/24 dark:data-checked:border-primary dark:data-indeterminate:border-primary dark:not-data-disabled:not-data-checked:not-data-indeterminate:not-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)] [[data-disabled],[data-checked],[data-indeterminate],[aria-invalid]]:shadow-none",
        className,
      )}
      data-slot="checkbox"
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className="absolute -inset-px flex items-center justify-center rounded-[.25rem] text-primary-foreground data-unchecked:hidden data-checked:bg-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground group-aria-invalid/checkbox:data-checked:bg-destructive group-aria-invalid/checkbox:data-indeterminate:bg-destructive group-aria-invalid/checkbox:text-white"
        data-slot="checkbox-indicator"
        render={(
          props: React.ComponentProps<"span">,
          state: CheckboxPrimitive.Indicator.State,
        ) => (
          <span {...props}>
            {state.indeterminate ? (
              <svg
                aria-hidden="true"
                className="size-3.5 sm:size-3"
                fill="none"
                height="24"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                viewBox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M5.252 12h13.496" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="size-3.5 sm:size-3"
                fill="none"
                height="24"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                viewBox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
              </svg>
            )}
          </span>
        )}
      />
    </CheckboxPrimitive.Root>
  );
}

export { CheckboxPrimitive };
