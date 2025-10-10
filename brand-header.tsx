"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import ThemeToggle from "@/components/theme-toggle"

export function BrandHeader() {
  const headerRef = useRef<HTMLElement | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setScrolled(y > 4)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      ref={headerRef}
      data-scrolled={scrolled ? "true" : "false"}
      className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur transition-shadow data-[scrolled=true]:shadow-sm"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="group flex items-center gap-2">
          <img
            src="/logo/resume.png"
            alt="RESUMER logo"
            className="h-8 w-8 rounded-md ring-1 ring-border transition-transform group-hover:scale-105"
          />
          <span className="text-sm font-semibold tracking-wide">RESUMER</span>
        </Link>
        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/builder"
            className="rounded-md px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            Builder
          </Link>
          <Link
            href="/login"
            className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Login
          </Link>
          <ThemeToggle className="ml-1 hidden sm:inline-flex" />
        </nav>
      </div>
    </header>
  )
}
