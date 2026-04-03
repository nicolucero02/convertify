import type { LandingAnalysis } from "@/types/analysis";

export const mockAnalyses: LandingAnalysis[] = [
  {
    id: "saas-analytics",
    first_impression:
      "The offer feels credible and high-ticket, but the message takes too long to reveal who it is for and why switching now matters.",
    ux_issues: [
      "Headline hints at value, but the target audience is implied rather than explicit.",
      "The page likely asks users to read before showing proof or outcomes, which slows scanning.",
      "If the hero is dense, users on mobile will miss the primary action before the fold."
    ],
    conversion_issues: [
      "Urgency is weak because the cost of waiting is not framed.",
      "The CTA is probably generic and does not promise a tangible next step.",
      "Without a proof block near the hero, skeptical buyers will defer rather than commit."
    ],
    design_feedback: [
      "A premium tone works here, but it needs stronger hierarchy between headline, support copy, and CTA.",
      "Visual polish should support trust, not distract from the promise.",
      "Contrast and spacing need to make the path through the page feel obvious in under five seconds."
    ],
    improvement_suggestions: [
      "Rewrite the hero to state audience, outcome, and timeline in one line.",
      "Add a proof strip directly below the hero with logos, metrics, or concise testimonials.",
      "Make the primary CTA action-specific, such as 'See a teardown' or 'Book a review'."
    ]
  },
  {
    id: "consumer-app",
    first_impression:
      "The concept sounds useful, but the landing page likely explains features before it makes the emotional payoff feel immediate.",
    ux_issues: [
      "Visitors may struggle to understand the core job-to-be-done at a glance.",
      "The page probably lacks a clear visual demo that anchors the product in reality.",
      "If multiple CTAs compete, attention gets split early."
    ],
    conversion_issues: [
      "Trust is fragile without social proof, especially for a new consumer product.",
      "The offer may not reduce risk with a free trial, guarantee, or low-friction first step.",
      "Messaging may focus on the product instead of the user's before-and-after."
    ],
    design_feedback: [
      "The design should feel sharper and more intentional than most indie app launches.",
      "Use fewer competing colors and let one accent signal the path forward.",
      "Animations should support comprehension, not become a layer of decoration."
    ],
    improvement_suggestions: [
      "Lead with the transformation, then back it up with a short product walkthrough.",
      "Introduce one dominant CTA and demote everything else.",
      "Add a low-friction trust mechanism like 'No card required' or a public preview."
    ]
  },
  {
    id: "agency-service",
    first_impression:
      "The service positioning feels premium, but the page probably sounds like many agencies unless the niche and outcome are made painfully specific.",
    ux_issues: [
      "Agency sites often overuse abstract language instead of concrete deliverables.",
      "Case studies may be too deep in the page to influence first-pass evaluation.",
      "Navigation can create too many escape routes before the visitor sees the hook."
    ],
    conversion_issues: [
      "The page may ask for a call before earning enough trust.",
      "If there is no diagnostic or audit offer, the next step feels high commitment.",
      "Weak differentiation makes price the default comparison point."
    ],
    design_feedback: [
      "A restrained dark interface can work well, but it needs strong content contrast to avoid feeling vague.",
      "Use oversized, confident typography to signal expertise.",
      "Cards and sections should feel dense with signal, not ornamental."
    ],
    improvement_suggestions: [
      "Package the offer around a narrow problem with a named framework or outcome.",
      "Show one strong case study above the fold instead of waiting for deeper scrolling.",
      "Offer a teardown or audit CTA before the sales call CTA."
    ]
  }
];
