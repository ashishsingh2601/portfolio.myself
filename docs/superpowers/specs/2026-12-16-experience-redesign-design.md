# Professional Experience redesign — short design

Date: 2026-12-16 · Branch: `feature/portfolio-revamp` (local only)

**Intent:** scannable, résumé-style experience section that still feels alive;
design only (real bullets come from Ashish later).

**Chosen (B + interactivity), agreed with Ashish:** left-aligned list grouped by
company, full width; scroll-progress rail with dots that light up; hover-reactive
logo tiles; current/most recent role expanded, older roles collapsible; pulsing
"Current" badge (only when a role's end is "present"); auto durations; "Intern →
Full-time" tag when derived from titles; tech chips; staggered fade-in. Respects
prefers-reduced-motion; expand/collapse keyboard + screen-reader accessible.
Replaces react-vertical-timeline-component (dependency removed).

**Rejected:** A — refine existing alternating timeline (zigzag scanning, half width).

**Data:** `experiences` becomes company groups `{ company, logo, logoBg, earlier?,
roles: [{ title, start: "YYYY-MM"|"TBD", end: "YYYY-MM"|"present"|"TBD", points,
tech }] }`. Tech chips only from facts already in the data (old "Tech Used" bullets
and named tools); none invented. Obvious typos fixed (Extention, resusable, Build→Built).
Salesforce stays TBD (no "Current" badge until dates are confirmed).

**Helpers (`src/utils/experience.js`):** `formatRange`, `duration`, `companyRange`,
`progressionLabel` — unit tested.
