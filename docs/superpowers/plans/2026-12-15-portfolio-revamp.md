# Portfolio Revamp (Skeleton Pass) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move deployment to GitHub Actions → GitHub Pages, fix the content/structure items Ashish listed, make the contact form robust, and give the hero a two-column layout, all mobile-first.

**Architecture:** Same single-page React + Vite + Tailwind app. Pure logic (contact validation/config, experience data) gets unit tests with Vitest; layout is verified with headless-Chrome screenshots at 375 / 768 / 1280 px; the production build is verified by a small script that checks every built URL carries the Pages base path.

**Tech Stack:** React 18, Vite 4, Tailwind 3, framer-motion, @emailjs/browser 3, three.js; new dev dep: `vitest@^0.34` (last line compatible with Vite 4).

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-revamp-design.md`

## Global Constraints

- Work only on local branch `feature/portfolio-revamp`; never push.
- Production base path: `/portfolio.myself/`; dev base: `/`.
- Secrets/env names exactly: `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
- Contact recipient: the address in the spec (Goal 5), defined once as `CONTACT_EMAIL` in `src/utils/contact.js`; everything else imports it.
- CI Node version: 20.
- Never invent roles, dates, achievements; placeholders are literally `TBD` and carry `// TODO(ashish):`.
- Nothing from `stash@{0}` except: Informatica entry, `src/assets/company/infa.png`, Paytm SE date `July 2022 - May 2024`.
- Keep dark theme and existing palette (`tailwind.config.cjs` colors).
- No `.env` committed; `.env.example` only.

## Review Focus

1. **Asset URLs under the sub-path** (favicon `/logo.svg`, `url('/src/assets/herobg.png')`, `./planet/scene.gltf`, resume PDF) must all resolve under `/portfolio.myself/`. Pinned by `scripts/verify-dist.mjs` (Task 1) + preview fetch of the GLTF.
2. **Narrow phones (≤375px)**: no horizontal scroll; navbar icons + menu fit. Pinned by Task 4 Step 6.
3. **Empty/whitespace fields or malformed email** → inline error, no send. Pinned by `validateContactForm` tests (Task 2).
4. **Missing EmailJS env keys** → visible "not configured, email me directly" message, not a silent failure. Pinned by `getEmailConfig` tests (Task 2).
5. **Double-submit while sending** → button disabled. Pinned by Task 2 Step 7.

---

## File Map

| File | Responsibility |
|---|---|
| `vite.config.js` | base path per command; vitest config |
| `.github/workflows/deploy.yml` | build on PR/push; deploy Pages on `main` |
| `scripts/verify-dist.mjs` | assert built HTML/CSS URLs use base |
| `src/utils/contact.js` (new) | `CONTACT_EMAIL`, `validateContactForm`, `getEmailConfig`, `buildTemplateParams` |
| `src/utils/contact.test.js` (new) | unit tests for the above |
| `src/components/Contact.jsx` | form UI, inline status, direct-email fallback |
| `src/constants/index.js` | experiences data; `services` removed |
| `src/constants/experiences.test.js` (new) | order/placeholder tests |
| `src/assets/company/salesforce.svg`, `infa.png` | logos |
| `src/assets/socialIcons/x.svg` (replaces `twitter.svg`) | X icon |
| `src/components/{About,Experience,Hero,Navbar}.jsx` | structure/layout |
| `src/assets/avatar-placeholder.svg` (new) | hero photo placeholder |
| `README.md`, `.env.example` | deploy + EmailJS setup docs |

---

### Task 1: Test tooling, Pages base path, CI/CD workflow

**Files:**
- Modify: `package.json`, `vite.config.js`, `src/components/Navbar.jsx` (resume link), `README.md`
- Create: `.github/workflows/deploy.yml`, `scripts/verify-dist.mjs`

**Interfaces:**
- Produces: `npm test` (vitest run), `npm run verify:dist` (exit 0 / 1), `import.meta.env.BASE_URL` for `public/` paths.

