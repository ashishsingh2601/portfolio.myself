import { describe, it, expect } from "vitest";
import { openSource } from "./index";

describe("openSource", () => {
  it("lists the curated contributions only", () => {
    expect(openSource.map((c) => [c.type, c.repo, c.number, c.status])).toEqual([
      ["pr", "apache/airflow", 78870, "Open"],
      ["pr", "Hacker0x01/react-datepicker", 6346, "Open"],
      ["issue", "Hacker0x01/react-datepicker", 5580, "Fixed upstream"],
    ]);
  });

  it("links every entry to its own repo on GitHub", () => {
    for (const c of openSource) {
      expect(c.url.startsWith(`https://github.com/${c.repo}/`), c.url).toBe(true);
      expect(c.repoUrl).toBe(`https://github.com/${c.repo}`);
    }
  });

  it("credits the maintainer PR that shipped the proposed fix", () => {
    const issue = openSource.find((c) => c.type === "issue");
    expect(issue.note).toContain("#6056");
    expect(issue.relatedUrl).toBe("https://github.com/Hacker0x01/react-datepicker/pull/6056");
  });

  it("leaves out student-era contributions", () => {
    for (const c of openSource) expect(Number(c.date.slice(-4)), c.title).toBeGreaterThanOrEqual(2025);
  });
});
