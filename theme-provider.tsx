"use client"

import type React from "react"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"

type Theme = "light" | "dark" | "system"
type ThemeContextValue = {
  theme: Theme
  setTheme: (t: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system")

  // Apply theme to <html> element
  const applyTheme = useCallback((next: Theme) => {
    const root = document.documentElement
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    const shouldDark = next === "dark" || (next === "system" && prefersDark)
    root.classList.toggle("dark", shouldDark)
  }, [])

  const setTheme = useCallback(
    (next: Theme) => {
      setThemeState(next)
      try {
        localStorage.setItem("resumer-theme", next)
      } catch {}
      applyTheme(next)
    },
    [applyTheme],
  )

  // Compute next theme from current state and pass a string instead.
  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
  }, [theme, setTheme])

  // Initialize from storage or system
  useEffect(() => {
    try {
      const saved = localStorage.getItem("resumer-theme") as Theme | null
      if (saved) {
        setThemeState(saved)
        applyTheme(saved)
        return
      }
    } catch {}
    // default system
    setThemeState("system")
    applyTheme("system")
  }, [applyTheme])

  // React to system changes when in system mode
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const handler = () => {
      try {
        const saved = localStorage.getItem("resumer-theme") as Theme | null
        if (saved === "system" || !saved) applyTheme("system")
      } catch {}
    }
    mq.addEventListener?.("change", handler)
    return () => mq.removeEventListener?.("change", handler)
  }, [applyTheme])

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}
