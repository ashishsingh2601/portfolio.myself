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
