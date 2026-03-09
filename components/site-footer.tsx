import Link from "next/link"

const departments = [
  "The Workbench",
  "The Reset",
  "Field Notes",
  "Patterns That Hold",
  "Quiet Fixes",
  "The Edit",
]

const sections = [
  { label: "Foundations", href: "/sections/foundations" },
  { label: "Rituals", href: "/sections/rituals" },
  { label: "Rooms of the House", href: "/sections/rooms-of-the-house" },
  { label: "Practical Life", href: "/sections/practical-life" },
  { label: "Stories", href: "/sections/stories" },
  { label: "Seasonal", href: "/sections/seasonal" },
]

export function SiteFooter() {
  return (
    <footer className="bg-muted border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Wordmark + tagline */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="font-serif text-2xl font-semibold text-foreground">
            Jira Journal
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            A calm, reflective, practical magazine for Atlassian teams who want their tools to feel more human.
          </p>
          <p className="overline-label mt-2">Issue No. 01 &mdash; The Calm Work Issue</p>
        </div>

        {/* Sections */}
        <div className="flex flex-col gap-3">
          <p className="overline-label mb-1">In This Issue</p>
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="text-sm text-foreground/70 hover:text-accent transition-colors"
            >
              {s.label}
            </Link>
          ))}
        </div>

        {/* Departments */}
        <div className="flex flex-col gap-3">
          <p className="overline-label mb-1">Departments</p>
          {departments.map((d) => (
            <span key={d} className="text-sm text-foreground/70">
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Jira Journal. An independent editorial publication. Not affiliated with Atlassian.
          </p>
          <p className="text-xs text-muted-foreground italic">
            &ldquo;Clarity is a form of care.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  )
}