- [ ] **Step 1:** `npm i -D vitest@^0.34.6`; scripts `"test": "vitest run"`, `"verify:dist": "node scripts/verify-dist.mjs"`.
- [ ] **Step 2: Write `scripts/verify-dist.mjs`**: reads `dist/index.html` and every `dist/assets/*.css`; collects `src=`/`href=` attribute values and CSS `url(...)` values starting with `/`; exits 1 listing any not starting with `/portfolio.myself/`; exits 1 if `dist/index.html` is missing.
- [ ] **Step 3:** `npx vite build && npm run verify:dist` → expected FAIL listing `/assets/...` (base not set yet).
- [ ] **Step 4: Set base**: `defineConfig(({ command }) => ({ base: command === 'build' ? '/portfolio.myself/' : '/', plugins: [react()], test: { environment: 'node' } }))`. Navbar resume: replace react-router `Link to={ashishResume}` with plain `<a href={ashishResume} download="AshishSingh_Resume" target="_blank" rel="noreferrer">`. Public-folder paths like `./planet/scene.gltf` → `${import.meta.env.BASE_URL}planet/scene.gltf`.
- [ ] **Step 5:** build + `verify:dist` → PASS. `npx vite preview --port 4173`; curl `/portfolio.myself/`, `/portfolio.myself/logo.svg`, `/portfolio.myself/planet/scene.gltf` → all `200`.
- [ ] **Step 6: `.github/workflows/deploy.yml`**: triggers `push` (main), `pull_request`, `workflow_dispatch`. Permissions `contents: read`, `pages: write`, `id-token: write`; `concurrency: { group: pages, cancel-in-progress: false }`. Job `build`: ubuntu-latest, `actions/checkout@v4`, `actions/setup-node@v4` (node 20, cache npm), `npm ci`, `npm test`, `npm run build` with the three `VITE_EMAILJS_*` secrets as env, `npm run verify:dist`; on non-PR events `actions/configure-pages@v5` + `actions/upload-pages-artifact@v3` (`path: dist`). Job `deploy`: `needs: build`, `if: github.event_name != 'pull_request' && github.ref == 'refs/heads/main'`, `environment: { name: github-pages, url: ${{ steps.deployment.outputs.page_url }} }`, `actions/deploy-pages@v4` with `id: deployment`.
- [ ] **Step 7:** Validate YAML: `ruby -ryaml -e 'YAML.load_file(".github/workflows/deploy.yml")'` → no error; review keys against the action docs.
- [ ] **Step 8: README**: replace template text with project blurb, scripts, Deployment section (Pages source = GitHub Actions, secrets, Vercel disconnect).
- [ ] **Step 9: Commit**: `ci: deploy to GitHub Pages via Actions; add vitest and dist path check`.

### Task 2: Contact form logic + UI

**Files:**
- Create: `src/utils/contact.js`, `src/utils/contact.test.js`, `.env.example`
- Modify: `src/components/Contact.jsx`, `README.md` (EmailJS setup)

