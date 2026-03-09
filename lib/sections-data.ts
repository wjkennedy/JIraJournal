export interface Article {
  slug: string
  title: string
  excerpt: string
  tag?: string
}

export interface Section {
  id: string
  slug: string
  label: string
  roman: string
  title: string
  purpose: string
  themeColor: "cream" | "sage" | "ink" | "slate"
  articles: Article[]
  heroImage: string
  heroImageAlt: string
  pullQuote: string
}

export const sections: Section[] = [
  {
    id: "foundations",
    slug: "foundations",
    label: "Section I",
    roman: "I",
    title: "Foundations",
    purpose: "Establish the worldview that Jira should feel clear, intentional, and inhabitable.",
    themeColor: "cream",
    heroImage: "/placeholder.svg?height=600&width=1400",
    heroImageAlt: "A sunlit desk corner — clean notebook, morning light, a sense of readiness",
    pullQuote: "Clarity is a form of care.",
    articles: [
      {
        slug: "why-every-team-needs-a-front-door",
        title: "Why Every Team Needs a Front Door",
        excerpt: "How requests enter the system shapes the quality of everything downstream. A good intake experience is welcoming, not interrogative.",
        tag: "Feature Essay",
      },
      {
        slug: "the-case-for-less",
        title: "The Case for Less",
        excerpt: "A reflective editorial on subtraction, restraint, and the hidden cost of over-configuration in Jira. Every field, status, and rule carries emotional and cognitive weight.",
        tag: "Thesis Piece",
      },
      {
        slug: "what-makes-a-board-feel-calm",
        title: "What Makes a Board Feel Calm",
        excerpt: "Why some boards feel readable and trustworthy while others radiate noise, ambiguity, and inherited compromise.",
        tag: "Field Note",
      },
    ],
  },
  {
    id: "rituals",
    slug: "rituals",
    label: "Section II",
    roman: "II",
    title: "Rituals",
    purpose: "Ground Jira in repeatable habits and humane operating rhythms instead of static configuration.",
    themeColor: "sage",
    heroImage: "/placeholder.svg?height=600&width=1400",
    heroImageAlt: "A ceramic mug and an open weekly planner — the quiet before the work begins",
    pullQuote: "The best workflows do not explain everything. They reveal what matters now.",
    articles: [
      {
        slug: "the-weekly-reset",
        title: "The Weekly Reset",
        excerpt: "A 20-minute housekeeping ritual for keeping Jira from becoming stale, overloaded, and emotionally expensive.",
        tag: "How-to",
      },
      {
        slug: "monday-planning-without-the-panic",
        title: "Monday Planning, Without the Panic",
        excerpt: "A gentle but disciplined take on weekly planning rituals that reduce meeting stress and improve clarity. Make this feel like arranging a room before guests arrive.",
        tag: "Ritual Guide",
      },
      {
        slug: "friday-closeout-and-the-kindness-of-done",
        title: "Friday Closeout and the Kindness of Done",
        excerpt: "An editorial on closure, note-taking, finishing well, and making Monday easier for future-you and the team.",
        tag: "Reflection",
      },
    ],
  },
  {
    id: "rooms-of-the-house",
    slug: "rooms-of-the-house",
    label: "Section III",
    roman: "III",
    title: "Rooms of the House",
    purpose: "Translate key Jira spaces into lived environments with distinct purpose and feel.",
    themeColor: "cream",
    heroImage: "/placeholder.svg?height=600&width=1400",
    heroImageAlt: "A calm room — a chair, an open doorway, soft afternoon light",
    pullQuote: "The board should reflect the life of the team, not the history of every compromise.",
    articles: [
      {
        slug: "the-team-board",
        title: "The Team Board",
        excerpt: "What a team board should and should not hold, and how to make it feel like a clear shared workspace.",
        tag: "Room Study",
      },
      {
        slug: "the-backlog",
        title: "The Backlog",
        excerpt: "The backlog as pantry versus attic. Not every idea deserves permanent residence. Archive generously.",
        tag: "Room Study",
      },
      {
        slug: "the-intake-queue",
        title: "The Intake Queue",
        excerpt: "The intake queue as a front door. Ask only for what matters. Design for routing and clarity.",
        tag: "Room Study",
      },
      {
        slug: "the-leadership-view",
        title: "The Leadership View",
        excerpt: "Executive dashboards and portfolio reporting that values signal, trust, and restraint over decorative complexity.",
        tag: "Room Study",
      },
    ],
  },
  {
    id: "practical-life",
    slug: "practical-life",
    label: "Section IV",
    roman: "IV",
    title: "Practical Life",
    purpose: "Deliver grounded advice in a lighter, utility-oriented mode.",
    themeColor: "slate",
    heroImage: "/placeholder.svg?height=600&width=1400",
    heroImageAlt: "A hand writing careful notes in a small notebook beside a keyboard",
    pullQuote: "Every field asks for attention. Not every field deserves it.",
    articles: [
      {
        slug: "five-fields-most-teams-dont-need",
        title: "Five Fields Most Teams Don't Need",
        excerpt: "A practical decluttering piece about low-value metadata and the burden of unnecessary fields. Each field should earn its keep.",
        tag: "Quiet Fix",
      },
      {
        slug: "a-gentle-guide-to-workflow-states",
        title: "A Gentle Guide to Workflow States",
        excerpt: "When workflow states matter and when they are just frozen exceptions. Simple workflows can still be mature.",
        tag: "Workbench",
      },
      {
        slug: "naming-things-so-people-can-find-them-again",
        title: "Naming Things So People Can Find Them Again",
        excerpt: "Naming conventions for projects, filters, dashboards, boards, and issue titles. Human readability over internal cleverness.",
        tag: "Workbench",
      },
    ],
  },
  {
    id: "stories",
    slug: "stories",
    label: "Section V",
    roman: "V",
    title: "Stories",
    purpose: "Show transformation through narrative rather than only advice.",
    themeColor: "ink",
    heroImage: "/placeholder.svg?height=600&width=1400",
    heroImageAlt: "A small team at a clean whiteboard — the moment before clarity arrives",
    pullQuote: "A living system needs editing.",
    articles: [
      {
        slug: "a-product-team-learns-to-breathe",
        title: "A Product Team Learns to Breathe",
        excerpt: "Twelve statuses to six. A narrative case study about reducing board and workflow complexity until planning and delivery feel lighter and more trustworthy.",
        tag: "Case Study",
      },
      {
        slug: "the-service-desk-that-stopped-shouting",
        title: "The Service Desk That Stopped Shouting",
        excerpt: "Using cleaner intake, triage discipline, and better request separation to make service work calmer.",
        tag: "Case Study",
      },
      {
        slug: "a-portfolio-view-with-fewer-lies",
        title: "A Portfolio View With Fewer Lies",
        excerpt: "Portfolio and leadership reporting that tells the truth more simply and avoids false precision. Signal over performance theater.",
        tag: "Case Study",
      },
    ],
  },
  {
    id: "seasonal",
    slug: "seasonal",
    label: "Section VI",
    roman: "VI",
    title: "Seasonal",
    purpose: "Tie Jira stewardship to cycles of pruning, keeping, reviewing, and renewing.",
    themeColor: "sage",
    heroImage: "/placeholder.svg?height=600&width=1400",
    heroImageAlt: "Soft spring light on an empty desk surface — a seasonal invitation to begin again",
    pullQuote: "A calm system does not hold everything. It holds what matters next.",
    articles: [
      {
        slug: "spring-cleaning-for-your-jira-instance",
        title: "Spring Cleaning for Your Jira Instance",
        excerpt: "A practical seasonal maintenance guide covering old boards, stale fields, broken filters, dormant projects, and legacy workflows.",
        tag: "Seasonal Guide",
      },
      {
        slug: "what-to-archive-what-to-keep-what-to-let-go",
        title: "What to Archive, What to Keep, What to Let Go",
        excerpt: "A reflective closer about stewardship, simplification, and letting Jira reflect current reality rather than institutional sediment.",
        tag: "Reflection",
      },
    ],
  },
]

export function getSectionBySlug(slug: string): Section | undefined {
  return sections.find((s) => s.slug === slug)
}

export function getArticleBySlug(slug: string): (Article & { section: Section }) | undefined {
  for (const section of sections) {
    const article = section.articles.find((a) => a.slug === slug)
    if (article) return { ...article, section }
  }
  return undefined
}
