import { notFound } from "next/navigation"
import Link from "next/link"
import { getArticleBySlug, sections } from "@/lib/sections-data"
import { getArticleContent } from "@/lib/articles-content"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { ArticleBody } from "@/components/article-body"

export async function generateStaticParams() {
  const slugs: { slug: string }[] = []
  for (const section of sections) {
    for (const article of section.articles) {
      slugs.push({ slug: article.slug })
    }
  }
  return slugs
}

interface Props {
  params: Promise<{ slug: string }>
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const content = getArticleContent(slug)
  const section = article.section

  // Find neighbouring articles within the section
  const articleIndex = section.articles.findIndex((a) => a.slug === slug)
  const prevArticle = articleIndex > 0 ? section.articles[articleIndex - 1] : null
  const nextArticle = articleIndex < section.articles.length - 1 ? section.articles[articleIndex + 1] : null

  return (
    <main>
      <SiteNav />

      {/* Article hero */}
      <article>
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <span>/</span>
            <Link href={`/sections/${section.slug}`} className="hover:text-accent transition-colors">{section.title}</Link>
            <span>/</span>
            <span className="text-foreground">{article.title}</span>
          </nav>
        </div>

        {/* Hero image */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-12">
          <div className="overflow-hidden">
            <img
              src={`/placeholder.svg?height=500&width=1200`}
              alt={article.title}
              className="w-full aspect-[16/7] object-cover"
            />
          </div>
        </div>

        {/* Article header */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="overline-label text-accent mb-2">{section.title}</p>
              {article.tag && <p className="overline-label">{article.tag}</p>}
            </div>
            <div className="md:col-span-8">
              <h1 className="font-serif text-4xl md:text-6xl font-medium text-foreground leading-tight text-balance">
                {article.title}
              </h1>
              <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {article.excerpt}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-12">
          <div className="border-t border-border" />
        </div>

        {/* Article body — two-column editorial layout */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {/* Left margin — quiet annotations */}
            <aside className="hidden md:flex md:col-span-3 flex-col gap-6 pt-1">
              <div className="sticky top-24">
                <p className="overline-label mb-6">Issue No. 01</p>
                <p className="font-serif text-sm italic text-muted-foreground leading-relaxed mb-6">
                  The Calm Work Issue
                </p>
                <div className="border-t border-border pt-6">
                  <p className="overline-label mb-3">Also in {section.title}</p>
                  <div className="flex flex-col gap-3">
                    {section.articles
                      .filter((a) => a.slug !== slug)
                      .slice(0, 2)
                      .map((a) => (
                        <Link
                          key={a.slug}
                          href={`/articles/${a.slug}`}
                          className="font-serif text-sm text-foreground/70 hover:text-accent transition-colors leading-snug"
                        >
                          {a.title}
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main body */}
            <div className="md:col-span-7">
              {content ? (
                <ArticleBody blocks={content.body} />
              ) : (
                <div className="flex flex-col gap-6">
                  <p className="font-sans text-base md:text-[17px] text-foreground leading-[1.8]">
                    {article.excerpt}
                  </p>
                  <div className="bg-muted/60 border border-border p-8 flex flex-col gap-3">
                    <p className="overline-label text-accent">Coming in the full issue</p>
                    <p className="font-serif text-xl italic text-foreground/75">
                      This article will appear in the complete edition of Jira Journal Issue No. 01.
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Subscribe below to be notified when the full issue is available.
                    </p>
                  </div>
                  <blockquote className="border-l-2 border-accent pl-6 font-serif text-xl italic text-foreground/75 leading-relaxed">
                    &ldquo;{section.pullQuote}&rdquo;
                  </blockquote>
                </div>
              )}
            </div>

            {/* Right margin — pull metadata */}
            <aside className="hidden md:flex md:col-span-2 flex-col gap-6 pt-1">
              <div className="sticky top-24 flex flex-col gap-6">
                <div className="bg-muted/60 border border-border p-4">
                  <p className="overline-label mb-2">Department</p>
                  <p className="font-serif text-sm text-foreground">{article.tag ?? "Feature"}</p>
                </div>
                <div className="border-t border-border pt-6">
                  <Link
                    href={`/sections/${section.slug}`}
                    className="font-sans text-xs tracking-widest uppercase text-muted-foreground hover:text-accent transition-colors flex items-center gap-2"
                  >
                    All {section.title} &rarr;
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Article navigation */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 border-t border-border pt-12 pb-16">
        <div className="flex flex-col sm:flex-row justify-between gap-8">
          {prevArticle ? (
            <Link href={`/articles/${prevArticle.slug}`} className="group flex flex-col gap-1 max-w-xs">
              <span className="overline-label group-hover:text-accent transition-colors">&larr; Previous article</span>
              <span className="font-serif text-lg text-foreground group-hover:text-accent transition-colors text-balance">{prevArticle.title}</span>
            </Link>
          ) : (
            <Link href={`/sections/${section.slug}`} className="group flex flex-col gap-1">
              <span className="overline-label group-hover:text-accent transition-colors">&larr; Back to {section.title}</span>
            </Link>
          )}
          {nextArticle && (
            <Link href={`/articles/${nextArticle.slug}`} className="group flex flex-col gap-1 text-right max-w-xs ml-auto">
              <span className="overline-label group-hover:text-accent transition-colors">Next article &rarr;</span>
              <span className="font-serif text-lg text-foreground group-hover:text-accent transition-colors text-balance">{nextArticle.title}</span>
            </Link>
          )}
        </div>
      </div>

      <SiteFooter />
    </main>
  )
}
