"use client"

import { useState } from "react"

export function NewsletterSignup() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="bg-foreground text-primary-foreground py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-sans text-xs tracking-widest uppercase text-primary-foreground/50 mb-4">
            Stay in rhythm
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-primary-foreground leading-tight text-balance mb-6">
            The next issue is already in the works.
          </h2>
          <p className="text-sm text-primary-foreground/60 leading-relaxed max-w-sm">
            Get early access, field notes between issues, and a quiet signal when things are ready. No noise. Just the good stuff.
          </p>
        </div>

        <div>
          {submitted ? (
            <div className="border border-primary-foreground/20 p-8">
              <p className="font-serif text-xl font-medium text-primary-foreground mb-2">You&rsquo;re on the list.</p>
              <p className="text-sm text-primary-foreground/60">We&rsquo;ll be in touch when Issue No. 02 is ready. In the meantime, keep it calm.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="email" className="sr-only">Email address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-transparent border border-primary-foreground/30 px-5 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-primary-foreground/70 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full border border-primary-foreground px-6 py-3 font-sans text-xs tracking-widest uppercase text-primary-foreground hover:bg-primary-foreground hover:text-foreground transition-colors"
              >
                Subscribe
              </button>
              <p className="text-xs text-primary-foreground/30">One email per issue. Unsubscribe any time.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
