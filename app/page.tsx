import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { CoverHero } from "@/components/cover-hero"
import { EditorLetter } from "@/components/editor-letter"
import { PullQuoteBand } from "@/components/pull-quote-band"
import { TableOfContents } from "@/components/table-of-contents"
import { FeaturedArticles } from "@/components/featured-articles"
import { DepartmentStrip } from "@/components/department-strip"
import { NewsletterSignup } from "@/components/newsletter-signup"

export default function HomePage() {
  return (
    <main>
      <SiteNav />
      <CoverHero />
      <EditorLetter />
      <PullQuoteBand
        quote="A calm system does not hold everything. It holds what matters next."
        variant="sage"
      />
      <FeaturedArticles />
      <PullQuoteBand
        quote="Done is not just a status. It is a courtesy."
        variant="ink"
      />
      <TableOfContents />
      <PullQuoteBand
        quote="The best workflows do not explain everything. They reveal what matters now."
        variant="cream"
      />
      <DepartmentStrip />
      <NewsletterSignup />
      <SiteFooter />
    </main>
  )
}
