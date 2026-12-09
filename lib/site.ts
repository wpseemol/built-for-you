export const images = {
  logo: "/images/imgi_1_logo.7d9ceb57.svg",
  clutch: "/images/imgi_108_Clutch-1.png",
  trustpilot: "/images/imgi_105_Trustpilot_Logo_2022-1.png",
  heroVisual: "/images/imgi_144_Ui-Ux-Design.png",
  avatars: [
    "/images/imgi_123_5.jpeg",
    "/images/imgi_125_4.jpeg",
    "/images/imgi_127_3.jpeg",
  ],
  services: {
    digitalMarketing: "/images/imgi_148_Digital-Marketing.png",
    graphicDesign: "/images/imgi_147_Branding-And-Communnication.png",
    video: "/images/imgi_146_ai-solutions.jpeg",
    uiux: "/images/imgi_144_Ui-Ux-Design.png",
    branding: "/images/imgi_147_Branding-And-Communnication.png",
    mobile: "/images/imgi_143_Web-Developement-1.png",
    api: "/images/imgi_145_SEO.png",
  },
  groupIcons: {
    create: "/images/imgi_147_Branding-And-Communnication.png",
    build: "/images/imgi_143_Web-Developement-1.png",
    grow: "/images/imgi_148_Digital-Marketing.png",
  },
  /** Notionhive-style circular category marks from public/images */
  megaMarks: {
    create: "/images/imgi_10_Frame-55.svg",
    build: "/images/imgi_12_Frame-56.svg",
    grow: "/images/imgi_15_Frame-57.svg",
  },
} as const;