**Interfaces:**
- Produces:
  - `CONTACT_EMAIL: string` (the spec's recipient address)
  - `validateContactForm({name, email, message}) -> { valid: boolean, errors: { name?, email?, message? } }`
  - `getEmailConfig(env) -> { configured: true, serviceId, templateId, publicKey } | { configured: false, missing: string[] }`
  - `buildTemplateParams({name, email, message}) -> { from_name, from_email, message, reply_to, to_name: "Ashish Singh", to_email: CONTACT_EMAIL }` (trimmed)

- [ ] **Step 1: Failing tests** in `src/utils/contact.test.js`:
  - all-empty → `valid === false`, error keys `name`, `email`, `message` present.
  - name `'   '` → `errors.name`.
  - `'not-an-email'` → `errors.email`; `'a@b.co'` → no email error.
  - message < 10 chars after trim → `errors.message`.
  - valid input → `{ valid: true, errors: {} }`.
  - `getEmailConfig({})` → `{ configured: false, missing: ['VITE_EMAILJS_SERVICE_ID','VITE_EMAILJS_TEMPLATE_ID','VITE_EMAILJS_PUBLIC_KEY'] }`.
  - all three set to `'s'`,`'t'`,`'p'` → `{ configured: true, serviceId: 's', templateId: 't', publicKey: 'p' }`.
  - `buildTemplateParams({ name: ' Jo ', email: 'jo@x.io', message: ' hi there friend ' })` → `to_email === CONTACT_EMAIL`, `from_name === 'Jo'`, `reply_to === 'jo@x.io'`, `message === 'hi there friend'`.
  - `CONTACT_EMAIL` matches the spec's address (test compares to a string literal).
- [ ] **Step 2:** `npm test` → FAIL (module missing).
- [ ] **Step 3:** Implement per Interfaces; email regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Rewire `Contact.jsx`**: `status: 'idle'|'sending'|'sent'|'error'|'unconfigured'` + `errors`. Submit: validate → field errors under inputs (`role="alert"`); not configured → `unconfigured`; else `emailjs.send(serviceId, templateId, buildTemplateParams(form), publicKey)`. Status line `aria-live="polite"`: sent → "Thanks! Your message is on its way. I'll get back to you soon."; error/unconfigured → "Couldn't send right now. Email me directly at {CONTACT_EMAIL}." as a link. Button disabled + "Sending…" while sending; no `alert()`. A permanent "Prefer email?" direct link under the form. Placeholders fixed ("Your email address"); `autoComplete` attrs; labels tied to inputs.
- [ ] **Step 6:** `.env.example` (three empty keys). README "Contact form (EmailJS)" section = spec to-do #3 steps.
- [ ] **Step 7: Manual check** (`npm run dev`, no `.env`): empty submit → field errors; valid submit → "Couldn't send…" message; button never stuck.
- [ ] **Step 8: Commit**: `feat(contact): inline validation and status, direct-email fallback, new recipient`.

### Task 3: Content structure: experience, About, X icon

**Files:**
- Modify: `src/constants/index.js`, `src/assets/index.js`, `src/components/{About,Experience,Navbar}.jsx`
- Create: `src/constants/experiences.test.js`, `src/assets/company/salesforce.svg`, `src/assets/socialIcons/x.svg`
- Restore: `src/assets/company/infa.png` via `git checkout stash@{0}^3 -- src/assets/company/infa.png` (untracked files live in the stash's third parent)
- Delete: `src/assets/socialIcons/twitter.svg`

**Interfaces:**
- Produces: `experiences` (shape unchanged: `title, company_name, icon, iconBg, date, points`); `xSvg` export replaces `twitterSvg`; `navLinks` ids unchanged.

- [ ] **Step 1: Failing test** `src/constants/experiences.test.js`:
  - company order `['Salesforce','Informatica','Paytm','Paytm','JWilliamson.INC']`.
  - Salesforce `title === 'TBD'`, `date === 'TBD'`.
  - Informatica `title === 'Software Engineer'`, `date === 'June 2024 - TBD'`, points include `"Contributing to Informatica's Design System 'Droplets'"`.
  - Paytm SE `date === 'July 2022 - May 2024'`.
  - no date contains `'Present'`.
  - constants module has no `services` export.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Update data; Salesforce single point `'TBD'`; `// TODO(ashish):` on Salesforce + Informatica; remove `services` and unused `jobit`/`tripguide` imports in constants (asset files stay).
- [ ] **Step 4: Logos**: restore `infa.png`; download Salesforce logo SVG from Wikimedia Commons (`File:Salesforce.com_logo.svg`), confirm it is a real SVG; export `infa`, `salesforce`; Salesforce `iconBg: '#ffffff'`.
- [ ] **Step 5:** `npm test` → PASS.
- [ ] **Step 6:** Experience heading → "Professional Experience".
- [ ] **Step 7:** About: remove `ServiceCard`, grid, `Tilt`/`services` imports; keep paragraph.
- [ ] **Step 8: X icon** `x.svg`: `viewBox="0 0 24 24"`, `fill="#fff"`, path `M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z`. Navbar link `https://x.com/echtcipher`, `alt="X"`.
- [ ] **Step 9:** `npm run build` passes; `grep -rn twitterSvg src` → empty.
- [ ] **Step 10: Commit**: `feat(content): professional experience with Salesforce/Informatica placeholders, X icon, About without cards`.

### Task 4: Hero two-column layout, navbar mobile, responsive polish

**Files:**
- Modify: `src/components/Hero.jsx`, `src/components/Navbar.jsx`, `src/assets/index.js`, `src/styles.js`; other sections only where overflow is found
- Create: `src/assets/avatar-placeholder.svg`; screenshot helper script in the session scratchpad (not the repo)

**Interfaces:**
- Consumes: `xSvg` (Task 3), resume `<a>` (Task 1).
- Produces: `heroImage` export (placeholder; Ashish swaps the file later).

- [ ] **Step 1:** Screenshot helper: headless Chrome (`--headless=new --hide-scrollbars --virtual-time-budget=5000 --window-size=W,H --screenshot=…`) at 375x812, 768x1024, 1280x800.
- [ ] **Step 2:** Baseline screenshots of the current dev site; list real issues observed.
- [ ] **Step 3: Hero**: `grid md:grid-cols-[1.2fr_1fr] items-center min-h-screen`, top padding clears fixed navbar. Left: accent line (hidden below `md`), name heading, TypeAnimation without inline `fontSize: '2em'` (responsive classes instead), fixed min-height wrapper to stop layout shift. Right: circular frame `w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 rounded-full` with gradient ring (`green-pink-gradient p-1`), `<img alt="Ashish Singh" class="rounded-full object-cover w-full h-full">`. Below `md`: one column, photo first, centered text. Scroll indicator hidden on short/mobile viewports.
- [ ] **Step 4:** Placeholder avatar SVG: neutral silhouette on `#151030`, no text.
- [ ] **Step 5: Navbar**: icons `w-6 h-6 sm:w-7 sm:h-7` with `p-2` links (≥40px tap target), `aria-label`, `target="_blank" rel="noreferrer"`; remove `<button><a>` nesting and `xlink:href`; Resume in mobile menu; `key` on every list item; menu closes on tap.
- [ ] **Step 6: Responsive pass**: screenshots at 3 widths; fix horizontal overflow (no right-edge cut-off at 375), oversized headings, timeline and Contact Earth height on mobile.
- [ ] **Step 7:** `npm test`, `npm run build && npm run verify:dist`, after-screenshots compared to baseline.
- [ ] **Step 8: Commit**: `feat(hero): two-column layout with circular photo frame; mobile navbar and responsive fixes`.

### Task 5: Final verification & self-review loop

- [ ] **Step 1:** `rm -rf dist && npm ci && npm test && npm run build && npm run verify:dist` → all pass.
- [ ] **Step 2:** `vite preview` at `/portfolio.myself/`; screenshots at 3 widths; contact unconfigured path visible.
- [ ] **Step 3:** Tick spec Goals 1–8 against `git diff main...HEAD --stat`; fix gaps.
- [ ] **Step 4:** `git stash list` still shows the set-aside stash; `git status -sb` shows no upstream (not pushed).
