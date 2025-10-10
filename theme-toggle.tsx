"use client"

import { useTheme } from "./theme-provider"

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme, setTheme } = useTheme()

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        className="rounded-md border border-border px-3 py-1.5 text-sm bg-background text-foreground hover:bg-muted/60 transition-colors"
      >
        {theme === "dark" ? "Light" : "Dark"}
      </button>
      <select
        aria-label="Theme mode"
        className="rounded-md border border-border bg-background text-foreground px-2 py-1 text-sm"
        value={theme}
        onChange={(e) => setTheme(e.target.value as any)}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </div>
  )
}