export const site = {
  name: "Built for You",
  tagline: "Design. Create. Grow.",
  promise:
    "Creative design, video, marketing, and technology shaped around your goals.",
  email: "hello@builtforyou.agency",
  phone: "+880 1700-000000",
  whatsapp: "https://wa.me/8801700000000",
  markets: "Bangladesh & International",
  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Packages", href: "#packages" },
    { label: "About", href: "#about" },
  ],
  hero: {
    headline: "We Make Brands Impossible to Ignore.",
    support:
      "Creative design, powerful videos, strategic marketing, and digital solutions that help your business grow.",
  },
  services: [
    {
      id: "digital-marketing",
      title: "Digital Marketing",
      summary:
        "Campaigns and content systems that turn attention into pipeline.",
      image: images.services.digitalMarketing,
      items: [
        "Social Media Marketing",
        "Content Strategy",
        "Ad Creatives",
        "Campaign Management",
        "SEO & Marketing Strategy",
      ],
    },
    {
      id: "graphic-design",
      title: "Graphic Design",
      summary: "Visual assets built for ads, shelves, feeds, and launches.",
      image: images.services.graphicDesign,
      items: [
        "Social Media Posts",
        "Ad Banners & Posters",
        "Packaging Design",
        "Amazon Listing Graphics",
        "Marketing Materials",
      ],
    },
    {
      id: "video",
      title: "Video Production & Editing",
      summary: "Short-form and promotional video that sells the story fast.",
      image: images.services.video,
      items: [
        "Promotional Videos",
        "Reels & Shorts",
        "UGC Ads",
        "Motion Graphics",
        "Product & AI Video Content",
      ],
    },
    {
      id: "uiux",
      title: "UI/UX Design",
      summary: "Interfaces and systems for websites, apps, and SaaS products.",
      image: images.services.uiux,
      items: [
        "Website & Landing Pages",
        "Mobile App UI",
        "Wireframes & Prototypes",
        "Design Systems",
        "SaaS Product Design",
      ],
    },
    {
      id: "branding",
      title: "Branding & Brand Identity",
      summary: "Identity systems that stay coherent from logo to packaging.",
      image: images.services.branding,
      items: [
        "Logo Design",
        "Brand Guidelines",
        "Typography & Color Systems",
        "Packaging",
        "Complete Brand Identity",
      ],
    },
    {
      id: "mobile",
      title: "Mobile App Development",
      summary: "iOS, Android, and cross-platform apps with lasting support.",
      image: images.services.mobile,
      items: [
        "iOS & Android Apps",
        "Flutter & React Native",
        "Mobile App UI/UX",
        "API Integration",
        "App Maintenance",
      ],
    },
    {
      id: "api",
      title: "API Development & Integration",
      summary: "Custom APIs, payments, CRM sync, and automation that holds up.",
      image: images.services.api,
      items: [
        "Custom API Development",
        "Third-Party Integrations",
        "Payment API",
        "CRM & Marketing Sync",
        "Webhooks & Automation",
      ],
    },
  ],
  /** Notionhive-style mega menu groups — content from the Built for You plan */
  megaMenu: [
    {
      id: "create",
      title: "Create",
      description: "Brand, design, and video that people remember.",
      icon: images.megaMarks.create,
      links: [
        { id: "graphic-design", label: "Graphic Design" },
        { id: "video", label: "Video Production & Editing" },
        { id: "branding", label: "Branding & Brand Identity" },
      ],
    },
    {
      id: "build",
      title: "Build",
      description: "Digital products, apps, and integrations.",
      icon: images.megaMarks.build,
      links: [
        { id: "uiux", label: "UI/UX Design" },
        { id: "mobile", label: "Mobile App Development" },
        { id: "api", label: "API Development & Integration" },
      ],
    },
    {
      id: "grow",
      title: "Grow",
      description: "Visibility across social, search, and paid channels.",
      icon: images.megaMarks.grow,
      links: [
        { id: "digital-marketing", label: "Digital Marketing" },
        { id: "digital-marketing", label: "Social Media Marketing" },
        { id: "digital-marketing", label: "SEO & Marketing Strategy" },
        { id: "digital-marketing", label: "Campaign Management" },
      ],
    },
  ],

  works: [
    {
      title: "Northline Retail",
      category: "Branding + Video",
      result: "Launch kit across store, social, and paid",
      tone: "bg-[#1a1f14]",
    },
    {
      title: "Harbor Pay",
      category: "UI/UX + API",
      result: "Checkout flow and payment integrations",
      tone: "bg-[#14181c]",
    },
    {
      title: "Field & Co",
      category: "Digital Marketing",
      result: "Always-on creative + campaign system",
      tone: "bg-[#1c1714]",
    },
    {
      title: "Cascade Labs",
      category: "Mobile App",
      result: "Cross-platform product with CRM sync",
      tone: "bg-[#12161a]",
    },
    {
      title: "Vellum Foods",
      category: "Graphic Design",
      result: "Packaging and Amazon listing suite",
      tone: "bg-[#181c12]",
    },
  ],
  why: [
    {
      title: "Creative that sells",
      body: "Design and video built for conversion — not just for the moodboard.",
    },
    {
      title: "Clear workflow",
      body: "Discovery to delivery stays visible, so you always know what’s next.",
    },
    {
      title: "Reliable communication",
      body: "Tight feedback loops for Bangladesh and international clients alike.",
    },
    {
      title: "Craft you can ship",
      body: "Fixed packages when scope is clear. Custom quotes when it isn’t.",
    },
  ],
  process: [
    {
      step: "01",
      title: "Discovery",
      body: "Goals, audience, constraints, and what success looks like.",
    },
    {
      step: "02",
      title: "Strategy",
      body: "Channel plan, messaging, and the technical path forward.",
    },
    {
      step: "03",
      title: "Design / Build",
      body: "Creative, product UI, development, and integrations in parallel.",
    },
    {
      step: "04",
      title: "Review",
      body: "Structured feedback rounds with measurable checkpoints.",
    },
    {
      step: "05",
      title: "Delivery",
      body: "Launch assets, handoff, and optional ongoing support.",
    },
  ],
  packages: [
    {
      name: "Starter",
      blurb: "Focused deliverables for a defined, limited scope.",
      fits: ["Single campaign kit", "Landing page", "Brand starter set"],
      featured: false,
    },
    {
      name: "Growth",
      blurb: "Multiple digital services or ongoing monthly work.",
      fits: ["Content + ads", "Site + SEO", "Design retainer"],
      featured: true,
    },
    {
      name: "Premium",
      blurb: "Large or multi-channel projects under one roof.",
      fits: ["Full rebrand", "App + API", "Integrated launch"],
      featured: false,
    },
  ],
  testimonials: [
    {
      quote:
        "They treated the launch like a product — sharp creative, clear owners, and no wasted rounds.",
      name: "Maya Chen",
      role: "Marketing Lead, Northline",
    },
    {
      quote:
        "The API work and UI redesign shipped together. Our team finally stopped patching around gaps.",
      name: "Jonas Reed",
      role: "Founder, Harbor Pay",
    },
    {
      quote:
        "Reliable communication across time zones. The work looks premium and still converts.",
      name: "Priya Nair",
      role: "Brand Manager, Field & Co",
    },
  ],
  faqs: [
    {
      q: "Do you sell fixed packages or custom quotes?",
      a: "Both. Starter, Growth, and Premium cover defined scopes. Larger or unusual work — especially API and automation — goes through Get a Quote.",
    },
    {
      q: "Do you work with Bangladesh and international clients?",
      a: "Yes. Process and communication adapt to your market, timezone, and compliance needs.",
    },
    {
      q: "What’s included in API Development & Integration?",
      a: "Custom APIs, third-party integrations, payments, CRM sync, webhooks, testing, and maintenance planning — scoped per project.",
    },
    {
      q: "How does a project usually start?",
      a: "A short discovery call, then either a package recommendation or a custom proposal with timeline and deliverables.",
    },
  ],
} as const;
