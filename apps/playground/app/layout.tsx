import "./globals.css"
import type { Metadata } from "next"
import { ThemeProvider } from "brados-ui/theme-provider"
import { RouteFocus } from "@/components/route-focus"
import { SkipLink } from "@/components/skip-link"
import { UiPresetProvider } from "@/components/ui-preset-provider"
import { AnchoredToastProvider, ToastProvider } from "brados-ui/toast"
import {
  calSans,
  firaCode,
  paperMono,
  sourceSans,
  sourceSerif,
} from "@/app/fonts"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: {
    default: "brados-ui",
    template: "%s · brados-ui",
  },
  description: "Design system for tokens, foundations, and components.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "font-sans",
        sourceSans.variable,
        sourceSerif.variable,
        firaCode.variable,
        calSans.variable,
        paperMono.variable,
      )}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=localStorage.getItem("coss-ui-preset");if(p==="coss-default"){document.documentElement.dataset.uiPreset="coss-default"}var c=localStorage.getItem("colors-palette-source");if(c==="govos"||c==="gds"){document.documentElement.dataset.palette="govos"}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <UiPresetProvider>
            <ToastProvider>
              <AnchoredToastProvider>
                <SkipLink />
                <RouteFocus />
                {children}
              </AnchoredToastProvider>
            </ToastProvider>
          </UiPresetProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
