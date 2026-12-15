import { describe, it, expect } from "vitest";
import { openSource, openSourceOrgs } from "./index";
import { SINCE } from "../config/openSource";

describe("openSource (generated snapshot)", () => {
  it("lists PRs first, then issues, newest first", () => {
    expect(openSource.map((c) => [c.type, c.repo, c.number])).toEqual([
      ["pr", "apache/airflow", 78870],
      ["pr", "Hacker0x01/react-datepicker", 6346],
      ["issue", "Hacker0x01/react-datepicker", 5650],
      ["issue", "Hacker0x01/react-datepicker", 5580],
    ]);
  });

  it("links every entry to its own repo on GitHub", () => {
    for (const c of openSource) {
      expect(c.url.startsWith(`https://github.com/${c.repo}/`), c.url).toBe(true);
      expect(c.repoUrl).toBe(`https://github.com/${c.repo}`);
    }
  });

  it("folds the issue I reported into the PR that fixes it", () => {
    expect(openSource.find((c) => c.number === 6346).note).toBe("Fixes the bug I reported in #6341.");
    expect(openSource.some((c) => c.number === 6341)).toBe(false);
  });

  it("keeps the curated credit for the maintainer PR that shipped my fix", () => {
    const issue = openSource.find((c) => c.number === 5580);
    expect(issue.status).toBe("Fixed upstream");
    expect(issue.relatedUrl).toBe("https://github.com/Hacker0x01/react-datepicker/pull/6056");
  });

  it("shows the comment-only contribution as an investigation", () => {
    expect(openSource.find((c) => c.number === 5650).status).toBe("Investigated");
  });

  it("leaves out work from before the cutoff", () => {
    expect(SINCE).toBe("2025-01-01");
    for (const c of openSource) expect(Number(c.date.slice(-4)), c.title).toBeGreaterThanOrEqual(2025);
  });

  it("shows the organisations I'm a member of", () => {
    expect(openSourceOrgs.memberOf.map((o) => o.login)).toEqual(["fossasia", "OpnTec"]);
  });

  it("derives the organisations I've contributed to", () => {
    expect(openSourceOrgs.contributedTo.map((o) => o.login)).toEqual(["apache", "Hacker0x01"]);
    for (const o of [...openSourceOrgs.contributedTo, ...openSourceOrgs.memberOf]) {
      expect(o.url).toBe(`https://github.com/${o.login}`);
      expect(o.avatar.startsWith("https://avatars.githubusercontent.com/")).toBe(true);
    }
  });
});
