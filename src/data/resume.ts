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

export type ServiceIcon = "app" | "globe" | "server" | "gauge" | "sparkles" | "users";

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
  image?: string; // path under /public, e.g. "/projects/acme.png"
  stack: string[];
};

// Add client quotes here; the section appears once this list has entries.
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const resume = {
  name: "Nithin Raj S",
  shortName: "Nithin Raj",
  title: "Freelance Software Engineer",
  // TODO: set to your real domain once deployed (used for SEO, sitemap and social previews).
  siteUrl: "https://nithinraj.dev",
  location: "Kerala, India · working with clients worldwide",
  availability: "Taking on new projects for 2027",
  // Optional: put a photo in /public (e.g. /me.jpg) and set it here. It shows as a polaroid in the hero.
  photo: "",
  photoCaption: "me, probably mid-code-review",
  // Optional: a short "hello" video. Use an embed URL (YouTube: https://www.youtube.com/embed/ID,
  // Loom: https://www.loom.com/embed/ID) or a file in /public such as /hello.mp4.
  videoUrl: "",
  // Used for the live "what time is it where I am" line.
  timeZone: "Asia/Kolkata",
  place: "Kerala",
  hello: "Hi, I'm Nithin.",
  // Wrap one word in *single asterisks* to get the hand-drawn underline.
  headline: "I build websites and web apps that feel *good* to use.",
  subhead:
    "I'm a software engineer from Kerala, India. I've spent the last **five years** building for the web, and these days I lead a team of 21 engineers. Alongside that, I work with a few clients at a time on things they actually care about.",
  // The handwritten sticky note next to the hero.
  stickyNote: [
    "Right now:",
    "leading a team of 21 at Webandcrafts",
    "rewriting things in Rust (90% smaller apps!)",
    "open to 1–2 freelance projects",
  ],
  resumeUrl: "/Nithin_Raj_Resume.pdf",
  contact: {
    email: "nithinraj.dev@gmail.com",
    // TODO: paste your Cal.com / Calendly link. Leave empty ("") and "Book a call" falls back to email.
    bookingUrl: "",
    linkedin: "https://www.linkedin.com/in/nithin-s-73069425b",
    github: "https://github.com/Kaa-dan",
    responseTime: "I usually reply within a day.",
  },
  services: [
    {
      icon: "app",
      title: "Web apps & SaaS",
      outcome: "Dashboards, portals and SaaS products that feel fast and are easy to extend.",
      items: ["MVPs for startups", "Admin panels & dashboards", "Auth, payments, real-time features"],
    },
    {
      icon: "globe",
      title: "Business & marketing websites",
      outcome: "SEO-friendly Next.js sites that load instantly and turn visitors into leads.",
      items: ["Landing pages & company sites", "CMS integration", "Analytics & Core Web Vitals"],
    },
    {
      icon: "server",
      title: "Full-stack & custom software",
      outcome: "APIs, backends, integrations and desktop apps, built end to end.",
      items: ["Node.js / NestJS APIs", "Stripe, Razorpay & third-party APIs", "Desktop apps with Tauri"],
    },
    {
      icon: "gauge",
      title: "Performance & modernization",
      outcome: "Make a slow or legacy app fast and maintainable without a risky rewrite.",
      items: ["Speed & Lighthouse audits", "Legacy React → modern React", "Electron → Tauri migrations"],
    },
    {
      icon: "sparkles",
      title: "AI-native development",
      outcome: "Help your team ship faster with Claude Code, Cursor and Codex, safely.",
      items: ["Workflow setup & guidelines", "Team training sessions", "AI-assisted refactoring"],
    },
    {
      icon: "users",
      title: "Tech lead on demand",
      outcome: "Senior frontend leadership for your team, without a full-time hire.",
      items: ["Architecture & code reviews", "Mentoring developers", "Hiring & tech decisions"],
    },
  ] satisfies Service[],
  results: [
    { value: "50%", label: "faster delivery after rolling out AI-native workflows" },
    { value: "90%", label: "smaller desktop app after an Electron → Tauri rewrite" },
    { value: "105", label: "engineers trained in AI-assisted development" },
    { value: "~5 yrs", label: "building and shipping production software" },
  ],
  caseStudies: [
    {
      title: "Desktop app rewrite: 400 MB down to 40 MB",
      context: "Internal desktop tool · software agency",
      problem: "An Electron app was heavy to download, slow to start and expensive to keep running on staff machines.",
      approach:
        "Rewrote it in **Rust + Tauri** while keeping the existing web UI, so the team kept working the same way and nothing had to be relearned.",
      metric: { value: "−90%", label: "app size" },
      stack: ["Rust", "Tauri", "React", "TypeScript"],
    },
    {
      title: "Getting 105 engineers to ship 2× faster",
      context: "Engineering org · 100+ developers",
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
        "Migrated it to **function components, hooks and Tailwind CSS** using AI-assisted refactoring workflows, so the product kept moving while the code got healthier.",
      metric: { value: "Hooks", label: "migrated from class components" },
      stack: ["React", "TypeScript", "Tailwind CSS"],
    },
  ] satisfies CaseStudy[],
  projects: [] as Project[],
  testimonials: [] as Testimonial[],
  process: [
    {
      title: "Free discovery call",
      body: "A 30-minute call about your goals, users and timeline. No commitment, and you'll leave with useful advice either way.",
    },
    {
      title: "Clear proposal",
      body: "Within a few days you get the scope, milestones and a fixed quote (or a weekly rate for ongoing work).",
    },
    {
      title: "Build in the open",
      body: "Weekly demos on a live preview link, async updates and direct access to me. You always know where things stand.",
    },
    {
      title: "Launch & support",
      body: "I deploy, hand over clean, documented code you fully own, and stay available for fixes and next steps.",
    },
  ],
  about: [
    "I started out as a full-stack developer writing MERN apps, the kind of job where you do the backend in the morning and fix CSS in the evening. Over time I fell for the frontend: the part people actually touch.",
    "For the last couple of years I've been a lead engineer, which mostly means reviewing a lot of code, making architecture calls and helping people get unstuck. It taught me that most projects don't fail on technology. They fail on unclear scope and bad communication.",
    "So when we work together, expect a lot of questions up front, honest answers about what's worth building, and regular updates without you having to chase me.",
  ],
  signoff: "Nithin",
  faq: [
    {
      q: "How much does a project cost?",
      a: "It depends on scope. After a short call I send a fixed quote for well-defined projects, or a weekly rate for ongoing work. You'll know the cost before any work starts.",
    },
    {
      q: "How long does a typical project take?",
      a: "A landing page or small site usually takes 1–2 weeks, and an MVP web app 4–8 weeks. You get a timeline with milestones in the proposal.",
    },
    {
      q: "Do you work with clients outside India?",
      a: "Yes. I work remotely with clients in any time zone, with a few hours of overlap for calls and async updates the rest of the day.",
    },
    {
      q: "Can you handle design and backend too?",
      a: "Yes. I build backends and APIs (Node.js, NestJS, MongoDB) and can turn your designs (Figma or otherwise) into polished, accessible UIs.",
    },
    {
      q: "Who owns the code?",
      a: "You do. All code, accounts and assets are yours from day one, in your own repository.",
    },
    {
      q: "Do you offer support after launch?",
      a: "Yes. Every project includes a support window for fixes, and I offer monthly retainers for ongoing improvements.",
    },
  ],
  experience: [
    {
      role: "Lead Software Engineer",
      company: "Webandcrafts",
      location: "Thrissur",
      period: "Nov 2025 – Present",
      bullets: [
        "Lead a team of **21 engineers**, owning frontend architecture, code reviews, and delivery across client projects.",
        "Drove org-wide adoption of **AI-native development** across **105 engineers**, cutting development time by **50%**.",
        "Rewrote an internal desktop app from **Electron to Rust + Tauri**, shrinking it by **90%**.",
      ],
      stack: ["React.js", "Next.js", "TypeScript", "Rust", "Tauri", "Node.js"],
    },
    {
      role: "Lead Software Engineer",
      company: "Acmeflare Technologies",
      location: "Trivandrum",
      period: "Jun 2024 – Oct 2025",
      bullets: [
        "Led a team of **7 engineers** on React.js/Next.js products.",
        "Built scalable Next.js apps using **SSR, SSG and ISR** for performance and SEO.",
      ],
      stack: ["React.js", "Next.js", "TypeScript", "TanStack Query"],
    },
    {
      role: "Software Engineer",
      company: "Acmeflare Technologies",
      location: "Trivandrum",
      period: "Jan 2022 – May 2024",
      bullets: [
        "Full-stack work on **MERN** and **NestJS** projects: React frontends, REST APIs, JWT/OAuth auth and third-party integrations.",
      ],
      stack: ["React.js", "Node.js", "NestJS", "MongoDB"],
    },
  ] satisfies Experience[],
  skills: [
    { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "GSAP"] },
    { group: "Backend", items: ["Node.js", "NestJS", "Express", "MongoDB", "GraphQL", "REST APIs"] },
    { group: "Integrations", items: ["Stripe", "Razorpay", "OAuth 2.0", "Socket.IO", "Zegocloud"] },
    { group: "Desktop", items: ["Rust", "Tauri", "Electron"] },
    { group: "Quality", items: ["Jest", "Playwright", "Testing Library", "WCAG", "Core Web Vitals"] },
    { group: "Deploy & tools", items: ["Vercel", "AWS", "Docker", "Firebase", "CI/CD", "Sentry"] },
  ],
};

export const bookingHref = resume.contact.bookingUrl || `mailto:${resume.contact.email}?subject=Project%20enquiry`;
export const bookingIsExternal = Boolean(resume.contact.bookingUrl);
