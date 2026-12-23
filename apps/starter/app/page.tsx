import { Badge } from "brados-ui/badge"
import { Button } from "brados-ui/button"
import { Input } from "brados-ui/input"
import { Label } from "brados-ui/label"
import { Switch } from "brados-ui/switch"
import { ThemeSelector } from "brados-ui/theme-selector"

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col">
      <header className="flex items-center justify-between gap-4 border-b bg-header px-4 py-3 md:px-6">
        <h1 className="font-heading text-xl font-semibold tracking-tight">
          App
        </h1>
        <ThemeSelector />
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-16">
        <div className="space-y-2 text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">
            Ready To Build
          </h2>
          <p className="text-muted-foreground text-sm">
            Tokens, components, and the Linear or GovOS palette are in place.
          </p>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border bg-card p-6">
          <div className="flex flex-wrap gap-2">
            <Button>Continue</Button>
            <Button variant="outline">Preview</Button>
            <Button variant="ghost">Skip</Button>
          </div>
          <Input aria-label="Email" placeholder="Email" />
          <div className="flex items-center justify-between gap-3">
            <Badge>New</Badge>
            <div className="flex items-center gap-2">
              <Label htmlFor="welcome-notifications">Notifications</Label>
              <Switch defaultChecked id="welcome-notifications" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
