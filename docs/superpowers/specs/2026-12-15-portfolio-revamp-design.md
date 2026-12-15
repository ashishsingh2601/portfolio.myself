# Portfolio revamp: skeleton pass — design

Date: 2026-12-15 · Branch: `feature/portfolio-revamp` (local only, not pushed)

## Intent

Ashish's portfolio (React + Vite + Tailwind + three.js, started from the JS Mastery
3D template) should read like a senior/staff engineer's site, work well on phones,
and deploy reliably. This pass is the **skeleton**: structure, layout, deployment
and plumbing. Ashish will supply his photo, Salesforce/Informatica role details and
other copy afterwards; until then those spots hold clearly marked placeholders.

## Goals

1. **CI/CD on GitHub Actions → GitHub Pages**, replacing Vercel.
   - On every pull request and push to `main`: `npm ci` + `npm run build`.
   - On push to `main` only: deploy `dist/` to GitHub Pages
     (`https://ashishsingh2601.github.io/portfolio.myself/`).
   - Uses the official `actions/configure-pages`, `actions/upload-pages-artifact`,
     `actions/deploy-pages` flow (Pages source = "GitHub Actions").
   - Vite `base` set to `/portfolio.myself/` for production builds so assets, the
     favicon, the 3D models in `public/` and the hero background load under the
     sub-path. Dev server keeps `/`.
   - EmailJS keys come from repository secrets `VITE_EMAILJS_SERVICE_ID`,
     `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, passed as env to the
     build step.
2. **Navbar social icons:** Twitter bird → X logo (same link,
   `https://twitter.com/echtcipher`, rewritten to `https://x.com/echtcipher`).
3. **About:** remove the service cards (and the now-unused `services` data and
   `react-tilt` usage there). Keep the intro paragraph.
4. **Experience:** heading "Work Experience" → "Professional Experience".
   Timeline order, newest first: **Salesforce** (placeholder), **Informatica**,
   Paytm (Software Engineer), Paytm (Intern), JWilliamson.INC (Intern).
   - Informatica entry and logo (`infa.png`) are taken from the set-aside stash
     (only that data; nothing else from the stash). Its date becomes
     "June 2024 – TBD" since Salesforce follows it.
   - Paytm Software Engineer date corrected to "July 2022 – May 2024" (from stash).
   - Salesforce: title "TBD", dates "TBD", one placeholder bullet, Salesforce logo
     saved as a local asset.
   - All placeholders marked with a `// TODO(ashish):` comment in constants.
5. **Contact (EmailJS kept):**
   - Recipient becomes **iashishishere@gmail.com** (`to_email` param). The EmailJS
     template's "To Email" must be `{{to_email}}` or that address — documented,
     since it lives in the EmailJS dashboard, not the code.
   - Replace `alert()` with an inline status message (sending / sent / failed).
   - Required fields + basic validation; button disabled while sending.
   - If the env keys are missing (e.g. local dev without `.env`), show a clear
     message instead of a silent failure.
   - Fallback `mailto:iashishishere@gmail.com` link shown with the form.
   - `.env.example` added listing the three variables.
6. **Hero: two-column layout.** Left: name + typewriter effect. Right: circular
   photo frame (placeholder avatar until the photo arrives). Below `md`, stacks to
   one column (photo above name), centered. Fills the current empty right side.
7. **Responsive + polish:** verify every section at ~375px, ~768px, ~1280px;
   fix overflow, font scaling (the typewriter currently uses an inline `2em` that
   overrides the responsive classes), tap targets in the navbar, mobile menu
   includes Resume. Tighten spacing/typography for a cleaner, more senior feel
   without changing the overall dark theme.
8. **Docs:** README section on deployment, secrets, and the Vercel disconnect.

## Non-goals

- New visual identity / full redesign (possible later pass — option B).
- Filling in real Salesforce/Informatica details, photo, or new copy.
- Deleting old Vercel deployment records or touching the Vercel dashboard.
- Pushing the branch, opening a PR, or merging.
- Using anything else from the set-aside stash (template cleanup, the bogus
  "foodify" project, Earth canvas tweaks).

## Anti-goals (failure even if it "works")

- Inventing roles, dates, achievements, or metrics.
- A deploy that builds green but serves broken asset paths on the Pages sub-path.
- Mobile layout that overflows horizontally or hides navigation.
- Committing secrets.

## Constraints

- Local work on `feature/portfolio-revamp`; no push.
- Keep the existing stack; no framework migration.
- Node 20 in CI (LTS); local is Node 24 — build must pass on both.

## Approaches considered

- **A. Targeted edits on the existing site (chosen).** Same stack and theme;
  structural changes + polish. Lowest risk; real content drops in later.
- **B. Ground-up redesign.** Distinct look, ~3× effort, much of it redone once real
  content arrives. Deferred.
- **C. Migrate to Astro/Next.** Unneeded for a single static page.

Contact service: **EmailJS (chosen)** vs Formspree/Web3Forms (fewer keys but new
account and free-tier limits/branding).

## Verification

- `npm run build` passes; `vite preview` with the production base serves the site
  at `/portfolio.myself/` with no 404s for assets, models or favicon.
- Workflow YAML validated (actionlint if available, otherwise careful review).
- Manual check at the three widths above (browser screenshots).
- Contact form: missing-key path shows the message; with real keys (if Ashish
  provides a `.env`), a test email arrives at iashishishere@gmail.com.

## Left to the builder

Exact spacing/typography values, placeholder avatar style, X icon SVG source
(simple official-shape path), file structure of the workflow, commit granularity.

## Ashish's to-dos (outside the code)

1. Repo Settings → Pages → Source: "GitHub Actions".
2. Add the three EmailJS secrets in Settings → Secrets → Actions.
3. **New EmailJS account** (decided 2026-12-15; the old account's email is no
   longer used). Sign up with iashishishere@gmail.com, add an email service
   (Gmail), create a template whose "To Email" is iashishishere@gmail.com and
   whose body uses `{{from_name}}`, `{{from_email}}`, `{{message}}`; set
   "Reply To" to `{{from_email}}`. If you enable an allowed-domains list, include
   `ashishsingh2601.github.io` and `localhost`. Put the new Service ID, Template
   ID and Public Key in a local `.env` (for testing) and in the GitHub secrets.
   The README will carry these steps.
4. Vercel: disconnect the repo / delete both projects (`portfolio-myself-olmp`,
   `portfolio-myself-2vee-gn4n`).
