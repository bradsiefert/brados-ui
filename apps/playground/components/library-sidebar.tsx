"use client"

import {
  ClockCounterClockwiseIcon,
  CornersOutIcon,
  PaletteIcon,
  SwatchesIcon,
  TableIcon,
  TextTIcon,
} from "@phosphor-icons/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type * as React from "react"

import {
  componentEntries,
  foundationEntries,
} from "@/lib/component-sections"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "brados-ui/sidebar"

const examplePages = [
  { title: "Sales CRM", href: "/sales-crm" },
  { title: "Kanban", href: "/kanban" },
  { title: "Workflow Editor", href: "/workflow-editor" },
  { title: "Tasks", href: "/todo" },
  { title: "Create Issue", href: "/sandbox/create-issue" },
] as const

const foundationIcons = {
  colors: PaletteIcon,
  "color-use": SwatchesIcon,
  typography: TextTIcon,
  "border-radii": CornersOutIcon,
  sizes: TableIcon,
} as const

export function LibrarySidebar(): React.ReactElement {
  const pathname = usePathname()
  const { isMobile, setOpenMobile } = useSidebar()

  function handleNavigate() {
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  return (
    <Sidebar>
      <nav aria-label="Library" className="flex h-full min-h-0 flex-col">
      <SidebarHeader>
        <div className="flex items-center gap-1">
          <Link
            href="/"
            className="flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2 py-1 group-data-[collapsible=icon]:px-0 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={handleNavigate}
          >
            <div className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-md bg-sidebar-primary px-1 font-mono font-semibold text-[10px] tracking-tight text-sidebar-primary-foreground">
              BkS
            </div>
            <div className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
              <span className="truncate font-mono font-semibold text-sm tracking-tight">
                brados
              </span>
              <span className="truncate text-muted-foreground text-xs">
                Design System
              </span>
            </div>
          </Link>
          <SidebarTrigger className="shrink-0" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Library</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={pathname === "/what-changed"}
                  render={
                    <Link href="/what-changed" onClick={handleNavigate} />
                  }
                >
                  <ClockCounterClockwiseIcon />
                  <span>What Changed</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Examples</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {examplePages.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    render={<Link href={item.href} onClick={handleNavigate} />}
                  >
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Foundations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {foundationEntries.map((item) => {
                const Icon = foundationIcons[item.slug as keyof typeof foundationIcons]
                return (
                  <SidebarMenuItem key={item.slug}>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      render={<Link href={item.href} onClick={handleNavigate} />}
                    >
                      {Icon ? <Icon /> : null}
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Components</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {componentEntries.map((item) => (
                <SidebarMenuItem key={item.slug}>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    render={<Link href={item.href} onClick={handleNavigate} />}
                  >
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      </nav>
      <SidebarRail />
    </Sidebar>
  )
}
