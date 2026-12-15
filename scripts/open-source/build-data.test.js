import { describe, it, expect } from "vitest";
import { buildOpenSourceData, formatStars, formatMonth, fixedIssueNumbers } from "./build-data.mjs";

const repoApi = (full) => `https://api.github.com/repos/${full}`;
const pr = (full, number, extra = {}) => ({
  html_url: `https://github.com/${full}/pull/${number}`,
  repository_url: repoApi(full),
  number,
  title: `PR ${number}`,
  state: "open",
  created_at: "2026-12-12T10:00:00Z",
  body: "",
  pull_request: { merged_at: null },
  user: { login: "ashishsingh2601" },
  ...extra,
});
const issue = (full, number, extra = {}) => ({
  html_url: `https://github.com/${full}/issues/${number}`,
  repository_url: repoApi(full),
  number,
  title: `Issue ${number}`,
  state: "open",
  created_at: "2026-11-03T10:00:00Z",
  body: "",
  user: { login: "ashishsingh2601" },
  ...extra,
});
const org = (login) => ({
  login,
  type: "Organization",
  avatar_url: `https://avatars.githubusercontent.com/u/${login}?v=4`,
  html_url: `https://github.com/${login}`,
});
const repos = {
  "apache/airflow": { stargazers_count: 48213, owner: org("apache") },
  "Hacker0x01/react-datepicker": { stargazers_count: 8412, owner: org("Hacker0x01") },
  "someone/tool": { stargazers_count: 12, owner: { ...org("someone"), type: "User" } },
};
const base = { user: "ashishsingh2601", since: "2025-01-01", prs: [], issues: [], repos, extras: [], overrides: {}, memberOrgs: [] };

describe("formatStars", () => {
  it("matches how GitHub abbreviates stars", () => {
    expect(formatStars(12)).toBe("12");
    expect(formatStars(999)).toBe("999");
    expect(formatStars(8412)).toBe("8.4k");
    expect(formatStars(1000)).toBe("1k");
    expect(formatStars(48213)).toBe("48k");
  });
});

describe("formatMonth", () => {
  it("formats a GitHub timestamp as Mon YYYY in UTC", () => {
    expect(formatMonth("2026-12-12T10:00:00Z")).toBe("Dec 2026");
    expect(formatMonth("2025-04-30T23:59:59Z")).toBe("Apr 2025");
  });
});

describe("fixedIssueNumbers", () => {
  it("reads GitHub closing keywords from a PR body", () => {
    expect(fixedIssueNumbers("Fixes #6341")).toEqual([6341]);
    expect(fixedIssueNumbers("closes #1, resolved #2 and fix #3")).toEqual([1, 2, 3]);
    expect(fixedIssueNumbers("Related to #9, see #10")).toEqual([]);
    expect(fixedIssueNumbers(null)).toEqual([]);
  });
});

