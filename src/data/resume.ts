// All site content lives here. Edit this file to update the portfolio.
// In bullet text, wrap words in **double asterisks** to highlight them.

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  stack: string[];
};

export const resume = {
  name: "Nithin Raj S",
  title: "Lead Frontend Engineer",
  tagline: "React.js · Next.js · TypeScript",
  pitch:
    "I build fast, scalable web apps and lead the teams that ship them, with a focus on frontend architecture, performance, and AI-native development.",
  summary:
    "Lead Frontend Engineer with **nearly 5 years** of experience building scalable web applications with **React.js, Next.js, and TypeScript**. I started as a full-stack MERN developer before specializing in frontend architecture, performance, and rendering strategies (SSR/SSG/ISR). Today I lead engineering teams, own architecture decisions, and help organizations adopt AI-assisted development workflows.",
  resumeUrl: "/Nithin_Raj_Resume.pdf",
  contact: {
    email: "nithinraj.dev@gmail.com",
    phone: "+91 8075391294",
    linkedin: "https://www.linkedin.com/in/nithin-s-73069425b",
    github: "https://github.com/Kaa-dan",
  },
  stats: [
    { value: "~5 yrs", label: "Building for the web" },
    { value: "21", label: "Engineers led" },
    { value: "105", label: "Engineers moved to AI-native dev" },
    { value: "50%", label: "Faster development" },
    { value: "90%", label: "Smaller desktop app" },
  ],
  experience: [
    {
      role: "Lead Software Engineer",
      company: "Webandcrafts",
      location: "Thrissur",
      period: "Nov 2025 – Present",
      bullets: [
        "Lead a team of **21 engineers**, owning frontend architecture, code reviews, and delivery across client projects.",
        "Drove org-wide adoption of **AI-native development** (Cursor, Claude Code, Codex, Antigravity) across **105 engineers**, cutting development time by **50%**.",
        "Rewrote an internal desktop app from **Electron to Rust + Tauri**, shrinking application size by **90%** (~400 MB to ~40 MB).",
        "Migrated a legacy **Bootstrap + React class-component** codebase to modern React (function components, hooks) with **Tailwind CSS**, using AI-assisted refactoring workflows.",
      ],
      stack: ["React.js", "Next.js", "TypeScript", "Rust", "Tauri", "Node.js", "Tailwind CSS", "REST APIs"],
    },
    {
      role: "Lead Software Engineer",
      company: "Acmeflare Technologies Pvt Ltd",
      location: "Trivandrum",
      period: "Jun 2024 – Oct 2025",
      bullets: [
        "Led a team of **7 engineers** on React.js/Next.js products, owning code reviews, mentoring, and frontend architecture decisions.",
        "Built scalable Next.js apps using **SSR, CSR, SSG, and ISR** for performance and SEO.",
        "Built reusable component libraries and optimized performance with **TanStack Query** and **Redux Toolkit**.",
      ],
      stack: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "TanStack Query", "Tailwind CSS"],
    },
    {
      role: "Software Engineer",
      company: "Acmeflare Technologies Pvt Ltd",
      location: "Trivandrum",
      period: "Jan 2022 – May 2024",
      bullets: [
        "Full-stack contributor on **MERN** and **NestJS** projects, from React frontends to Node/Express/NestJS + MongoDB backends.",
        "Built RESTful APIs and implemented **JWT / OAuth 2.0** authentication with third-party API integrations.",
      ],
      stack: ["React.js", "Node.js", "Express.js", "NestJS", "MongoDB", "Socket.IO"],
    },
  ] satisfies Experience[],
  skills: [
    { group: "Frontend", items: ["TypeScript", "JavaScript", "React.js", "Next.js (App Router, Server Components)"] },
    { group: "UI / Styling", items: ["Tailwind CSS", "Material UI", "Shadcn UI", "GSAP", "CSS3", "HTML5"] },
    { group: "State & Forms", items: ["Redux Toolkit", "TanStack Query", "Zustand", "React Hook Form", "Zod"] },
    { group: "Testing & Quality", items: ["Jest", "React Testing Library", "Playwright", "WCAG", "Core Web Vitals"] },
    { group: "Backend", items: ["Node.js", "NestJS", "Express.js", "MongoDB", "GraphQL", "REST APIs"] },
    { group: "Desktop", items: ["Rust", "Tauri", "Electron"] },
    { group: "Integrations", items: ["Axios", "Socket.IO", "JWT", "OAuth 2.0", "Razorpay", "Stripe", "Zegocloud", "Fast2SMS"] },
    { group: "Build & Tooling", items: ["Vite", "Webpack", "Turborepo", "Storybook", "Docker", "Sentry", "Git", "CI/CD"] },
    { group: "Deployment & Hosting", items: ["Vercel", "Firebase", "Render", "AWS EC2", "NGINX", "Route 53"] },
    { group: "AI Coding Tools", items: ["Claude Code", "OpenAI Codex", "Gemini CLI", "Google Antigravity", "Cursor"] },
  ],
};
