# Technical Skills section — short design

Date: 2026-12-16 · Branch: `feature/portfolio-revamp` (local only)

**Intent:** show Ashish's full skill set (7 categories, ~40 items, most without
logos) in a form recruiters and senior engineers can scan.

**Chosen (Approach A):** grouped category cards with skill chips; logo on chips
that have an existing asset. Replaces the 14 3D icon balls (each a WebGL canvas;
with Earth + Stars the page hit Chrome's 16-context limit).

**Rejected:** B — 6–8 balls + cards (heavy on phones, duplicates skills);
C — category tabs (hides most skills from skimmers).

**Content (verbatim from Ashish, 2026-12-16), display order:**
1. Languages: TypeScript, JavaScript, Go, Python, C++, Shell / Bash, HTML / CSS
2. AI Engineering: Claude Code, Agentic Workflows, Multi-Agent Orchestration, Custom Agent Skills, MCP
3. Frontend: React, GraphQL, Design Systems, Design Tokens, Storybook, Stylus
4. Backend: Node.js, REST APIs, WebSockets, Kafka, PostgreSQL, MongoDB
5. Build & CI/CD: Rollup, Vite, webpack, GitHub Actions, Docker, semantic-release, Monorepos
6. Testing & Quality: Jest, React Testing Library, Playwright, MSW, ESLint, WCAG 2.2 AA
7. Leadership: Release Ownership, Code Review, Cross-Team Collaboration (quieter style)

AI Engineering is placed second as the strongest current differentiator (Claude's call).

**Layout:** heading "Technical Skills."; grid 1 col → `md` 2 → `lg` 3.
**Data:** `skills` array in `src/constants/index.js`; `technologies` and the
BallCanvas component removed (no longer used).
