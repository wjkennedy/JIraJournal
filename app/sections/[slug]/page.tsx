import { notFound } from "next/navigation"
import Link from "next/link"
import { getSectionBySlug, sections } from "@/lib/sections-data"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { PullQuoteBand } from "@/components/pull-quote-band"

export async function generateStaticParams() {
  return sections.map((s) => ({ slug: s.slug }))
}

interface Props {
  params: Promise<{ slug: string }>
}

export default async function SectionPage({ params }: Props) {
  const { slug } = await params
  const section = getSectionBySlug(slug)
  if (!section) notFound()

  const sectionIndex = sections.findIndex((s) => s.slug === slug)
  const prevSection = sectionIndex > 0 ? sections[sectionIndex - 1] : null
  const nextSection = sectionIndex < sections.length - 1 ? sections[sectionIndex + 1] : null

  return (
    <main>
      <SiteNav />

      {/* Section hero */}
      <section className="relative">
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <img
            src={section.heroImage}
            alt={section.heroImageAlt}
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 to-background/90" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 -mt-32 relative pb-16">
          <p className="overline-label mb-4">{section.label}</p>
          <h1 className="font-serif text-5xl md:text-7xl font-medium text-foreground text-balance mb-6">
            {section.title}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {section.purpose}
          </p>
        </div>
      </section>

      {/* Divider rule */}
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="border-t border-border" />
      </div>

      {/* Articles list */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="divide-y divide-border">
          {section.articles.map((article, i) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 py-10 items-start hover:bg-muted/20 -mx-6 px-6 transition-colors"
            >
              {/* Index */}
              <div className="md:col-span-1">
                <span className="font-serif text-3xl text-muted-foreground/30 font-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Image */}
              <div className="md:col-span-3 overflow-hidden">
                <img
                  src={`/placeholder.svg?height=300&width=450`}
                  alt={article.title}
                  className="w-full aspect-[3/2] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="md:col-span-6 flex flex-col gap-3">
                {article.tag && (
                  <p className="overline-label text-accent">{article.tag}</p>
                )}
                <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground group-hover:text-accent transition-colors text-balance">
                  {article.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{article.excerpt}</p>
              </div>

              {/* Arrow */}
              <div className="md:col-span-2 flex md:justify-end items-center">
                <span className="font-sans text-xs tracking-widest uppercase text-muted-foreground group-hover:text-accent transition-colors flex items-center gap-2">
                  Read <span aria-hidden className="group-hover:translate-x-1 transition-transform inline-block">&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Pull quote */}
      <PullQuoteBand quote={section.pullQuote} variant="sage" />

      {/* Section navigation */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 flex flex-col sm:flex-row justify-between gap-6 border-t border-border mt-12">
        {prevSection ? (
          <Link
            href={`/sections/${prevSection.slug}`}
            className="group flex flex-col gap-1"
          >
            <span className="overline-label group-hover:text-accent transition-colors">&larr; Previous section</span>
            <span className="font-serif text-xl text-foreground group-hover:text-accent transition-colors">{prevSection.title}</span>
          </Link>
        ) : (
          <Link href="/" className="group flex flex-col gap-1">
            <span className="overline-label group-hover:text-accent transition-colors">&larr; Back to cover</span>
            <span className="font-serif text-xl text-foreground group-hover:text-accent transition-colors">Jira Journal</span>
          </Link>
        )}

        {nextSection && (
          <Link
            href={`/sections/${nextSection.slug}`}
            className="group flex flex-col gap-1 text-right"
          >
            <span className="overline-label group-hover:text-accent transition-colors">Next section &rarr;</span>
            <span className="font-serif text-xl text-foreground group-hover:text-accent transition-colors">{nextSection.title}</span>
          </Link>
        )}
      </div>

      <SiteFooter />
    </main>
  )
}
