import "./globals.css"
import type { Metadata } from "next"
import { ThemeProvider } from "brados-ui/theme-provider"
import { AnchoredToastProvider, ToastProvider } from "brados-ui/toast"
import { firaCode, sourceSans, sourceSerif } from "@/app/fonts"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "App",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "font-sans",
        sourceSans.variable,
        sourceSerif.variable,
        firaCode.variable,
      )}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var c=localStorage.getItem("colors-palette-source");if(c==="govos"||c==="gds"){document.documentElement.dataset.palette="govos"}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <ToastProvider>
            <AnchoredToastProvider>{children}</AnchoredToastProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
