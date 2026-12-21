"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import * as React from "react";
import { cn } from "@/lib/utils";

export type TabsVariant =
  | "primary-solid"
  | "primary-outline"
  | "neutral-solid"
  | "neutral-outline"
  | "underline";

const TabsVariantContext = React.createContext<TabsVariant>("primary-solid");

function listClassName(variant: TabsVariant): string {
  switch (variant) {
    case "primary-solid":
    case "primary-outline":
    case "neutral-solid":
    case "neutral-outline":
      return "rounded-lg border border-input bg-background p-0.5 text-foreground dark:border-white/16";
    case "underline":
      return "data-[orientation=vertical]:px-1 data-[orientation=horizontal]:py-1 *:data-[slot=tabs-tab]:hover:bg-accent";
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

function indicatorClassName(variant: TabsVariant): string {
  switch (variant) {
    case "primary-solid":
      return "-z-1 rounded-md bg-primary forced-colors:bg-[Highlight]";
    case "primary-outline":
      return "-z-1 rounded-md border border-primary-outline-border bg-primary/12 dark:bg-primary/20 forced-colors:border-[Highlight] forced-colors:bg-[Canvas]";
    case "neutral-solid":
      return "-z-1 rounded-md bg-neutral-600 forced-colors:bg-[Highlight]";
    case "neutral-outline":
      return "-z-1 rounded-md border border-neutral-600 bg-foreground/12 dark:border-neutral-600 dark:bg-foreground/16 forced-colors:border-[Highlight] forced-colors:bg-[Canvas]";
    case "underline":
      return "z-10 bg-primary data-[orientation=horizontal]:h-0.5 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:-translate-x-px data-[orientation=horizontal]:translate-y-px";
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

function tabClassName(variant: TabsVariant): string {
  switch (variant) {
    case "primary-solid":
      return "hover:text-foreground data-active:text-primary-foreground data-active:hover:text-primary-foreground";
    case "primary-outline":
      return "font-semibold text-foreground hover:text-foreground data-active:text-primary-outline-foreground data-active:hover:text-primary-outline-foreground";
    case "neutral-solid":
      return "hover:text-foreground data-active:text-white data-active:hover:text-white";
    case "neutral-outline":
      return "font-semibold text-foreground hover:text-foreground data-active:text-foreground data-active:hover:text-foreground";
    case "underline":
      return "";
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

export function Tabs({
  className,
  ...props
}: TabsPrimitive.Root.Props): React.ReactElement {
  return (
    <TabsPrimitive.Root
      className={cn(
        "flex flex-col gap-2 data-[orientation=vertical]:flex-row",
        className,
      )}
      data-slot="tabs"
      {...props}
    />
  );
}

export function TabsList({
  variant = "primary-solid",
  className,
  children,
  ...props
}: TabsPrimitive.List.Props & {
  variant?: TabsVariant;
}): React.ReactElement {
  return (
    <TabsVariantContext.Provider value={variant}>
      <TabsPrimitive.List
        className={cn(
          "relative z-0 flex w-fit items-center justify-center gap-x-0.5 text-muted-foreground",
          "data-[orientation=vertical]:flex-col data-[orientation=vertical]:gap-y-0.5",
          listClassName(variant),
          className,
        )}
        data-slot="tabs-list"
        data-variant={variant}
        {...props}
      >
        {children}
        <TabsPrimitive.Indicator
          className={cn(
            "absolute bottom-0 left-0 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) -translate-y-(--active-tab-bottom) transition-[width,translate] duration-200 ease-in-out",
            indicatorClassName(variant),
          )}
          data-slot="tab-indicator"
        />
      </TabsPrimitive.List>
    </TabsVariantContext.Provider>
  );
}

export function TabsTab({
  className,
  ...props
}: TabsPrimitive.Tab.Props): React.ReactElement {
  const variant = React.useContext(TabsVariantContext);

  return (
    <TabsPrimitive.Tab
      className={cn(
        "relative flex h-9 shrink-0 grow cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-transparent px-[calc(--spacing(2.5)-1px)] font-medium text-base outline-none transition-[color,background-color,box-shadow] hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring data-disabled:pointer-events-none data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-active:text-foreground data-disabled:opacity-64 sm:h-8 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0",
        tabClassName(variant),
        className,
      )}
      data-slot="tabs-tab"
      {...props}
    />
  );
}

export function TabsPanel({
  className,
  ...props
}: TabsPrimitive.Panel.Props): React.ReactElement {
  return (
    <TabsPrimitive.Panel
      className={cn("flex-1 outline-none", className)}
      data-slot="tabs-content"
      {...props}
    />
  );
}

export { TabsPrimitive, TabsTab as TabsTrigger, TabsPanel as TabsContent };
