# Open Source Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use `- [ ]`.

**Goal:** Add an "Open Source Contributions" section before Projects.
**Architecture:** data in `src/constants/index.js` (`openSource`), presentational
component `src/components/OpenSource.jsx` wrapped in `SectionWrapper(…, "open-source")`.
**Spec:** `docs/superpowers/specs/2026-12-16-open-source-section-design.md`

## Global Constraints
- Copy and facts exactly as in the spec's Entries; no "fixed by me" wording for #5580.
- Local branch only; no push.

## Review Focus
1. Phones (≤375px): cards don't overflow (long repo names, long titles).
2. Links open in a new tab with `rel="noreferrer"`.

### Task 1: Data + section
**Files:** Modify `src/constants/index.js`, `src/components/index.js`, `src/App.jsx`;
Create `src/components/OpenSource.jsx`, `src/constants/openSource.test.js`.
**Produces:** `openSource: Array<{ type: "pr"|"issue", repo, repoUrl, stars, title,
number, url, status: "Open"|"Merged"|"Fixed upstream", date, note? , relatedUrl? }>`.

- [ ] Step 1: failing test — exactly 3 entries; types `["pr","pr","issue"]`;
  repos `apache/airflow`, `Hacker0x01/react-datepicker` ×2; numbers 78870, 6346, 5580;
  statuses `Open`, `Open`, `Fixed upstream`; every `url` starts with
  `https://github.com/<repo>/`; issue note mentions `#6056`; no entry dated before 2025.
- [ ] Step 2: `npm test` → FAIL.
- [ ] Step 3: add `openSource` data.
- [ ] Step 4: `npm test` → PASS.
- [ ] Step 5: `OpenSource.jsx` — sub "Giving back", head "Open Source."; groups
  "Pull requests", "Issues & proposed fixes"; card: repo + stars, status badge,
  title, meta line, external link; `grid md:grid-cols-2 gap-6`; `break-words`.
  Insert `<OpenSource />` between `<Tech />` and `<Works />` in `App.jsx`.
- [ ] Step 6: build + verify:dist; screenshots 375/768/1280; overflow check = 0.
- [ ] Step 7: commit `feat: open source contributions section`.
