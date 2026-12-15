import {
  // mobile,
  // backend,
  // creator,
  // web,
  javascript,
  typescript,
  html,
  reactjs,
  nodejs,
  mongodb,
  docker,
  paytm,
  jwilliamson,
  golang,
  infa,
  salesforce,
  loosequadImg,
  clearconnectImg,
  foodifyImg,
  xSvg,
  mediumSvg,
  linkedInSvg,
  githubSvg,
  instagramSvg,
} from "../assets";
import openSourceData from "../data/openSource.json";





export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "contact", title: "Contact" },
];

export const socialLinks = [
  { name: "X", url: "https://x.com/echtcipher", icon: xSvg },
  { name: "Medium", url: "https://medium.com/@ashishere", icon: mediumSvg },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/ashishh99/", icon: linkedInSvg },
  { name: "GitHub", url: "https://github.com/ashishsingh2601", icon: githubSvg },
  { name: "Instagram", url: "https://www.instagram.com/iashishere/", icon: instagramSvg },
];

const skills = [
  {
    category: "Languages",
    items: [
      { name: "TypeScript", icon: typescript },
      { name: "JavaScript", icon: javascript },
      { name: "Go", icon: golang },
      { name: "Python" },
      { name: "C++" },
      { name: "Shell / Bash" },
      { name: "HTML / CSS", icon: html },
    ],
  },
  {
    category: "AI Engineering",
    items: [
      { name: "Claude Code" },
      { name: "Agentic Workflows" },
      { name: "Multi-Agent Orchestration" },
      { name: "Custom Agent Skills" },
      { name: "MCP" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", icon: reactjs },
      { name: "GraphQL" },
      { name: "Design Systems" },
      { name: "Design Tokens" },
      { name: "Storybook" },
      { name: "Stylus" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: nodejs },
      { name: "REST APIs" },
      { name: "WebSockets" },
      { name: "Kafka" },
      { name: "PostgreSQL" },
      { name: "MongoDB", icon: mongodb },
    ],
  },
  {
    category: "Build & CI/CD",
    items: [
      { name: "Rollup" },
      { name: "Vite" },
      { name: "webpack" },
      { name: "GitHub Actions" },
      { name: "Docker", icon: docker },
      { name: "semantic-release" },
      { name: "Monorepos" },
    ],
  },
  {
    category: "Testing & Quality",
    items: [
      { name: "Jest" },
      { name: "React Testing Library" },
      { name: "Playwright" },
      { name: "MSW" },
      { name: "ESLint" },
      { name: "WCAG 2.2 AA" },
    ],
  },
  {
    category: "Leadership",
    muted: true,
    items: [
      { name: "Release Ownership" },
      { name: "Code Review" },
      { name: "Cross-Team Collaboration" },
    ],
  },
];

// Grouped by company, newest first. Dates: "YYYY-MM", "present" or "TBD".
// Roles inside a company are newest first.
// Hero typewriter and About text. Phrases: short, one idea each.
const profile = {
  phrases: [
    "I build design systems at scale",
    "I catch breaking changes pre-merge",
    "I ship migrations nobody notices",
    "I put AI agents on CI duty",
    "I make accessibility the default",
  ],
  phrasesSr:
    "Software engineer who builds design systems, catches breaking changes before merge, ships seamless migrations, puts AI agents on CI duty and makes accessibility the default.",
  about: [
    "I build the foundations other engineers ship on: design systems, build pipelines and release tooling used across an entire enterprise product suite.",
    "My focus is making quality automatic. Contract gates that catch breaking changes before merge, migrations consumers never notice, releases that actually ship, and AI agents that take CI failures and lint debt off the team's plate.",
    "Accessibility is part of done, not a follow-up, and I leave every codebase easier to change than I found it.",
  ],
};

const experiences = [
  // TODO(ashish): confirm Salesforce title and start date, and the Informatica end date.
  {
    company: "Salesforce",
    logo: salesforce,
    logoBg: "#ffffff",
    roles: [
      {
        title: "TBD",
        start: "TBD",
        end: "TBD",
        impact: [
          { value: "0 → 100%", label: "API breaks caught before merge" },
          { value: "−92%", label: "CI failure detection time" },
          { value: "99.96%", label: "fewer test-lint violations" },
          { value: "235 PRs", label: "top 5 of ~20 contributors" },
        ],
        points: [
          "Built a zero-maintenance TypeScript API-surface gate that blocks public-contract changes on every PR, taking pre-merge detection of type regressions from **0% to 100%**. It closed the gap that let **30+** API-touching PRs merge unchecked and ended the consumer-report → hotfix → patch-release loop.",
          "Re-platformed the build of a design system used across the entire IDMC product suite from Pika to **Rollup 4** with **zero breaking changes**: every release still ships ESM, CJS, UMD and type declarations. Moved its playground from webpack to **Vite** with a custom Stylus theme-compiler plugin for live theme reloading.",
          "Built an agentic engineering toolkit: an autonomous CI failure-response agent that watches 4 repos and spawns fix workflows, cutting failure detection from **60 to 5 min (92%)**, plus lint-triage skills, worktree pools for parallel agents and a pre-push gate.",
          "Led an AI-accelerated code-quality programme: agent skills I wrote cut test-lint violations by **99.96% (2,506 → 1)** across 15 core components, clearing **46%** of the repo-wide backlog, and I re-enabled **29** type-safety and testing rules in the IDMC application framework.",
          "Revived a semantic-release pipeline that had shipped nothing for **52 months**: rebuilt tokens, rulesets and branch protection, then delivered **6 releases** in one month through dev → alpha → beta → stable.",
          "Modernised the toolchain and supply chain across 3 repos: an MSW v0 → v2 migration over **80 files** that resolved **13 vulnerabilities** (2 critical), semantic-release 18 → 25, Vite 8 compatibility, 92% of deprecated keyboard APIs removed, and Playwright visual regression for 4 complex components. Root-caused a silent TLS / Service Worker failure that left the app blank in every fresh session.",
          "Delivered **10.7%** of all accessibility fixes in the design system among ~20 engineers (WCAG 2.2 AA: ARIA semantics, focus management, live regions, contrast) and solved complex drag-and-drop and nested-overlay bugs.",
          "Owned major release merges and emergency backports across 3 repos: **235 PRs** across **9 repositories**, top 5 of ~20 contributors.",
        ],
        tech: ["TypeScript", "Rollup", "Vite", "Stylus", "GitHub Actions", "semantic-release", "MSW", "Playwright", "AI agents", "WCAG 2.2 AA"],
      },
    ],
  },
  {
    company: "Informatica",
    logo: infa,
    logoBg: "#383E56",
    roles: [
      {
        title: "Software Engineer",
        start: "2024-06",
        end: "TBD",
        impact: [
          { value: "60+", label: "complex UI defects resolved" },
          { value: "132 files", label: "in one visual regression suite" },
        ],
        points: [
          "Shipped features and resolved **60+** complex UI defects in Informatica's design system, Droplets.",
          "Owned testing end to end across unit, visual and accessibility layers: Jest / React Testing Library suites for complex components (text filter, date-time picker, link select), Playwright visual regression across every theme variant including a **132-file** filter-group suite, and automated Evinced accessibility checks in unit tests. Stabilised flaky visual tests so baselines run reliably in Docker-based CI.",
          "Contributed to the proof of concept that moved design-system docs to live Storybook MDX stories: an **80-line** static docs page became a single embed, so docs live next to the code and can't drift from what ships.",
        ],
        tech: ["Jest", "React Testing Library", "Playwright", "Evinced", "Storybook", "Web Components", "Docker"],
      },
    ],
  },
  {
    company: "Paytm",
    logo: paytm,
    logoBg: "#E6DEDD",
    roles: [
      {
        title: "Software Engineer",
        start: "2022-07",
        end: "2024-05",
        points: [
          "Working on NAGAD Wallet project",
          "Built complex modules like USER TYPE, Cashback Reversal, Limit Heads, Onboarding logic and components",
          "Wrote validations with all the edge cases",
          "Wrote readable, reusable code",
          "Built common components that are used throughout the application",
        ],
        tech: ["React", "TypeScript", "Material UI", "Redux", "React Hook Form"],
      },
      {
        title: "Software Engineer Intern",
        start: "2022-04",
        end: "2022-07",
        points: ["Worked with BO team on NAGAD Wallet Project"],
        tech: ["React", "TypeScript", "Redux"],
      },
    ],
  },
  {
    company: "JWilliamson.INC",
    logo: jwilliamson,
    logoBg: "#E6DEDD",
    earlier: true,
    roles: [
      {
        title: "Web Development Intern",
        start: "2021-03",
        end: "2021-07",
        points: [
          "UI development with React.js and Ant Design",
          "Twitch extension development with React.js, Node.js, Express.js, Twitch Developer Rig and Ngrok",
          "Built Discord bots in Python",
          "Worked with AWS",
          "Got familiar with Docker, Kubernetes architecture and workflow",
        ],
        tech: ["React", "Ant Design", "Node.js", "Express", "Python", "AWS"],
      },
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

// Generated daily by scripts/fetch-open-source.mjs from src/config/openSource.js.
const openSource = openSourceData.contributions;
const openSourceOrgs = openSourceData.orgs;

// Facts verified 2026-12-16 against each repo, its package.json and npm.
const projects = [
  {
    name: "loosequad",
    kind: "npm package",
    description: "A loose quadtree for moving objects: O(1) moves, iterative traversal, zero dependencies.",
    image: loosequadImg,
    liveUrl: "https://ashishsingh2601.github.io/loosequad/",
    codeUrl: "https://github.com/ashishsingh2601/loosequad",
    npmUrl: "https://www.npmjs.com/package/loosequad",
    // Fallback until the live total from npm arrives (or if npm is unreachable).
    stat: "590+ npm downloads",
    npmDownloads: { package: "loosequad", since: "2026-12-04" },
    highlights: ["Spatial indexing", "O(1) moves", "Benchmarked vs d3-quadtree", "Zero dependencies"],
    tech: ["TypeScript", "Vitest", "tsup", "Biome"],
  },
  {
    name: "ClearConnect",
    kind: "Real-time app",
    description: "Free 1:1 video calls. Share a link, talk face to face.",
    image: clearconnectImg,
    liveUrl: "https://clearconnect.netlify.app",
    codeUrl: "https://github.com/ashishsingh2601/ClearConnect",
    highlights: ["Peer-to-peer WebRTC video", "Socket.IO signaling", "STUN/TURN NAT traversal", "Installable PWA", "Web push notifications"],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Socket.IO", "WebRTC"],
  },
  {
    name: "Foodify",
    kind: "Full-stack app",
    description: "Food delivery app: find restaurants by city, order and pay online.",
    image: foodifyImg,
    liveUrl: "https://foodify-frontend-048b.onrender.com",
    codeUrl: "https://github.com/ashishsingh2601/foodify",
    highlights: ["Stripe payments", "Auth0 authentication", "MongoDB", "Cloudinary image uploads", "Dark mode"],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Query", "Node.js", "Express", "MongoDB", "Stripe", "Auth0"],
  },
];

export { profile, skills, experiences, testimonials, openSource, openSourceOrgs, projects };
