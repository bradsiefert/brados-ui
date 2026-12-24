"use client"

import { createContext, useContext, type ReactNode } from "react"

import { AppHotkeys } from "@/components/app-hotkeys"
import { LibrarySidebar } from "@/components/library-sidebar"
import { ThemeSelector } from "@/components/theme-selector"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "brados-ui/sidebar"

const PersistentShellContext = createContext(false)

function SidebarReveal(): ReactNode {
  const { isMobile, openMobile, state } = useSidebar()
  const hidden = isMobile ? !openMobile : state === "collapsed"

  if (!hidden) {
    return null
  }

  return (
    <div className="pointer-events-none fixed start-3 top-2.5 z-30">
      <div className="pointer-events-auto rounded-lg border bg-header p-0.5 shadow-sm/5">
        <SidebarTrigger />
      </div>
    </div>
  )
}

function ShellHeader(): ReactNode {
  return (
    <header className="sticky top-0 z-20 flex min-h-12 shrink-0 items-center justify-end gap-2 border-b bg-header px-4 py-2">
      <div className="flex min-w-0 items-center justify-end gap-2">
        <AppHotkeys />
        <ThemeSelector />
      </div>
    </header>
  )
}

function ShellBody({
  children,
  inspector,
}: {
  children: ReactNode
  inspector?: ReactNode
}): ReactNode {
  return (
    <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
      <div className="flex min-w-0 flex-1 flex-col lg:overflow-y-auto">
        <div className="flex min-h-full flex-1 flex-col">{children}</div>
      </div>
      {inspector ? (
        <aside
          aria-label="Inspector"
          className="border-t bg-sidebar lg:w-80 lg:shrink-0 lg:overflow-y-auto lg:border-s lg:border-t-0"
        >
          {inspector}
        </aside>
      ) : null}
    </div>
  )
}

export function LibraryFrame({ children }: { children: ReactNode }): ReactNode {
  return (
    <PersistentShellContext.Provider value={true}>
      <SidebarProvider>
        <LibrarySidebar />
        <SidebarInset className="lg:h-svh lg:overflow-hidden" id="main" tabIndex={-1}>
          <SidebarReveal />
          <ShellHeader />
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </PersistentShellContext.Provider>
  )
}

export function PlaygroundShell({
  children,
  inspector,
}: {
  children: ReactNode
  inspector?: ReactNode
}): ReactNode {
  const persistent = useContext(PersistentShellContext)

  if (persistent) {
    return <ShellBody inspector={inspector}>{children}</ShellBody>
  }

  return (
    <SidebarProvider>
      <LibrarySidebar />
      <SidebarInset className="lg:h-svh lg:overflow-hidden" id="main" tabIndex={-1}>
        <SidebarReveal />
        <ShellHeader />
        <ShellBody inspector={inspector}>{children}</ShellBody>
      </SidebarInset>
    </SidebarProvider>
  )
}

export function CanvasIntro({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children?: React.ReactNode
}): React.ReactElement {
  return (
    <div className="flex flex-col gap-4 border-b px-4 py-6 md:px-6">
      <div className="space-y-1.5">
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-balance">
          {title}
        </h1>
        <p className="max-w-2xl text-pretty text-muted-foreground text-sm leading-6">
          {description}
        </p>
      </div>
      {children}
    </div>
  )
}
