interface PullQuoteBandProps {
  quote: string
  variant?: "cream" | "sage" | "ink"
}

export function PullQuoteBand({ quote, variant = "cream" }: PullQuoteBandProps) {
  const variantClasses = {
    cream: "bg-background border-y border-border",
    sage: "bg-sage-surface",
    ink: "bg-foreground",
  }
  const textClasses = {
    cream: "text-foreground/80",
    sage: "text-sage-foreground",
    ink: "text-primary-foreground",
  }

  return (
    <div className={`${variantClasses[variant]} py-16 md:py-20`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <blockquote className={`font-serif text-2xl md:text-4xl font-medium leading-relaxed italic text-balance max-w-4xl mx-auto text-center ${textClasses[variant]}`}>
          &ldquo;{quote}&rdquo;
        </blockquote>
      </div>
    </div>
  )
}
