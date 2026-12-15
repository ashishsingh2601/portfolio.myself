# Open Source Contributions section — short design

Date: 2026-12-16 · Branch: `feature/portfolio-revamp` (local only)

**Intent:** show Ashish's real open-source work to senior-level readers, including
contributions where he reported an issue and proposed the fix but someone else
merged the PR.

**Decided with Ashish:**
- Placement: new section immediately before Projects (after Skills).
- Curated data in code (not live GitHub API): issue-plus-proposed-fix can't be
  detected from the API; a hand-picked list reads better than a raw feed.
- Two groups: "Pull requests" and "Issues & proposed fixes".
- Student-era PRs (Hacktoberfest / college projects, 2019–2021) are **dropped**.
- No nav link (keep navbar short).

**Entries (verified via GitHub API on 2026-12-16):**
1. PR — apache/airflow #78870 "Keep polling trigger data after a network or server
   error", opened 2026-12-12, open.
2. PR — Hacker0x01/react-datepicker #6346 "fix: keep datepicker popper inside the
   viewport on narrow screens", opened 2026-12-07, open; fixes his issue #6341.
3. Issue — Hacker0x01/react-datepicker #5580 "A11y Props (aria-describedby etc.)
   yield undefined in customInput's element": reported 2025-04, proposed the fix in
   the thread 2025-06-27; closed by maintainer PR #6056 "Support standard HTML aria
   attribute names", merged 2025-11-26.

Star counts (airflow ≈48k, react-datepicker ≈8.4k) and "open" statuses are
snapshots; updated by hand.

**Approaches:** A curated (chosen) · B live GitHub API in browser (rate limits,
flicker, noisy) · C build-time fetch in CI (moving parts for a rarely changing list).

**Anti-goals:** overclaiming (never say he "fixed" #5580 or that the PR was his);
inventing stars/dates.

**Left to the builder:** card styling consistent with existing sections; one
column on phones, two from `md`.
