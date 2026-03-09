import Link from "next/link"

export function CoverHero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col bg-background overflow-hidden">
      {/* Large background image — sunlit desk scene */}
      <div className="absolute inset-0">
        <img
          src="/placeholder.svg?height=1080&width=1920"
          alt="A sunlit desk with a notebook, coffee cup, and an elegant planning board — evoking calm, order, and quiet competence"
          className="w-full h-full object-cover opacity-20"
        />
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/80" />
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col max-w-7xl mx-auto w-full px-6 md:px-10 py-16 md:py-24">
        {/* Issue badge */}
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span className="overline-label">Issue No. 01</span>
          <span className="h-px flex-1 max-w-16 bg-border" />
          <span className="overline-label text-accent">Spring 2026</span>
        </div>

        {/* Cover stack — magazine-style headline */}
        <div className="flex-1 flex flex-col justify-end">
          <div className="max-w-4xl">
            <p className="overline-label mb-6 text-accent">The Calm Work Issue</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-none text-balance text-foreground mb-8">
              A Home for Your Team&rsquo;s Work
            </h1>
            <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mb-10">
              Jira does not need to be loud, overbuilt, or emotionally expensive. This issue explores how to make it feel calm, readable, and aligned to the lived rhythm of a team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#table-of-contents"
                className="inline-flex items-center gap-3 font-sans text-sm tracking-widest uppercase border border-foreground px-6 py-3 hover:bg-foreground hover:text-primary-foreground transition-colors"
              >
                Read this issue
                <span aria-hidden>&#8594;</span>
              </Link>
              <Link
                href="/sections/foundations"
                className="inline-flex items-center gap-3 font-sans text-sm tracking-widest uppercase border border-border px-6 py-3 text-muted-foreground hover:border-accent hover:text-accent transition-colors"
              >
                Start with Foundations
              </Link>
            </div>
          </div>
        </div>

        {/* Cover headlines ticker — right side */}
        <div className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-5 text-right max-w-xs">
          {[
            "The art of a simpler backlog",
            "Small rituals that make Jira feel human",
            "Before you add a field, ask this",
            "The weekly reset",
            "What healthy process really looks like",
          ].map((headline) => (
            <p key={headline} className="font-serif text-sm italic text-foreground/50 leading-snug">
              {headline}
            </p>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative max-w-7xl mx-auto w-full px-6 md:px-10 pb-8 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="overline-label">Scroll to explore</span>
      </div>
    </section>
  )
}
