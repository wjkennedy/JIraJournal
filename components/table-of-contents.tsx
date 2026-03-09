import Link from "next/link"

const tocSections = [
  {
    id: "foundations",
    label: "I",
    title: "Foundations",
    purpose: "Establish the worldview that Jira should feel clear, intentional, and inhabitable.",
    articles: [
      { title: "Why Every Team Needs a Front Door", slug: "why-every-team-needs-a-front-door" },
      { title: "The Case for Less", slug: "the-case-for-less" },
      { title: "What Makes a Board Feel Calm", slug: "what-makes-a-board-feel-calm" },
    ],
    href: "/sections/foundations",
    image: "/placeholder.svg?height=400&width=600",
    imageAlt: "A sunlit entryway — notebook open on a clean desk",
  },
  {
    id: "rituals",
    label: "II",
    title: "Rituals",
    purpose: "Ground Jira in repeatable habits and humane operating rhythms.",
    articles: [
      { title: "The Weekly Reset", slug: "the-weekly-reset" },
      { title: "Monday Planning, Without the Panic", slug: "monday-planning-without-the-panic" },
      { title: "Friday Closeout and the Kindness of Done", slug: "friday-closeout-and-the-kindness-of-done" },
    ],
    href: "/sections/rituals",
    image: "/placeholder.svg?height=400&width=600",
    imageAlt: "A ceramic mug and an open planner on a linen surface",
  },
  {
    id: "rooms_of_the_house",
    label: "III",
    title: "Rooms of the House",
    purpose: "Translate key Jira spaces into lived environments with distinct purpose and feel.",
    articles: [
      { title: "The Team Board", slug: "the-team-board" },
      { title: "The Backlog", slug: "the-backlog" },
      { title: "The Intake Queue", slug: "the-intake-queue" },
      { title: "The Leadership View", slug: "the-leadership-view" },
    ],
    href: "/sections/rooms-of-the-house",
    image: "/placeholder.svg?height=400&width=600",
    imageAlt: "A calm room corner — a chair, a shelf, soft daylight",
  },
  {
    id: "practical_life",
    label: "IV",
    title: "Practical Life",
    purpose: "Grounded advice in a lighter, utility-oriented mode.",
    articles: [
      { title: "Five Fields Most Teams Don't Need", slug: "five-fields-most-teams-dont-need" },
      { title: "A Gentle Guide to Workflow States", slug: "a-gentle-guide-to-workflow-states" },
      { title: "Naming Things So People Can Find Them Again", slug: "naming-things-so-people-can-find-them-again" },
    ],
    href: "/sections/practical-life",
    image: "/placeholder.svg?height=400&width=600",
    imageAlt: "A hand writing notes in a small notebook next to a keyboard",
  },
  {
    id: "stories",
    label: "V",
    title: "Stories",
    purpose: "Show transformation through narrative rather than only advice.",
    articles: [
      { title: "A Product Team Learns to Breathe", slug: "a-product-team-learns-to-breathe" },
      { title: "The Service Desk That Stopped Shouting", slug: "the-service-desk-that-stopped-shouting" },
      { title: "A Portfolio View With Fewer Lies", slug: "a-portfolio-view-with-fewer-lies" },
    ],
    href: "/sections/stories",
    image: "/placeholder.svg?height=400&width=600",
    imageAlt: "A small team gathered around a clean whiteboard",
  },
  {
    id: "seasonal",
    label: "VI",
    title: "Seasonal",
    purpose: "Tie Jira stewardship to cycles of pruning, keeping, reviewing, and renewing.",
    articles: [
      { title: "Spring Cleaning for Your Jira Instance", slug: "spring-cleaning-for-your-jira-instance" },
      { title: "What to Archive, What to Keep, What to Let Go", slug: "what-to-archive-what-to-keep-what-to-let-go" },
    ],
    href: "/sections/seasonal",
    image: "/placeholder.svg?height=400&width=600",
    imageAlt: "A window with soft spring light falling on a clean surface",
  },
]

export function TableOfContents() {
  return (
    <section id="table-of-contents" className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
      {/* Header */}
      <div className="flex items-baseline gap-8 mb-16 border-b border-border pb-8">
        <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground">
          In This Issue
        </h2>
        <span className="overline-label hidden md:block">Six sections &mdash; Seventeen articles</span>
      </div>

      {/* Section list */}
      <div className="divide-y divide-border">
        {tocSections.map((section) => (
          <div key={section.id} className="py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start group">
            {/* Roman numeral */}
            <div className="md:col-span-1">
              <span className="font-serif text-4xl text-muted-foreground/40 font-light">{section.label}</span>
            </div>

            {/* Image */}
            <div className="md:col-span-3 overflow-hidden">
              <img
                src={section.image}
                alt={section.imageAlt}
                className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="md:col-span-6 flex flex-col gap-5">
              <div>
                <p className="overline-label mb-2">{section.title}</p>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{section.purpose}</p>
              </div>
              <ul className="space-y-2">
                {section.articles.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="font-serif text-lg text-foreground hover:text-accent transition-colors group/link flex items-center gap-2"
                    >
                      <span className="h-px w-4 bg-border group-hover/link:bg-accent group-hover/link:w-6 transition-all" />
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="md:col-span-2 flex md:justify-end items-start">
              <Link
                href={section.href}
                className="font-sans text-xs tracking-widest uppercase text-muted-foreground hover:text-accent transition-colors flex items-center gap-2"
              >
                Read section
                <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
