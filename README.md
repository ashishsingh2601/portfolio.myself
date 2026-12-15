# Ashish Singh — Portfolio

Personal portfolio site built with React, Vite, Tailwind CSS, framer-motion and three.js.

Live: https://ashishsingh2601.github.io/portfolio.myself/

## Local development

```bash
npm ci             # install exact dependency versions
npm run dev        # dev server at http://localhost:5173/
npm test           # unit tests (Vitest)
npm run build      # production build into dist/ (base path /portfolio.myself/)
npm run preview    # serve the production build at http://localhost:4173/portfolio.myself/
npm run verify:dist  # check every built asset URL uses the Pages base path
```

## Deployment (GitHub Actions → GitHub Pages)

`.github/workflows/deploy.yml` runs on every pull request and every push to `main`:

1. `npm ci`, `npm test`, `npm run build`, `npm run verify:dist`
2. On `main` only: uploads `dist/` and deploys it to GitHub Pages.

Pull requests are built and tested but never deployed.

### One-time setup

1. **Repo → Settings → Pages → Build and deployment → Source: "GitHub Actions".**
2. **Repo → Settings → Secrets and variables → Actions → New repository secret**, add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

   (See "Contact form" below. Without them the site still deploys; the contact form
   shows a "email me directly" fallback instead of sending.)

### Retiring Vercel

The site used to deploy on Vercel. Nothing in the code depends on it any more, but the
Vercel GitHub app keeps trying to build on every push until it is removed: in the Vercel
dashboard, delete (or disconnect Git from) the projects `portfolio-myself-olmp` and
`portfolio-myself-2vee-gn4n`.

## Open Source section (updates itself)

A daily CI run (04:23 UTC) fetches public PRs and issues authored by
`ashishsingh2601` since 2025-01-01 in repos the account doesn't own, plus the
organisations behind them and the account's **public** org memberships, and writes
`src/data/openSource.json`. It deploys only if that data changed. Pushes
and manual runs refresh it too.

- Change what's tracked, add curated notes, or list comment-thread
  contributions in `src/config/openSource.js`.
- Refresh the committed snapshot locally: `node scripts/fetch-open-source.mjs`
  (uses `gh auth token`).
- Private org memberships aren't visible to the API: list them in
  `MEMBER_ORGS`, or make them public (org page → People → your name →
  **Public**) and they're picked up automatically.
- GitHub pauses scheduled runs after 60 days with no commits; any push, or
  "Run workflow" in the Actions tab, resumes them.

## Contact form (EmailJS)

The form sends through [EmailJS](https://www.emailjs.com/) from the browser. Messages go
to the address in `CONTACT_EMAIL` (`src/utils/contact.js`). If the keys are missing or a
send fails, the form shows a direct email link instead.

### Setting up the EmailJS account

1. Sign up at emailjs.com with the inbox that should receive messages.
2. **Email Services → Add New Service → Gmail**, connect that inbox. Copy the **Service ID**.
3. **Email Templates → Create New Template**:
   - **To Email:** the receiving inbox (or `{{to_email}}`)
   - **Reply To:** `{{reply_to}}`
   - **Subject:** e.g. `Portfolio message from {{from_name}}`
   - **Body:** uses `{{from_name}}`, `{{from_email}}`, `{{message}}`

   Save and copy the **Template ID**.
4. **Account → General**: copy the **Public Key**.
5. Optional: **Account → Security → allowed domains**: add `ashishsingh2601.github.io`
   (and `localhost` for local testing). If this list is on and the domain is missing,
   every send is rejected.
6. Put the three values in:
   - a local `.env` (copy `.env.example`) to test with `npm run dev`
   - the three GitHub Actions secrets listed under Deployment.
