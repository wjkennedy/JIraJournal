import Link from "next/link"

const featured = [
  {
    section: "Foundations",
    title: "The Case for Less",
    excerpt: "Complexity often starts as care and ends as friction. A reflective editorial on subtraction, restraint, and the hidden cost of over-configuration.",
    slug: "the-case-for-less",
    tag: "Thesis Piece",
    image: "/placeholder.svg?height=500&width=700",
    imageAlt: "A minimal desk surface with only what is needed",
    size: "large",
  },
  {
    section: "Rituals",
    title: "The Weekly Reset",
    excerpt: "A 20-minute housekeeping ritual for keeping Jira from becoming stale, overloaded, and emotionally expensive.",
    slug: "the-weekly-reset",
    tag: "How-to",
    image: "/placeholder.svg?height=400&width=500",
    imageAlt: "A planner open to a Monday morning page",
    size: "small",
  },
  {
    section: "Stories",
    title: "A Product Team Learns to Breathe",
    excerpt: "Twelve statuses to six. A narrative case study about reducing workflow complexity until planning and delivery feel lighter.",
    slug: "a-product-team-learns-to-breathe",
    tag: "Case Study",
    image: "/placeholder.svg?height=400&width=500",
    imageAlt: "A clean whiteboard with a simple flow diagram",
    size: "small",
  },
]

export function FeaturedArticles() {
  return (
    <section className="bg-muted/50 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex items-baseline gap-6 mb-14">
          <p className="overline-label">Editor&rsquo;s picks</p>
          <span className="h-px flex-1 max-w-24 bg-border" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Feature card — large */}
          {featured.filter((f) => f.size === "large").map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="lg:col-span-3 group flex flex-col"
            >
              <div className="overflow-hidden mb-6">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <p className="overline-label text-accent">{article.section}</p>
                <span className="h-px w-4 bg-border" />
                <p className="overline-label">{article.tag}</p>
              </div>
              <h3 className="font-serif text-3xl md:text-4xl font-medium text-foreground group-hover:text-accent transition-colors mb-4 text-balance">
                {article.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{article.excerpt}</p>
              <span className="mt-6 font-sans text-xs tracking-widest uppercase text-foreground group-hover:text-accent transition-colors flex items-center gap-2">
                Read more <span aria-hidden>&rarr;</span>
              </span>
            </Link>
          ))}

          {/* Small cards */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {featured.filter((f) => f.size === "small").map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="group flex gap-5 border-t border-border pt-8 first:pt-0 first:border-0"
              >
                <div className="overflow-hidden flex-shrink-0 w-24 h-24 md:w-32 md:h-32">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="overline-label text-accent mb-2">{article.section}</p>
                    <h3 className="font-serif text-xl font-medium text-foreground group-hover:text-accent transition-colors text-balance">
                      {article.title}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-2 line-clamp-2">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
