import type { ArticleBlock } from "@/lib/articles-content"

interface ArticleBodyProps {
  blocks: ArticleBlock[]
}

export function ArticleBody({ blocks }: ArticleBodyProps) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={i} className="font-sans text-base md:text-[17px] text-foreground leading-[1.8]">
                {block.content}
              </p>
            )

          case "heading":
            return (
              <h2 key={i} className="font-serif text-2xl md:text-3xl font-medium text-foreground mt-8 mb-2 text-balance">
                {block.content}
              </h2>
            )

          case "pullquote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-accent pl-6 md:pl-8 py-2 my-4 font-serif text-xl md:text-2xl italic text-foreground/75 leading-relaxed text-balance"
              >
                &ldquo;{block.content}&rdquo;
              </blockquote>
            )

          case "checklist":
            return (
              <div key={i} className="bg-muted/60 border border-border p-6 md:p-8 my-4 flex flex-col gap-4">
                {block.label && (
                  <p className="overline-label text-accent">{block.label}</p>
                )}
                <ul className="space-y-3">
                  {block.items?.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-foreground leading-relaxed">
                      <span className="mt-0.5 h-4 w-4 flex-shrink-0 border border-foreground/30 rounded-none" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )

          case "sidebar":
            return (
              <aside
                key={i}
                className="bg-sage-surface border-l-4 border-accent p-6 md:p-8 my-4"
              >
                {block.label && (
                  <p className="overline-label text-sage-foreground mb-3">{block.label}</p>
                )}
                <p className="font-sans text-sm text-sage-foreground leading-relaxed">{block.content}</p>
              </aside>
            )

          case "divider":
            return (
              <div key={i} className="flex items-center gap-4 my-6">
                <span className="h-px flex-1 bg-border" />
                <span className="font-serif text-lg text-muted-foreground/40">&#8258;</span>
                <span className="h-px flex-1 bg-border" />
              </div>
            )

          default:
            return null
        }
      })}
    </div>
  )
}
