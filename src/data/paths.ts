// The answers a visitor can pick on the home page, and what the page shows for each.
// Service titles and case-study indexes refer to entries in resume.ts.

export type Path = {
  id: string;
  /** What the visitor "says" when they pick this answer. */
  answer: string;
  /** My chat replies, shown one after another. */
  reply: string[];
  services: string[];
  /** Indexes into resume.caseStudies. */
  caseStudies: number[];
  /** Extra proof when there isn't a matching case study. */
  proof?: string[];
  includes: string[];
  timeline: string;
  engagement: string;
  emailSubject: string;
};

export const paths: Path[] = [
  {
    id: "website",
    answer: "I need a website for my business",
    reply: [
      "Nice. Websites are a lot of fun to build.",
      "I build fast, search-friendly sites with Next.js that load instantly on a phone and are easy for you to update. Here's what that usually looks like:",
    ],
    services: ["Business & marketing websites"],
    caseStudies: [],
    proof: [
      "Built Next.js apps with SSR, SSG and ISR for performance and SEO",
      "Track Core Web Vitals and accessibility (WCAG) as part of the build, not as an afterthought",
    ],
    includes: [
      "A design that fits your brand (or I build from your Figma)",
      "Pages that load fast and rank well on Google",
      "A simple way to edit content yourself",
      "Analytics, so you can see what's working",
      "All code and accounts in your name",
    ],
    timeline: "1–2 weeks for a landing page or small site",
    engagement: "Fixed quote, agreed before any work starts",
    emailSubject: "Website project",
  },
  {
    id: "app",
    answer: "I'm building an app or an MVP",
    reply: [
      "Love that. Getting a first version in front of real users is the best part.",
      "I can build the whole thing: frontend, backend, auth, payments. Here's how I'd approach it:",
    ],
    services: ["Web apps & SaaS", "Full-stack & custom software"],
    caseStudies: [0],
    proof: [
      "Started as a full-stack MERN / NestJS developer: APIs, JWT/OAuth auth, third-party integrations",
      "Worked with Stripe, Razorpay, Socket.IO and Zegocloud integrations",
    ],
    includes: [
      "Scoping the smallest version worth launching",
      "Frontend and backend, built to grow",
      "Login, payments and the integrations you need",
      "A live preview link from week one",
      "Deployment and a handover you can build on",
    ],
    timeline: "4–8 weeks for a typical MVP",
    engagement: "Fixed quote, split into milestones",
    emailSubject: "App / MVP project",
  },
  {
    id: "rescue",
    answer: "My app is slow or hard to change",
    reply: [
      "Ah, I know that feeling. It's fixable, and usually without a big-bang rewrite.",
      "I've modernized legacy React codebases and shrunk an app by 90%. Here's how I'd go about yours:",
    ],
    services: ["Performance & modernization"],
    caseStudies: [0, 2],
    includes: [
      "A look through the code to find what actually hurts",
      "A prioritized list: quick wins first, bigger fixes after",
      "Step-by-step migration while the product keeps shipping",
      "Speed measured before and after, so you can see the difference",
    ],
    timeline: "Depends on the codebase; we'll know after a first look",
    engagement: "Fixed quote per phase, or a weekly rate",
    emailSubject: "Performance / modernization",
  },
  {
    id: "ai",
    answer: "My team wants to work with AI tools",
    reply: [
      "Good call. Done right, it's the biggest productivity jump I've seen in years.",
      "I rolled out AI-native development across 105 engineers and cut development time by 50%. Here's how I'd help your team:",
    ],
    services: ["AI-native development"],
    caseStudies: [1],
    includes: [
      "Setting up Claude Code, Cursor or Codex for your codebase",
      "Guidelines and review practices that keep quality high",
      "Hands-on training sessions with your developers",
      "Follow-up help as the team settles in",
    ],
    timeline: "Usually a few weeks, depending on team size",
    engagement: "Fixed quote, or ongoing guidance at a monthly rate",
    emailSubject: "AI-native development for my team",
  },
  {
    id: "lead",
    answer: "I need a senior lead for my team",
    reply: [
      "Happy to help. Leading teams is my day job.",
      "I currently lead 21 engineers, and before that a team of 7. I can do the same for yours, part-time:",
    ],
    services: ["Tech lead on demand"],
    caseStudies: [1],
    proof: ["Lead 21 engineers at Webandcrafts: architecture, code reviews, delivery", "Led 7 engineers on React/Next.js products at Acmeflare"],
    includes: [
      "Architecture decisions and a technical roadmap",
      "Code reviews that teach, not just block",
      "Mentoring your developers",
      "Help with hiring and tech choices",
    ],
    timeline: "Ongoing, as long as it's useful",
    engagement: "Monthly retainer",
    emailSubject: "Tech lead for my team",
  },
  {
    id: "browsing",
    answer: "Just looking around",
    reply: ["Fair enough! Here's the short version of everything I do.", "Take your time. Whenever something clicks, I'm one message away."],
    services: [],
    caseStudies: [0, 1, 2],
    includes: [],
    timeline: "",
    engagement: "",
    emailSubject: "Hello",
  },
];
