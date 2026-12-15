# Open Source section: automatic updates — design

## Intent
New open-source work should appear on the portfolio without hand edits:
PRs Ashish opens and issues Ashish reports, plus the organisations behind them,
the way the GitHub profile shows "@apache · @Hacker0x01" and the member orgs.

## Decisions (from the conversation)
- **What is tracked automatically:** public PRs and issues authored by
  `ashishsingh2601` in repos the account does not own, created on or after
  **2025-01-01** (drops the 2019–2021 student-era items Ashish asked to remove;
  the gap between May 2021 and April 2025 makes any cutoff in it equivalent).
- **Comment-only contributions:** manual list only (GitHub cannot tell a
  proposed fix from a "+1"). First entry: react-datepicker #5650, labelled
  "Investigated" (tested NVDA/VoiceOver, traced to Narrator, workarounds).
- **How it updates:** a daily scheduled GitHub Action, at build time, with the
  workflow's own token. It **deploys only when the rendered data changed**,
  so the Deployments tab gets an entry only on days with real news. Visitors
  never call GitHub.
- **Org pills (subtle):** "Contributed to" = organisations owning repos in
  the tracked list (auto). "Member of" = public org memberships (auto). The
  FOSSASIA and opntec memberships are currently **private**, so they are
  invisible to the API until they are made public.

## Approaches considered
1. Live in the browser (like the npm badge): instant, but 2+ GitHub searches
   per visit against a 10/min anonymous limit; office networks would see a
   stale list. Rejected.
2. **Daily build-time fetch, deploy on change (chosen).**
3. Daily job that commits data / opens PRs: reviewable, but bot noise in
   history and a manual merge per contribution. Rejected.

## Behaviour
- Status from GitHub: PR Open / Merged / Closed; issue Open / Closed.
- An issue Ashish reported that Ashish's own PR closes ("Fixes/Closes/Resolves #N" in
  the PR body) folds into that PR's card: "Fixes the bug I reported in #N."
- Manual overrides keyed by URL keep curated text (e.g. #5580 "Fixed
  upstream", credited to maintainer PR #6056).
- Stars are stored as displayed ("48k", "8.4k") so star drift alone does not
  trigger a deploy.
- Newest first within "Pull requests" and "Issues & investigations".
- Failure handling: on push/manual runs a failed fetch falls back to the
  committed snapshot (deploy proceeds); on the schedule a failed fetch skips
  the deploy and the run fails visibly.

## Builder's calls
- Data lives in `src/data/openSource.json` (committed snapshot; CI refreshes
  it before building; also published as `/open-source.json` for the
  change check). Config in `src/config/openSource.js`.
- Pure transforms in `scripts/open-source/build-data.mjs` (unit-tested);
  network I/O in `scripts/fetch-open-source.mjs`.
- Schedule 04:23 UTC daily (off the top of the hour, when Actions is busiest).
