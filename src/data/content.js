// All APP's Content
// Perfect Separation of Concerns (for the moment when something changes)
export const NAV_LINKS = ["Features", "How It Works", "Pricing"];

export const FEATURES = [
  {
    id: 1,
    icon: "⚡",
    title: "Zero-latency sync",
    description: "Changes propagate across all clients in under 50ms.",
  },
  {
    id: 2,
    icon: "🔒",
    title: "Enterprise security",
    description: "SOC2 Type II certified. Encrypted at rest and in transit.",
  },
  {
    id: 3,
    icon: "🤖",
    title: "AI-powered workflows",
    description: "AI drafts, summarizes and surfaces the right info at the right time.",
  },
  {
    id: 4,
    icon: "📊",
    title: "Actionable analytics",
    description: "Track velocity, spot bottlenecks and forecast deadlines.",
  },
  {
    id: 5,
    icon: "🔗",
    title: "100+ integrations",
    description: "Slack, GitHub, Figma - connect your entire stack.",
  },
  {
    id: 6,
    icon: "🎛️",
    title: "Granular permissions",
    description: "Role-based access, audit logs and SS0 give you full control.",
  },
];

export const STATS = [
  {
    id: 1,
    value: "20k+",
    label: "Teams worldwide",
  },
  {
    id: 2,
    value: "99.9%",
    label: "Uptime SLA",
  },
  {
    id: 3,
    value: "40%",
    label: "Faster delivery",
  },
  {
    id: 4,
    value: "4.9⭐",
    label: "Average rating",
  },
];

export const STEPS = [
  {
    id: 1,
    number: "01",
    title: "Set up your workspace",
    description: "Get started in under 2 minutes. Import existing projects or start fresh.",
  },
  {
    id: 2,
    number: "02",
    title: "Bring your team",
    description: "Invite teammates instantly. Fine-grained roles keep the right people in the loop.",
  },
  {
    id: 3,
    number: "03",
    title: "Ship with confidence",
    description: "Real-time collaboration, AI assistance and analytics - all in one place.",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    initials: "SC",
    name: "Sarah Chen",
    role: "CTO · Veritas Labs",
    quote: "Lumio cut our overhead by 40%. It's the first tool our entire eng team has agreed on - ever!",
  },
  {
    id: 2,
    initials: "MO",
    name: "Marcus Oliveira",
    role: "Product Lead · Drifted",
    quote: "The AI features alone pay for themselves. It's like having a PM who never sleeps.",
  },
  {
    id: 3,
    initials: "PN",
    name: "Priya Nair",
    role: "Founder · Stackly",
    quote: "We replaced three separate tools with Lumio. Simpler stack, happier team, lower bill.",
  },
];

export const PLANS = [
  {
    id: 1,
    name: "Starter",
    price: "0",
    description: "For individuals and small experiments.",
    features: [
      "3 projects",
      "5 members",
      "Basic analytics",
      "Community support",
    ],
    cta: "Get started free",
    highlighted: false,
  },
  {
    id: 2,
    name: "Pro",
    price: "29",
    description: "For teams that move fast.",
    features: [
      "Unlimited projects",
      "25 members",
      "Advanced analytics",
      "Priority support",
      "AI assistance",
      "Integrations",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    id: 3,
    name: "Enterprise",
    price: "99",
    description: "Full control at scale.",
    features: [
      "Everything in Pro",
      "Unlimited members",
      "SSO & SAML",
      "Dedicated CSM",
      "SLA guarantee",
      "Custom contracts",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];