describe("buildOpenSourceData", () => {
  it("maps PR and issue states to badge statuses", () => {
    const { contributions } = buildOpenSourceData({
      ...base,
      prs: [
        pr("apache/airflow", 1),
        pr("apache/airflow", 2, { state: "closed", pull_request: { merged_at: "2026-12-13T00:00:00Z" } }),
        pr("apache/airflow", 3, { state: "closed" }),
      ],
      issues: [issue("apache/airflow", 4), issue("apache/airflow", 5, { state: "closed" })],
    });
    expect(contributions.map((c) => [c.number, c.status])).toEqual([
      [1, "Open"],
      [2, "Merged"],
      [3, "Closed"],
      [4, "Open"],
      [5, "Closed"],
    ]);
  });

  it("produces the fields the cards render", () => {
    const { contributions } = buildOpenSourceData({ ...base, prs: [pr("apache/airflow", 78870, { title: "Keep polling" })] });
    expect(contributions).toEqual([
      {
        type: "pr",
        repo: "apache/airflow",
        repoUrl: "https://github.com/apache/airflow",
        stars: "48k",
        title: "Keep polling",
        number: 78870,
        url: "https://github.com/apache/airflow/pull/78870",
        status: "Open",
        date: "Dec 2026",
      },
    ]);
  });

  it("drops items before the cutoff and in the user's own repos", () => {
    const { contributions } = buildOpenSourceData({
      ...base,
      prs: [
        pr("apache/airflow", 1, { created_at: "2020-10-10T00:00:00Z" }),
        pr("ashishsingh2601/loosequad", 2),
        pr("apache/airflow", 3),
      ],
    });
    expect(contributions.map((c) => c.number)).toEqual([3]);
  });

  it("folds an issue the user reported into the PR that fixes it", () => {
    const { contributions } = buildOpenSourceData({
      ...base,
      prs: [pr("Hacker0x01/react-datepicker", 6346, { body: "Fixes #6341\n\nDetails..." })],
      issues: [issue("Hacker0x01/react-datepicker", 6341)],
    });
    expect(contributions).toHaveLength(1);
    expect(contributions[0]).toMatchObject({
      number: 6346,
      note: "Fixes the bug I reported in #6341.",
      relatedUrl: "https://github.com/Hacker0x01/react-datepicker/issues/6341",
    });
  });

  it("does not claim an issue someone else reported", () => {
    const { contributions } = buildOpenSourceData({ ...base, prs: [pr("apache/airflow", 78870, { body: "Closes #78829" })] });
    expect(contributions[0].note).toBeUndefined();
  });

  it("only folds issues from the same repo", () => {
    const { contributions } = buildOpenSourceData({
      ...base,
      prs: [pr("apache/airflow", 10, { body: "Fixes #5" })],
      issues: [issue("Hacker0x01/react-datepicker", 5)],
    });
    expect(contributions.map((c) => c.number)).toEqual([10, 5]);
  });

  it("applies manual overrides by URL", () => {
    const url = "https://github.com/Hacker0x01/react-datepicker/issues/5580";
    const { contributions } = buildOpenSourceData({
      ...base,
      issues: [issue("Hacker0x01/react-datepicker", 5580, { state: "closed", created_at: "2025-04-18T00:00:00Z" })],
      overrides: { [url]: { status: "Fixed upstream", note: "Shipped in #6056.", relatedUrl: "https://x/6056" } },
    });
    expect(contributions[0]).toMatchObject({ status: "Fixed upstream", note: "Shipped in #6056.", relatedUrl: "https://x/6056" });
  });

  it("adds manual extras for comment-only contributions", () => {
    const raw = issue("Hacker0x01/react-datepicker", 5650, { title: "WCAG", state: "closed", user: { login: "someone" }, created_at: "2025-05-24T00:00:00Z" });
    const { contributions } = buildOpenSourceData({
      ...base,
      extras: [{ url: raw.html_url, status: "Investigated", note: "Traced it to Narrator.", date: "2025-06-28", raw }],
    });
    expect(contributions).toEqual([
      expect.objectContaining({ type: "issue", number: 5650, title: "WCAG", status: "Investigated", note: "Traced it to Narrator.", date: "Jun 2025", stars: "8.4k" }),
    ]);
  });

  it("lists newest first within each type, PRs before issues", () => {
    const { contributions } = buildOpenSourceData({
      ...base,
      prs: [pr("apache/airflow", 1, { created_at: "2025-02-01T00:00:00Z" }), pr("apache/airflow", 2, { created_at: "2026-02-01T00:00:00Z" })],
      issues: [issue("apache/airflow", 3, { created_at: "2025-03-01T00:00:00Z" }), issue("apache/airflow", 4, { created_at: "2026-03-01T00:00:00Z" })],
    });
    expect(contributions.map((c) => c.number)).toEqual([2, 1, 4, 3]);
  });

  it("derives contributed-to orgs from tracked repos, most recent first, organisations only", () => {
    const { orgs } = buildOpenSourceData({
      ...base,
      prs: [pr("Hacker0x01/react-datepicker", 1, { created_at: "2026-12-07T00:00:00Z" }), pr("apache/airflow", 2), pr("someone/tool", 3)],
      issues: [issue("Hacker0x01/react-datepicker", 4, { created_at: "2025-04-18T00:00:00Z" })],
    });
    expect(orgs.contributedTo).toEqual([
      { login: "apache", url: "https://github.com/apache", avatar: "https://avatars.githubusercontent.com/u/apache?v=4&s=64" },
      { login: "Hacker0x01", url: "https://github.com/Hacker0x01", avatar: "https://avatars.githubusercontent.com/u/Hacker0x01?v=4&s=64" },
    ]);
  });

  it("lists public org memberships", () => {
    const { orgs } = buildOpenSourceData({ ...base, memberOrgs: [{ login: "fossasia", avatar_url: "https://avatars.githubusercontent.com/u/6295529?v=4" }] });
    expect(orgs.memberOf).toEqual([
      { login: "fossasia", url: "https://github.com/fossasia", avatar: "https://avatars.githubusercontent.com/u/6295529?v=4&s=64" },
    ]);
  });
});

import { validateOpenSourceData } from "./build-data.mjs";
import snapshot from "../../src/data/openSource.json";

describe("validateOpenSourceData", () => {
  const card = snapshot.contributions[0];
  const withCard = (patch) => ({ ...snapshot, contributions: [{ ...card, ...patch }] });

  it("accepts the committed snapshot", () => {
    expect(() => validateOpenSourceData(snapshot)).not.toThrow();
  });

  it("rejects a status the cards have no style for", () => {
    expect(() => validateOpenSourceData(withCard({ status: "Pending" }))).toThrow(/status/);
  });

  it("rejects a link that points outside the card's repo", () => {
    expect(() => validateOpenSourceData(withCard({ url: "https://evil.example/pull/1" }))).toThrow(/url/);
  });

  it("rejects malformed dates and types", () => {
    expect(() => validateOpenSourceData(withCard({ date: "2026-12" }))).toThrow(/date/);
    expect(() => validateOpenSourceData(withCard({ type: "discussion" }))).toThrow(/type/);
  });

  it("rejects org avatars not served by GitHub", () => {
    const bad = { ...snapshot, orgs: { ...snapshot.orgs, contributedTo: [{ login: "x", url: "https://github.com/x", avatar: "http://x/a.png" }] } };
    expect(() => validateOpenSourceData(bad)).toThrow(/avatar/);
  });
});

import { mergeMemberOrgs } from "./build-data.mjs";

describe("mergeMemberOrgs", () => {
  const a = (login) => ({ login, avatar_url: `https://avatars.githubusercontent.com/u/${login}?v=4` });

  it("combines public memberships with listed ones, public first, no duplicates (case-insensitive)", () => {
    expect(mergeMemberOrgs([a("fossasia")], [a("FOSSASIA"), a("OpnTec")]).map((o) => o.login)).toEqual(["fossasia", "OpnTec"]);
  });

  it("works with either list empty", () => {
    expect(mergeMemberOrgs([], [a("OpnTec")]).map((o) => o.login)).toEqual(["OpnTec"]);
    expect(mergeMemberOrgs([a("fossasia")], []).map((o) => o.login)).toEqual(["fossasia"]);
  });
});
