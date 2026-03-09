export function EditorLetter() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Left label */}
        <div className="md:col-span-3 flex flex-col">
          <p className="overline-label">Letter from the Editor</p>
        </div>

        {/* Letter body */}
        <div className="md:col-span-7">
          <p className="font-serif text-2xl md:text-3xl font-medium leading-relaxed text-foreground mb-8 text-balance">
            We started this journal because too many good teams were exhausted by their own tools.
          </p>
          <div className="space-y-5 text-base text-muted-foreground leading-relaxed">
            <p>
              Not by the work itself. By the accumulation. The inherited statuses. The fields nobody added intentionally but nobody removed. The board that stopped reflecting reality six sprints ago and has been quietly lying ever since.
            </p>
            <p>
              Jira is a remarkable piece of infrastructure. But infrastructure, left untended, becomes a kind of weight. A slow accumulation of every workaround, every good intention, every edge case someone once solved by adding a field.
            </p>
            <p>
              This issue is about subtraction. About the small, principled act of deciding what a system is actually for &mdash; and removing everything that contradicts that. It is about making Jira feel, for once, like a place worth inhabiting.
            </p>
          </div>
          <div className="mt-10 pt-8 border-t border-border flex items-center gap-4">
            <div>
              <p className="font-serif text-base font-medium">The Editors</p>
              <p className="overline-label mt-1">Jira Journal</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
