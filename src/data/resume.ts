// All site content lives here. Edit this file to update the portfolio.
// In text fields, wrap words in **double asterisks** to highlight them.

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  stack: string[];
};

export type ServiceIcon = "app" | "sparkles" | "server" | "monitor" | "gauge" | "users";

export type Service = {
  icon: ServiceIcon;
  title: string;
  outcome: string;
  items: string[];
};

export type CaseStudy = {
  title: string;
  context: string;
  problem: string;
  approach: string;
  metric: { value: string; label: string };
  stack: string[];
};

// Add real projects here; the "Projects" section appears once this list has entries.
export type Project = {
  name: string;
  description: string;
  url?: string;
  repo?: string;
  stack: string[];
};

export const resume = {
  name: "Nithin Raj S",
  shortName: "Nithin Raj",
  title: "Full Stack & AI Engineer",
  // TODO: set to your real domain once deployed (used for SEO, sitemap and social previews).
  siteUrl: "https://nithinraj.dev",
  location: "Kerala, India",
  timeZone: "Asia/Kolkata",
  place: "Kerala",
  resumeUrl: "/Nithin_Raj_Resume.pdf",

  hero: {
    eyebrow: "Full Stack & AI Engineer · Kerala, India",
    headline: "I build reliable software, end to end.",
    subhead:
      "Web apps, AI features, APIs and desktop apps. I've spent **five years** shipping production software with React, Next.js, Node.js and TypeScript, and today I lead a team of **21 engineers** at Webandcrafts.",
    status: ["Open to full-time roles: India, remote or Gulf", "Taking freelance projects"],
  },

  stats: [
    { value: "5 yrs", label: "building and shipping production software" },
    { value: "21", label: "engineers in the team I lead today" },
    { value: "50%", label: "less development time after rolling out AI-native workflows to 105 engineers" },
    { value: "90%", label: "smaller desktop app after an Electron → Tauri rewrite" },
  ],

  paths: {
    hiring: {
      label: "For companies hiring",
      title: "Looking for a senior full-stack or AI engineer?",
      body: "I'm open to senior and lead roles in full-stack engineering (React/Next.js + Node.js), AI product engineering, or leading an engineering team. Remote, hybrid in India, or onsite in the Gulf.",
      points: [
        "Led teams of **7** and **21** engineers: architecture, code reviews, delivery",
        "Full stack: React, Next.js, NestJS, PostgreSQL, MongoDB, AWS",
        "Builds AI features: LLM APIs, RAG, tool calling, MCP agents",
      ],
    },
    freelance: {
      label: "For clients",
      title: "Need software built?",
      body: "Tell me what you need and I'll build it: a website, a SaaS product, an internal tool, an AI assistant or a desktop app. One senior engineer, from the first call to launch.",
      points: [
        "A fixed quote before any work starts",
        "Weekly demos on a live preview link",
        "Clean, documented code that you own",
        "Remote, with clients in any time zone",
      ],
    },
  },

  services: [
    {
      icon: "app",
      title: "Web apps, SaaS & websites",
      outcome: "Products and sites that are fast, easy to use and easy to extend.",
      items: ["MVPs for startups", "Dashboards, portals & admin panels", "SEO-friendly Next.js websites"],
    },
    {
      icon: "sparkles",
      title: "AI features & agents",
      outcome: "Assistants and agents that work with your own data and tools.",
      items: ["Chatbots & AI assistants", "RAG over your documents", "Tool calling & MCP agents"],
    },
    {
      icon: "server",
      title: "APIs & backends",
      outcome: "Solid backends with clean APIs, built to grow with your product.",
      items: ["Node.js / NestJS REST & GraphQL", "PostgreSQL, MySQL, MongoDB", "Auth, payments & integrations"],
    },
    {
      icon: "monitor",
      title: "Desktop apps",
      outcome: "Small, fast cross-platform desktop apps for Windows, macOS and Linux.",
      items: ["Rust + Tauri apps", "Electron → Tauri migrations", "Internal tools for your team"],
    },
    {
      icon: "gauge",
      title: "Performance & modernization",
      outcome: "Make a slow or legacy app fast and maintainable, without a risky rewrite.",
      items: ["Speed & Core Web Vitals audits", "Legacy React → modern React", "Moving to TypeScript"],
    },
    {
      icon: "users",
      title: "Tech lead for your team",
      outcome: "Senior leadership and AI-native workflows, without a full-time hire.",
      items: ["Architecture & code reviews", "Claude Code, Cursor & Codex setup", "Mentoring developers"],
    },
  ] satisfies Service[],

  servicesNote:
    "Something else in mind? Internal tools, automation, integrations, custom software: if it's software, I can build it. Ask me and I'll tell you honestly whether I'm the right fit.",

  caseStudies: [
    {
      title: "Desktop app rewrite: 400 MB down to 40 MB",
      context: "Internal desktop tool · Webandcrafts",
      problem: "An Electron app was heavy to download, slow to start and costly to keep running on staff machines.",
      approach:
        "Rewrote it in **Rust + Tauri** while keeping the existing web UI, so the team kept working the same way and nothing had to be relearned.",
      metric: { value: "−90%", label: "app size" },
      stack: ["Rust", "Tauri", "React", "TypeScript"],
    },
    {
      title: "Getting 105 engineers to ship faster with AI",
      context: "Engineering organization · 100+ developers",
      problem: "Teams were curious about AI coding tools but used them inconsistently, with no shared practices or guardrails.",
      approach:
        "Designed and rolled out an **AI-native workflow** (Claude Code, Cursor, Codex) with guidelines, review practices and hands-on training.",
      metric: { value: "50%", label: "less development time" },
      stack: ["Claude Code", "Cursor", "Codex", "Process design"],
    },
    {
      title: "Modernizing a legacy React codebase",
      context: "Client product · long-lived codebase",
      problem: "A Bootstrap and class-component codebase had become slow to change and hard to hire for.",
      approach:
        "Migrated it to **function components, hooks and Tailwind CSS** using AI-assisted refactoring, so the product kept shipping while the code got healthier.",
      metric: { value: "Live", label: "the product kept shipping during the migration" },
      stack: ["React", "TypeScript", "Tailwind CSS"],
    },
  ] satisfies CaseStudy[],

  projects: [] as Project[],

  experience: [
    {
      role: "Lead Software Engineer",
      company: "Webandcrafts",
      location: "Thrissur",
      period: "Nov 2025 – Present",
      bullets: [
        "Lead **21 engineers**, owning full-stack architecture, system design, code reviews and delivery to production.",
        "Build **agentic AI** features (LLM APIs, RAG, tool calling, MCP agents) behind Node.js/NestJS REST APIs.",
        "Drove **AI-native development** across **105 engineers**, cutting development time by **50%**.",
        "Rewrote a desktop app from **Electron to Rust + Tauri**, cutting app size by **90%** (~400 MB to ~40 MB).",
      ],
      stack: ["React", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "Rust", "Tauri", "AWS"],
    },
    {
      role: "Lead Software Engineer",
      company: "Acmeflare Technologies",
      location: "Trivandrum",
      period: "Jun 2024 – Oct 2025",
      bullets: [
        "Led **7 engineers** on full-stack Next.js + Node.js products; owned code reviews, mentoring and architecture.",
        "Built **REST APIs and microservices** in NestJS with PostgreSQL, MySQL and MongoDB: schema design and query tuning.",
        "Built Next.js apps with **SSR, SSG and ISR**, reusable component libraries, TanStack Query and Redux Toolkit.",
        "Shipped with **Docker on AWS** (EC2, S3, Lambda, RDS) via CI/CD, with Jest/Playwright tests and Sentry.",
      ],
      stack: ["Next.js", "NestJS", "PostgreSQL", "MongoDB", "Docker", "AWS"],
    },
    {
      role: "Software Engineer",
      company: "Acmeflare Technologies",
      location: "Trivandrum",
      period: "Jan 2022 – May 2024",
      bullets: [
        "Full-stack developer on **MERN** and **NestJS** projects: React frontends with Node.js/Express + MongoDB backends.",
        "Built RESTful APIs with **JWT/OAuth 2.0** auth, Stripe/Razorpay payments and real-time Socket.IO features.",
      ],
      stack: ["React", "Node.js", "Express", "NestJS", "MongoDB"],
    },
  ] satisfies Experience[],

  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Rust"] },
    { group: "Frontend", items: ["React", "Next.js", "Redux Toolkit", "TanStack Query", "Tailwind CSS"] },
    { group: "Backend & APIs", items: ["Node.js", "NestJS", "Express", "REST", "GraphQL", "Microservices"] },
    { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB"] },
    { group: "AI", items: ["LLM APIs", "RAG", "Tool calling", "AI agents", "MCP"] },
    { group: "Desktop", items: ["Tauri", "Electron"] },
    { group: "Cloud & DevOps", items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Vercel", "NGINX"] },
    { group: "Quality", items: ["Jest", "Testing Library", "Playwright", "Sentry", "WCAG"] },
  ],

  process: [
    {
      title: "Free discovery call",
      body: "A 30-minute call about your goals, users and timeline. No commitment, and you'll leave with useful advice either way.",
    },
    {
      title: "Clear proposal",
      body: "Within a few days you get the scope, milestones and a fixed quote, or a weekly rate for ongoing work.",
    },
    {
      title: "Build in the open",
      body: "Weekly demos on a live preview link, written updates and direct access to me. You always know where things stand.",
    },
    {
      title: "Launch & support",
      body: "I deploy, hand over clean, documented code that you fully own, and stay available for fixes and next steps.",
    },
  ],

  faq: [
    {
      q: "Are you looking for a full-time role or freelance work?",
      a: "Both. I'm open to senior and lead full-time roles (remote, in India or in the Gulf), and I take on a small number of freelance projects at a time.",
    },
    {
      q: "What kind of software can you build?",
      a: "Web apps, SaaS products, websites, AI assistants and agents, APIs and backends, internal tools and cross-platform desktop apps. If your idea isn't on this page, ask anyway.",
    },
    {
      q: "How much does a project cost?",
      a: "It depends on scope. After a short call I send a fixed quote for well-defined projects, or a weekly rate for ongoing work. You'll know the cost before any work starts.",
    },
    {
      q: "How long does a typical project take?",
      a: "A landing page or small site usually takes 1–2 weeks, and an MVP web app 4–8 weeks. The proposal includes a timeline with milestones.",
    },
    {
      q: "Do you work with clients outside India?",
      a: "Yes. I work remotely with clients in any time zone, with a few hours of overlap for calls and written updates the rest of the day.",
    },
    {
      q: "Who owns the code?",
      a: "You do. All code, accounts and assets are yours from day one, in your own repository.",
    },
  ],

  contact: {
    email: "nithinraj.dev@gmail.com",
    linkedin: "https://www.linkedin.com/in/nithin-s-73069425b",
    github: "https://github.com/Kaa-dan",
    responseTime: "I usually reply within a day.",
  },
};

export const projectHref = `mailto:${resume.contact.email}?subject=${encodeURIComponent("Project enquiry")}`;
export const hiringHref = `mailto:${resume.contact.email}?subject=${encodeURIComponent("Job opportunity")}`;
