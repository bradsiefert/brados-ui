"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";
import { cn } from "../../lib/utils";

export const badgeVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-sm border border-transparent font-medium outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-64 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-3.5 sm:[&_svg:not([class*='size-'])]:size-3 [&_svg]:pointer-events-none [&_svg]:shrink-0 [button&,a&]:cursor-pointer [button&,a&]:pointer-coarse:after:absolute [button&,a&]:pointer-coarse:after:size-full [button&,a&]:pointer-coarse:after:min-h-11 [button&,a&]:pointer-coarse:after:min-w-11",
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default:
          "h-5.5 min-w-5.5 px-[calc(--spacing(1)-1px)] text-sm sm:h-4.5 sm:min-w-4.5 sm:text-xs",
        lg: "h-6.5 min-w-6.5 px-[calc(--spacing(1.5)-1px)] text-base sm:h-5.5 sm:min-w-5.5 sm:text-sm",
        sm: "h-5 min-w-5 rounded-[.25rem] px-[calc(--spacing(1)-1px)] text-xs sm:h-4 sm:min-w-4 sm:text-[.625rem]",
      },
      variant: {
        default:
          "bg-primary/16 text-foreground [button&,a&]:hover:bg-primary/24 dark:bg-[color-mix(in_srgb,var(--primary),black_55%)] dark:text-foreground dark:[button&,a&]:hover:bg-[color-mix(in_srgb,var(--primary),white_12%)]",
        error:
          "bg-red-200 text-red-950 dark:bg-red-900 dark:text-red-100",
        highlight:
          "bg-(--highlight-badge) text-(--highlight-badge-foreground) dark:bg-(--highlight-badge) dark:text-(--highlight-badge-foreground)",
        info: "bg-blue-200 text-blue-950 dark:bg-blue-900 dark:text-blue-100",
        outline:
          "border-input bg-background text-foreground dark:bg-input/32 [button&,a&]:hover:bg-accent/50 dark:[button&,a&]:hover:bg-input/48",
        secondary:
          "bg-muted text-foreground [button&,a&]:hover:bg-[color-mix(in_srgb,var(--muted),var(--color-black)_8%)] dark:bg-neutral-800 dark:text-foreground dark:[button&,a&]:hover:bg-[color-mix(in_srgb,var(--color-neutral-800),var(--color-white)_10%)]",
        success:
          "bg-emerald-200 text-emerald-950 dark:bg-emerald-900 dark:text-emerald-100",
        warning:
          "bg-(--warning-badge) text-(--warning-badge-foreground) dark:bg-(--warning-badge) dark:text-(--warning-badge-foreground)",
      },
    },
  },
);

export interface BadgeProps extends useRender.ComponentProps<"span"> {
  variant?: VariantProps<typeof badgeVariants>["variant"];
  size?: VariantProps<typeof badgeVariants>["size"];
}

export function Badge({
  className,
  variant,
  size,
  render,
  ...props
}: BadgeProps): React.ReactElement {
  const defaultProps = {
    className: cn(badgeVariants({ className, size, variant })),
    "data-slot": "badge",
  };

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(defaultProps, props),
    render,
  });
}
