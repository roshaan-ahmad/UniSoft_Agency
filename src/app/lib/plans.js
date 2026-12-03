// Single source of truth for the pricing page AND /api/checkout.
// Edit prices/text here only. `custom: true` plans skip Stripe and go to a call.

export const CATEGORIES = [
  { id: "web", label: "Websites" },
  { id: "ai", label: "AI & Automation" },
  { id: "marketing", label: "Marketing" },
  { id: "software", label: "Custom Software" },
];

export const PLANS = {
  web: [
    {
      id: "web-launch", title: "Launch", price: 299, tag: "$299", unit: "one-time",
      desc: "A fast, clean website to get your business online.",
      features: ["Up to 5 pages", "Mobile-first responsive design", "Contact form + email setup", "Basic on-page SEO", "Delivered in 7 days"],
    },
    {
      id: "web-business", title: "Business", price: 799, tag: "$799", unit: "one-time", popular: true,
      desc: "A conversion-focused site built to bring in leads.",
      features: ["Up to 12 pages", "Custom design, not a template", "Advanced SEO + speed tuning", "Analytics and lead tracking", "Blog / CMS you can edit", "30 days of free support"],
    },
    {
      id: "web-store", title: "E-Commerce", price: 1499, tag: "$1,499", unit: "one-time",
      desc: "A complete online store that is ready to take orders.",
      features: ["Custom store design", "Payment gateway integration", "Product and order management", "SEO-optimised product pages", "Marketing tools connected", "30 days of free support"],
    },
  ],
  ai: [
    {
      id: "ai-automation", title: "Automation Starter", price: 499, tag: "$499", unit: "one-time",
      desc: "Remove repetitive work from your week.",
      features: ["3 custom workflows", "Connect your apps (CRM, email, Sheets)", "Lead capture and auto follow-up", "Documentation and handover", "14 days of support"],
    },
    {
      id: "ai-agent", title: "AI Agent", price: 1499, tag: "$1,499", unit: "one-time", popular: true,
      desc: "A chatbot or agent trained on your business that works around the clock.",
      features: ["Custom AI agent trained on your data", "Website, WhatsApp or Instagram channels", "Books meetings and qualifies leads", "CRM and email integration", "Handover to a human when needed", "30 days of tuning and support"],
    },
    {
      id: "ai-enterprise", title: "AI Transformation", custom: true, tag: "Custom quote", unit: "scoped to you",
      desc: "Multi-agent systems and deep automation across your company.",
      features: ["Process audit and AI roadmap", "Multiple agents and workflows", "Integration with internal systems", "Security and access controls", "Dedicated project lead", "Ongoing optimisation"],
    },
  ],
  marketing: [
    {
      id: "mkt-seo", title: "SEO Growth", price: 299, tag: "$299", unit: "per month", monthly: true,
      desc: "Steady organic traffic that keeps compounding.",
      features: ["Keyword research and strategy", "On-page and technical SEO", "Google Search Console setup", "Monthly performance report"],
    },
    {
      id: "mkt-ads", title: "Ads Pro", price: 499, tag: "$499", unit: "per month + ad spend", monthly: true,
      desc: "Meta and Google campaigns managed for return, not clicks.",
      features: ["Meta and Google campaign setup", "Audience targeting and retargeting", "Ad creatives and copy", "Conversion tracking", "Weekly optimisation"],
    },
    {
      id: "mkt-suite", title: "Growth Suite", price: 899, tag: "$899", unit: "per month + ad spend", monthly: true, popular: true,
      desc: "SEO, ads, social and automation run as one growth system.",
      features: ["Everything in SEO Growth and Ads Pro", "Social media management", "Lead generation funnels", "Automation of follow-ups", "Monthly strategy call"],
    },
  ],
  software: [
    {
      id: "sw-mvp", title: "MVP Build", price: 2499, tag: "$2,499", unit: "starting from",
      desc: "Turn your idea into a working product you can test.",
      features: ["Scoping and technical plan", "Core features built", "Clean UI/UX", "Deployed and ready for users", "30 days of support"],
    },
    {
      id: "sw-platform", title: "Custom Platform", price: 5999, tag: "$5,999", unit: "starting from", popular: true,
      desc: "A full web app or internal system built around your process.",
      features: ["Custom web app or dashboard", "User accounts and roles", "Payments and API integrations", "Admin panel", "AI features where useful", "60 days of support"],
    },
    {
      id: "sw-enterprise", title: "Enterprise", custom: true, tag: "Custom quote", unit: "scoped to you",
      desc: "Large systems with dedicated engineering and long-term support.",
      features: ["Dedicated team", "Architecture and security review", "Scalable infrastructure", "SLA-backed support", "Ongoing roadmap delivery"],
    },
  ],
};

export const ADDONS = [
  { title: "UI/UX Design", tag: "from $200" },
  { title: "Logo and Branding", tag: "from $100" },
  { title: "Video Ads and Editing", tag: "from $150" },
  { title: "Social Media Content", tag: "from $100" },
  { title: "Business Development", tag: "$300/month" },
  { title: "Priority Support", tag: "ask us" },
];

export const ALL_PLANS = Object.values(PLANS).flat();
export const findPlan = (id) => ALL_PLANS.find((p) => p.id === id);