"use client"

import { useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const sections = [
  { label: "Foundations", href: "/sections/foundations" },
  { label: "Rituals", href: "/sections/rituals" },
  { label: "Rooms", href: "/sections/rooms-of-the-house" },
  { label: "Practical Life", href: "/sections/practical-life" },
  { label: "Stories", href: "/sections/stories" },
  { label: "Seasonal", href: "/sections/seasonal" },
]

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-14">
          {/* Left — issue label */}
          <span className="overline-label hidden md:block">Issue No. 01</span>

          {/* Centre — wordmark */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 font-serif text-xl font-semibold tracking-tight text-foreground hover:text-accent transition-colors">
            Jira Journal
          </Link>

          {/* Right — menu toggle */}
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="ml-auto flex flex-col gap-1.5 group"
          >
            <span className={cn("block h-px w-6 bg-foreground transition-all origin-center", menuOpen && "rotate-45 translate-y-[5px]")} />
            <span className={cn("block h-px w-6 bg-foreground transition-all", menuOpen && "opacity-0")} />
            <span className={cn("block h-px w-6 bg-foreground transition-all origin-center", menuOpen && "-rotate-45 -translate-y-[5px]")} />
          </button>
        </div>
      </header>

      {/* Full-screen overlay nav */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background flex flex-col transition-all duration-500",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {/* Spacer for header height */}
        <div className="h-14" />
        <nav className="flex-1 flex flex-col justify-center px-10 md:px-20 gap-2">
          <p className="overline-label mb-8">Navigate</p>
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="font-serif text-4xl md:text-6xl font-medium text-foreground hover:text-accent transition-colors py-2 border-b border-border"
          >
            Cover
          </Link>
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              onClick={() => setMenuOpen(false)}
              className="font-serif text-4xl md:text-6xl font-medium text-foreground hover:text-accent transition-colors py-2 border-b border-border"
            >
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="px-10 md:px-20 pb-12">
          <p className="overline-label text-muted-foreground">
            The Calm Work Issue &mdash; A journal for teams who inhabit Jira
          </p>
        </div>
      </div>
    </>
  )
}
