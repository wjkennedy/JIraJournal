export interface ArticleBlock {
  type: "paragraph" | "pullquote" | "heading" | "checklist" | "sidebar" | "divider"
  content?: string
  items?: string[]
  label?: string
}

export interface ArticleFull {
  slug: string
  body: ArticleBlock[]
}

// We provide full editorial content for three articles; others fall back gracefully.
export const articlesContent: ArticleFull[] = [
  {
    slug: "the-case-for-less",
    body: [
      {
        type: "paragraph",
        content:
          "There is a specific kind of exhaustion that accumulates in a Jira instance over time. It is not the exhaustion of doing too much work. It is the exhaustion of being surrounded by the evidence of every decision that was ever made, every process that was ever started, every good intention that was never finished.",
      },
      {
        type: "paragraph",
        content:
          "Complexity almost never arrives all at once. It accretes. A new status is added to handle an exception. A field is created to capture a reporting need that turns out to be temporary. A workflow is extended because someone on a different team needed a different path. None of these decisions were wrong, exactly. They were all acts of care.",
      },
      {
        type: "pullquote",
        content: "Complexity often starts as care and ends as friction.",
      },
      {
        type: "heading",
        content: "The cost of accumulation",
      },
      {
        type: "paragraph",
        content:
          "Every field in Jira asks for attention. When someone creates an issue, they scan the form and decide what to fill in, what to skip, and what to guess. A form with twelve fields trains people to skim. A form with four fields trains people to think. The difference in downstream quality is not small.",
      },
      {
        type: "paragraph",
        content:
          "Every status in a workflow represents a question: what does it mean for work to be in this state, and who is responsible for it? When a workflow has fifteen statuses, most of those questions are either unclear or unanswered. The board becomes a map of intentions, not reality.",
      },
      {
        type: "sidebar",
        label: "Quiet Fix",
        content:
          "Before your next sprint planning, count the number of statuses in your current workflow. If there are more than seven, identify which ones represent genuine decision points and which are historical accidents. Archive the accidents.",
      },
      {
        type: "heading",
        content: "Subtraction as maturity",
      },
      {
        type: "paragraph",
        content:
          "There is a temptation to read a simplified system as a less capable one. This is wrong. The teams with the cleanest Jira instances are not the teams that have done the least. They are the teams that have made the most deliberate decisions about what belongs in their system and what does not.",
      },
      {
        type: "paragraph",
        content:
          "Restraint requires confidence. It requires knowing what your system is actually for — not what it could theoretically accommodate, but what it needs to do every day, reliably, for the people who depend on it.",
      },
      {
        type: "pullquote",
        content: "Less can be more mature, not less capable.",
      },
      {
        type: "heading",
        content: "Where to begin",
      },
      {
        type: "paragraph",
        content:
          "The most practical starting point is not a grand audit. It is a single project, a single board, a single workflow. Look at it with fresh eyes. Ask what every element is doing there. Give each field, each status, each rule the chance to explain itself.",
      },
      {
        type: "checklist",
        label: "Questions to ask before keeping anything",
        items: [
          "Does this field support a routing, reporting, or automation decision?",
          "Is this status a meaningful change in who is responsible for the work?",
          "Would removing this make the system harder to use, or just smaller?",
          "Who added this, and do they still need it?",
          "If we archived this today, would anyone notice in a month?",
        ],
      },
      {
        type: "paragraph",
        content:
          "You will not get it perfect on the first pass. A simplified system is not an endpoint — it is a practice. The goal is not to build something permanent, but to build something that you are willing to maintain, which means something honest enough to keep current.",
      },
      {
        type: "divider",
      },
      {
        type: "paragraph",
        content:
          "This is the thesis of this issue, and it is a quiet one: Jira does not need to be loud or comprehensive to be good. It needs to be honest about what it holds, gentle on the people who use it, and clear enough that no one has to guess what anything means. That is not a low standard. It is a high one.",
      },
    ],
  },
  {
    slug: "the-weekly-reset",
    body: [
      {
        type: "paragraph",
        content:
          "Every team accumulates work debt. Not the technical kind — the administrative kind. Tickets that were marked Done but were never quite finished. Issues that were opened in a moment of urgency and then quietly forgotten. Subtasks that drifted loose from their parents. Priorities that made sense three weeks ago and no longer do.",
      },
      {
        type: "paragraph",
        content:
          "The weekly reset is a ritual for clearing that debt. It takes about twenty minutes. It is not a planning meeting. It is not a standup. It is a quiet act of stewardship, done by whoever owns the health of the system — usually the team lead or Jira administrator — before the rest of the team arrives.",
      },
      {
        type: "pullquote",
        content: "A living system needs editing.",
      },
      {
        type: "heading",
        content: "The reset sequence",
      },
      {
        type: "checklist",
        label: "Weekly reset checklist — 20 minutes",
        items: [
          "Close anything marked Done more than two weeks ago that has unresolved subtasks.",
          "Move anything In Progress that has not been touched in five days to a review status.",
          "Re-read every issue in the current sprint. If the title is unclear, rewrite it now.",
          "Archive any issues that are no longer relevant. Not cancel — archive.",
          "Check the backlog top-20. Remove anything that no longer belongs near the top.",
          "Update any due dates that are now in the past but the work is still live.",
          "Confirm every In Progress issue has a clear assignee.",
        ],
      },
      {
        type: "sidebar",
        label: "Field Note",
        content:
          "Teams that do a weekly reset report that their sprint reviews feel shorter and less stressful. When the system reflects current reality going into the review, there are fewer surprises to manage.",
      },
      {
        type: "heading",
        content: "What this is not",
      },
      {
        type: "paragraph",
        content:
          "The reset is not a performance. It is not an audit. It is not a meeting that requires attendance. It is a quiet act of maintenance, like putting dishes away before cooking — not because the dishes are the point, but because the space works better when they are not in the way.",
      },
      {
        type: "paragraph",
        content:
          "The goal is not perfection. A board that is eighty percent current is dramatically more useful than one that is accurate in its first four columns and silent chaos in everything else.",
      },
    ],
  },
  {
    slug: "what-makes-a-board-feel-calm",
    body: [
      {
        type: "paragraph",
        content:
          "You know it when you see it. A board where the columns are clear, the work is honest, and you can understand the state of the sprint in about thirty seconds. These boards exist. They are not accidents.",
      },
      {
        type: "paragraph",
        content:
          "They are built by teams that made deliberate decisions about what their board is for. Not what it could theoretically show, but what it actually needs to communicate, every day, to the people who stand in front of it.",
      },
      {
        type: "pullquote",
        content: "The board should reflect the life of the team, not the history of every compromise.",
      },
      {
        type: "heading",
        content: "The anatomy of a calm board",
      },
      {
        type: "checklist",
        label: "Signs your board is working",
        items: [
          "You can read the column names and know immediately what each one means.",
          "Every card in In Progress belongs to exactly one person right now.",
          "The Done column is emptied at the end of each sprint.",
          "Swimlanes, if you have them, are genuinely useful — not historical.",
          "The board fits on one screen without horizontal scrolling.",
          "A new team member could understand the sprint status without a tour.",
        ],
      },
      {
        type: "heading",
        content: "The noise problem",
      },
      {
        type: "paragraph",
        content:
          "Most noisy boards did not become noisy all at once. They became noisy through the accumulation of well-intentioned decisions. A swimlane added for a specific team member. A status added to handle a process exception. A card type that carries different fields than the others.",
      },
      {
        type: "paragraph",
        content:
          "Each of these was probably a reasonable response to a real need. But boards, like rooms, can only hold so much before they stop being useful. When you can no longer read the state of the team from the board at a glance, the board has stopped doing its main job.",
      },
      {
        type: "sidebar",
        label: "The Edit",
        content:
          "Identify one thing on your board that has been there since before the last quarter and is no longer actively useful. Remove it. Note what changes.",
      },
    ],
  },
]

export function getArticleContent(slug: string): ArticleFull | undefined {
  return articlesContent.find((a) => a.slug === slug)
}
