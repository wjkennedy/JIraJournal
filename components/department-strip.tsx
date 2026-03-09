const departments = [
  {
    name: "The Workbench",
    tagline: "Practical setup guidance framed with taste and restraint.",
    icon: "&#9744;",
  },
  {
    name: "The Reset",
    tagline: "Cleanup, simplification, decluttering, and re-grounding.",
    icon: "&#8635;",
  },
  {
    name: "Field Notes",
    tagline: "Short observations from real team behavior and system habits.",
    icon: "&#9999;",
  },
  {
    name: "Patterns That Hold",
    tagline: "Durable structures and habits that work across teams.",
    icon: "&#9632;",
  },
  {
    name: "Quiet Fixes",
    tagline: "Small changes that improve feel and function.",
    icon: "&#9670;",
  },
  {
    name: "The Edit",
    tagline: "What to remove, merge, archive, or stop doing.",
    icon: "&#8941;",
  },
]

export function DepartmentStrip() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
      <div className="flex items-baseline gap-6 mb-14">
        <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground">Departments</h2>
        <span className="h-px flex-1 max-w-24 bg-border" />
        <p className="overline-label hidden md:block">Recurring features in every issue</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-border">
        {departments.map((dept) => (
          <div
            key={dept.name}
            className="border-b border-r border-border p-8 flex flex-col gap-3 hover:bg-muted/40 transition-colors"
          >
            <p className="font-serif text-xl font-medium text-foreground">{dept.name}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{dept.tagline}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
