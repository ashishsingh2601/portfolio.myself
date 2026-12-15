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
  threadIt,
  golang,
  clearConnect,
  infa,
  salesforce,
  xSvg,
  mediumSvg,
  linkedInSvg,
  githubSvg,
  instagramSvg,
} from "../assets";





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
const experiences = [
  // TODO(ashish): Salesforce title, dates, highlights and tech.
  {
    company: "Salesforce",
    logo: salesforce,
    logoBg: "#ffffff",
    roles: [{ title: "TBD", start: "TBD", end: "TBD", points: ["TBD"], tech: [] }],
  },
  // TODO(ashish): Informatica end date, more highlights and tech.
  {
    company: "Informatica",
    logo: infa,
    logoBg: "#383E56",
    roles: [
      {
        title: "Software Engineer",
        start: "2024-06",
        end: "TBD",
        points: ["Contributing to Informatica's Design System 'Droplets'"],
        tech: ["Design Systems"],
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

// Curated open-source work. Stars and statuses are snapshots (2026-12-16); update by hand.
const openSource = [
  {
    type: "pr",
    repo: "apache/airflow",
    repoUrl: "https://github.com/apache/airflow",
    stars: "48k",
    title: "Keep polling trigger data after a network or server error",
    number: 78870,
    url: "https://github.com/apache/airflow/pull/78870",
    status: "Open",
    date: "Dec 2026",
  },
  {
    type: "pr",
    repo: "Hacker0x01/react-datepicker",
    repoUrl: "https://github.com/Hacker0x01/react-datepicker",
    stars: "8.4k",
    title: "fix: keep datepicker popper inside the viewport on narrow screens",
    number: 6346,
    url: "https://github.com/Hacker0x01/react-datepicker/pull/6346",
    status: "Open",
    date: "Dec 2026",
    note: "Fixes the bug I reported in #6341.",
    relatedUrl: "https://github.com/Hacker0x01/react-datepicker/issues/6341",
  },
  {
    type: "issue",
    repo: "Hacker0x01/react-datepicker",
    repoUrl: "https://github.com/Hacker0x01/react-datepicker",
    stars: "8.4k",
    title: "A11y props (aria-describedby etc.) were undefined in customInput",
    number: 5580,
    url: "https://github.com/Hacker0x01/react-datepicker/issues/5580",
    status: "Fixed upstream",
    date: "Apr 2025",
    note: "Reported the bug and proposed the fix in the thread; shipped in maintainer PR #6056 (Nov 2025).",
    relatedUrl: "https://github.com/Hacker0x01/react-datepicker/pull/6056",
  },
];

const projects = [
  {
    name: "ThreadIt",
    description:
      "Reddit clone built with communities in mind, used modern technologies and libraries to make ThreadIt.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "next.js",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "shadcn-ui",
        color: "green-text-gradient",
      },
      {
        name: "tanStack-query",
        color: "pink-text-gradient",
      },
      {
        name: "prisma",
        color: "blue-text-gradient",
      },
      {
        name: "oAuth2.0",
        color: "pink-text-gradient",
      },
    ],
    image: threadIt,
    source_code_link: "https://github.com/ashishsingh2601/ThreadIt",
    live_project_link: "https://thread-it-rust.vercel.app/"
  },
  {
    name: "ClearConnect",
    description:
      "Real-time video chat application build for seamless communication from anywhere round the globe.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "node.js",
        color: "green-text-gradient",
      },
      {
        name: "MUI",
        color: "pink-text-gradient",
      },
      {
        name: "WebRTC",
        color: "green-text-gradient",
      },
      {
        name: "Socket.IO",
        color: "pink-text-gradient",
      },
      {
        name: "Peer.js",
        color: "blue-text-gradient",
      },
    ],
    image: clearConnect,
    source_code_link: "https://github.com/ashishsingh2601/ClearConnect",
    live_project_link: "https://clearconnect.netlify.app/"
  },
  // {
  //   name: "Job IT",
  //   description:
  //     "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
  //   tags: [
  //     {
  //       name: "react",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "restapi",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "scss",
  //       color: "pink-text-gradient",
  //     },
  //   ],
  //   image: jobit,
  //   source_code_link: "https://github.com/",
  // },
  // {
  //   name: "Trip Guide",
  //   description:
  //     "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
  //   tags: [
  //     {
  //       name: "nextjs",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "supabase",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "css",
  //       color: "pink-text-gradient",
  //     },
  //   ],
  //   image: tripguide,
  //   source_code_link: "https://github.com/",
  // },
];

export { skills, experiences, testimonials, openSource, projects };
