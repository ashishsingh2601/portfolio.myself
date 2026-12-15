// What the Open Source section tracks. The daily CI job reads this, fetches
// from GitHub and writes src/data/openSource.json. Edit here, not the JSON.

export const GITHUB_USER = "ashishsingh2601";

// PRs and issues created before this are left out (student-era work).
export const SINCE = "2025-01-01";

// Organisations you're a member of. GitHub only shows memberships set to
// Public, so private ones are listed here (name and avatar are still fetched
// from GitHub). Public memberships are picked up automatically.
export const MEMBER_ORGS = ["fossasia", "OpnTec"];

// Curated text that GitHub can't know, keyed by the contribution's URL.
export const OVERRIDES = {
  "https://github.com/Hacker0x01/react-datepicker/issues/5580": {
    status: "Fixed upstream",
    note: "Reported the bug and proposed the fix in the thread; shipped in maintainer PR #6056 (Nov 2025).",
    relatedUrl: "https://github.com/Hacker0x01/react-datepicker/pull/6056",
  },
};

// Contributions made in someone else's issue thread (GitHub can't tell a
// proposed fix from a "+1", so these are listed by hand). `date` is the
// comment's date.
export const EXTRAS = [
  {
    url: "https://github.com/Hacker0x01/react-datepicker/issues/5650",
    status: "Investigated",
    note: "Reproduced across NVDA and VoiceOver, traced the bug to how Windows Narrator reads the calendar grid, and shared workarounds.",
    date: "2025-06-28",
  },
];
