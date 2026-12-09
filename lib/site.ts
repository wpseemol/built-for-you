export const site = {
  name: "Built For You",
  shortName: "bfy",
  tagline: "Strategy, design, and technology shaped around your growth.",
  email: "hello@builtforyou.agency",
  phone: "+1 (415) 555-0142",
  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Insights", href: "#insights" },
  ],
  clients: [
    "Northline",
    "Cascade Labs",
    "Vellum",
    "Harbor Bank",
    "Kinetic",
    "Field & Co",
    "Aperture",
    "Meridian",
  ],
  services: [
    {
      title: "Web Development",
      description:
        "Product sites and platforms engineered for speed, clarity, and conversion — from marketing systems to custom apps.",
      points: ["Next.js & React", "Headless CMS", "Performance"],
    },
    {
      title: "UI / UX Design",
      description:
        "Interfaces that feel intentional: research-led flows, polished UI systems, and prototypes your team can ship from.",
      points: ["Product design", "Design systems", "Prototyping"],
    },
    {
      title: "SEO & Growth",
      description:
        "Technical SEO, content structure, and measurement that compound — so traffic becomes pipeline, not vanity.",
      points: ["Technical SEO", "Content systems", "Analytics"],
    },
    {
      title: "Brand & Campaigns",
      description:
        "Identity, messaging, and paid/organic campaigns that stay coherent from first impression to retargeting.",
      points: ["Brand systems", "Paid media", "Creative ops"],
    },
  ],
  works: [
    {
      title: "Beacon Pharma",
      result: "206% organic traffic in 3 months",
      summary: "Indexation, schema, and on-page SEO for a regulated brand.",
      tag: "SEO",
      tone: "from-sky-900 to-slate-800",
    },
    {
      title: "Timber AI",
      result: "90% faster field measurement",
      summary: "Offline-first computer vision for log counting and sizing.",
      tag: "Product design",
      tone: "from-amber-900 to-stone-800",
    },
    {
      title: "Harbor Bank",
      result: "2.4× lead quality",
      summary: "Rebuilt acquisition funnel and landing system for wealth products.",
      tag: "Web + growth",
      tone: "from-indigo-950 to-slate-900",
    },
    {
      title: "Vellum Retail",
      result: "14M reach / 60 days",
      summary: "Always-on media and creative testing for a national retail launch.",
      tag: "Campaigns",
      tone: "from-emerald-950 to-zinc-900",
    },
  ],
  stats: [
    { value: "11", label: "Years shipping for brands" },
    { value: "480+", label: "Projects delivered" },
    { value: "32", label: "Industries served" },
    { value: "4.9", label: "Average client rating" },
  ],
  testimonials: [
    {
      quote:
        "They treated our growth like a product — clear priorities, sharp creative, and numbers we could trust.",
      name: "Maya Chen",
      role: "VP Marketing, Cascade Labs",
    },
    {
      quote:
        "The redesign didn’t just look better. Conversion and support tickets both moved in the right direction.",
      name: "Jonas Reed",
      role: "Founder, Northline",
    },
    {
      quote:
        "Rare mix of strategy and craft. Briefs stay tight and the work lands without endless rounds.",
      name: "Priya Nair",
      role: "Brand Lead, Field & Co",
    },
  ],
  faqs: [
    {
      q: "How do engagements usually start?",
      a: "Most start with a short discovery call, then a scoped proposal covering goals, timeline, and team. We can begin with a fixed pilot if you want proof before a longer retainer.",
    },
    {
      q: "Do you work with startups and enterprises?",
      a: "Yes. We adapt process and communication to your stage — lean sprints for startups, structured delivery for larger orgs with stakeholders and compliance needs.",
    },
    {
      q: "What’s included in a typical website build?",
      a: "Strategy, UX, UI, development, CMS, analytics, and launch support. SEO foundations and performance budgets are part of the build, not add-ons.",
    },
    {
      q: "Can you take over an existing product or site?",
      a: "Often. We’ll audit codebase, design system, and analytics first, then propose a remediation and roadmap rather than a full rebuild by default.",
    },
  ],
  insights: [
    {
      title: "What high-performing agency sites get right in 2026",
      date: "Dec 2, 2026",
    },
    {
      title: "Scroll motion that feels premium — without the noise",
      date: "Nov 18, 2026",
    },
  ],
} as const;
