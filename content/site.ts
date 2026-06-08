export const site = {
  name: "milvow",
  tagline: "The revenue recovery system built only for HVAC.",
  description:
    "Milvow catches every missed call, revives dead estimates, and renews lapsed maintenance agreements — then proves the exact dollars recovered.",

  // TODO: replace with live demo phone number
  demoNumber: "(555) 123-4567",
  demoNumberHref: "tel:+15551234567",

  // TODO: replace with calendar/booking link
  bookingUrl: "https://calendly.com/milvow/demo",

  email: "hello@milvow.com",

  // TODO: replace with final logo file
  logo: "/milvow-logo.svg",

  nav: [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Maintenance Guardian", href: "#guardian" },
    { label: "Pricing", href: "#pricing" },
    { label: "Proof", href: "#proof" },
    { label: "FAQ", href: "#faq" },
  ],

  hero: {
    headline: "Stop losing jobs you already paid for.",
    subheadline:
      "Milvow catches every missed call, revives dead estimates, and renews the maintenance agreements that quietly lapsed — then proves the exact dollars we put back in your pocket.",
    primaryCta: "Book a Demo",
    secondaryCta: "See How It Works",
    trustLine: "Month-to-month · Cancel anytime · You own everything",
  },

  problem: {
    eyebrow: "The problem",
    headline: "The leaks you already paid to create.",
    costNote: "$8,000–$98,000 a year for a typical shop.",
    cards: [
      {
        title: "Missed calls",
        description:
          "You're up on a roof. The phone rings. Nobody answers. That job goes to whoever picks up.",
      },
      {
        title: "Dead estimates",
        description:
          "Dead estimates sitting in your inbox — jobs you already paid to generate, quietly going cold.",
      },
      {
        title: "Lapsed maintenance",
        description:
          "Maintenance agreements that lapsed while you were busy running calls. Recurring revenue, gone.",
      },
    ],
  },

  revenueStory: {
    eyebrow: "The recovery story",
    headline: "Without Milvow vs. with Milvow",
    scenarios: [
      {
        id: "missed-call",
        title: "Missed call",
        without: {
          beats: [
            "Call comes in",
            "You're up on a roof",
            "Call missed",
            "Job lost",
          ],
        },
        withMilvow: {
          beats: [
            "Call comes in",
            "AI answers instantly",
            "Job booked on your behalf",
            "Job booked & recovered",
          ],
        },
      },
      {
        id: "dead-estimate",
        title: "Dead estimate",
        without: {
          beats: [
            "Estimate sent weeks ago",
            "Customer forgot",
            "No follow-up",
            "Job lost",
          ],
        },
        withMilvow: {
          beats: [
            "Estimate flagged as stale",
            "Automated revival outreach",
            "Customer books the job",
            "Estimate revived & booked",
          ],
        },
      },
      {
        id: "lapsed-maintenance",
        title: "Lapsed maintenance",
        without: {
          beats: [
            "Contract expires quietly",
            "No renewal outreach",
            "Customer drifts away",
            "Recurring revenue lost",
          ],
        },
        withMilvow: {
          beats: [
            "Guardian flags expiring agreement",
            "Proactive renewal outreach",
            "Customer re-signs",
            "Recurring revenue protected",
          ],
        },
      },
    ],
  },

  howItWorks: {
    eyebrow: "How it works",
    headline: "One system. Four jobs. All done for you.",
    modules: [
      {
        title: "Catch",
        description:
          "Instant missed-call text-back so no lead slips through while you're on a job.",
        icon: "phone-missed" as const,
      },
      {
        title: "Recover",
        description:
          "24/7 AI voice answers and books, revives dead estimates, and follows up until the job is on your calendar.",
        icon: "phone-call" as const,
      },
      {
        title: "Grow",
        description:
          "Maintenance Revenue Guardian finds lapsed agreements and brings customers back before they leave for good.",
        icon: "shield" as const,
      },
      {
        title: "Prove",
        description:
          "Alert on every booking plus a plain monthly recovered-dollar report — show me the actual dollars.",
        icon: "bar-chart-3" as const,
      },
    ],
  },

  guardian: {
    eyebrow: "Maintenance Revenue Guardian",
    headline:
      "Most competitors stop at answering the phone. Milvow protects the recurring revenue that quietly leaks out every month.",
    bullets: [
      "Finds lapsed and expiring maintenance agreements automatically",
      "Reaches out before customers drift to a competitor",
      "Turns one-time jobs into recurring annual revenue",
    ],
  },

  proof: {
    eyebrow: "Proof",
    headline: "Show me the actual dollars.",
    sampleLabel: "Sample dashboard — real numbers replace these once you're live.",
    // TODO: replace with real client numbers once live
    stats: [
      { label: "Revenue recovered", value: 47200, prefix: "$", suffix: "" },
      { label: "Calls answered", value: 318, prefix: "", suffix: "" },
      { label: "Estimates revived", value: 47, prefix: "", suffix: "" },
      { label: "Maintenance renewed", value: 23, prefix: "", suffix: "" },
    ],
    trend: [
      { month: "Jan", value: 5200 },
      { month: "Feb", value: 6100 },
      { month: "Mar", value: 7400 },
      { month: "Apr", value: 6800 },
      { month: "May", value: 8900 },
      { month: "Jun", value: 12800 },
    ],
  },

  pricing: {
    eyebrow: "Pricing",
    headline: "Simple pricing. Plain dollar proof.",
    subheadline:
      "Month-to-month, cancel anytime, no lock-in. You own everything.",
    tiers: [
      {
        name: "Catch",
        monthly: 297,
        launch: 1000,
        description: "Stop losing leads at the front door.",
        features: [
          "Missed-call text-back",
          "Basic lead & estimate follow-up",
          "Owner alerts",
          "Monthly summary",
        ],
        popular: false,
      },
      {
        name: "Recover",
        monthly: 697,
        launch: 2000,
        description: "Full revenue recovery — the plan most shops start with.",
        features: [
          "Everything in Catch",
          "24/7 AI voice (~300 min fair-use, then $0.25/min)",
          "Dead-estimate revival",
          "Review requests",
          "Full recovered-$ report",
        ],
        popular: true,
      },
      {
        name: "Grow",
        monthly: 1497,
        launch: 3500,
        description: "Recover revenue and protect recurring maintenance income.",
        features: [
          "Everything in Recover",
          "~1,000 min fair-use voice",
          "Maintenance Revenue Guardian",
          "Multi-location support",
          "Priority management",
        ],
        popular: false,
      },
    ],
    foundingOffer:
      "First 3 Phoenix shops: Recover for $750 launch + $500/mo for 3 months — in exchange for a filmed testimonial + before/after numbers.",
  },

  guarantee: {
    headline:
      "If we don't recover at least $2,000 in jobs or maintenance revenue in your first 30 days, you don't pay the next month.",
    chips: [
      "Month-to-month",
      "Cancel anytime",
      "You own everything",
      "No lock-in",
    ],
  },

  bookCta: {
    headline: "See it work on your shop.",
    subheadline:
      "Call the live demo line or book a walkthrough — we'll show you exactly where your money is leaking.",
    formFields: [
      { name: "name", label: "Your name", type: "text" as const },
      { name: "shop", label: "Shop name", type: "text" as const },
      { name: "phone", label: "Phone", type: "tel" as const },
      { name: "email", label: "Email", type: "email" as const },
      {
        name: "callVolume",
        label: "Weekly call volume",
        type: "select" as const,
        options: ["Under 50", "50–100", "100–200", "200+"],
      },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    headline: "Common questions",
    items: [
      {
        question: "What is Milvow?",
        answer:
          "Milvow is a done-for-you revenue recovery system built only for US residential HVAC contractors. We catch missed calls, revive dead estimates, renew lapsed maintenance agreements, and prove the dollars recovered every month.",
      },
      {
        question: "Do I need new software or to change how I work?",
        answer:
          "No. Milvow works alongside what you already use — Housecall Pro, Jobber, even a spreadsheet. We handle the recovery work; you keep running your shop the same way.",
      },
      {
        question: "How fast can it go live?",
        answer:
          "Most shops are live within days, not weeks. We handle setup and onboarding so you're not adding another project to your plate.",
      },
      {
        question: "Will the AI sound robotic?",
        answer:
          "No. Milvow's voice is trained for HVAC — it answers naturally, books real appointments, and hands off to your team when needed. We'll let you hear it on the demo call.",
      },
      {
        question: "What if it recovers nothing?",
        answer:
          "If we don't recover at least $2,000 in jobs or maintenance revenue in your first 30 days, you don't pay the next month. Month-to-month, cancel anytime.",
      },
      {
        question: "Do I own everything?",
        answer:
          "Yes. You own your data, your customer relationships, and your process. Milvow is a service layer — not a platform that holds your business hostage.",
      },
      {
        question: "Who is it for?",
        answer:
          "US residential HVAC owner-operators doing $300k–$2M in revenue with 1–8 people on the team. If you're losing jobs while you're on a roof, Milvow is built for you.",
      },
    ],
  },

  footer: {
    disclaimer: "A done-for-you service — not a marketing agency",
    columns: [
      {
        title: "Product",
        links: [
          { label: "How It Works", href: "#how-it-works" },
          { label: "Maintenance Guardian", href: "#guardian" },
          { label: "Pricing", href: "#pricing" },
          { label: "Proof", href: "#proof" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Book a Demo", href: "/book" },
          { label: "FAQ", href: "#faq" },
        ],
      },
    ],
  },

  // TODO: replace with real client testimonials once available
  testimonials: [
    {
      quote:
        "We recovered $14,200 in the first month — mostly from estimates we forgot about.",
      author: "Sample Owner",
      shop: "Sample HVAC Co., Phoenix AZ",
      sample: true,
    },
  ],

  // TODO: wire submit to the founder's lead webhook
  formSubmitEndpoint: "",
} as const;

export type SiteContent = typeof site;
