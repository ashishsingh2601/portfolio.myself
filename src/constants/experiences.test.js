import { describe, it, expect } from "vitest";
import { experiences } from "./index";

const company = (name) => experiences.find((c) => c.company === name);

describe("experiences", () => {
  it("lists companies newest first", () => {
    expect(experiences.map((c) => c.company)).toEqual(["Salesforce", "Informatica", "Paytm", "JWilliamson.INC"]);
  });

  it("has the Salesforce role as current from Mar 2026", () => {
    const [role] = company("Salesforce").roles;
    expect([role.title, role.start, role.end]).toEqual(["Software Engineer", "2026-03", "present"]);
  });

  it("states the Salesforce outcomes with the exact figures given", () => {
    const text = company("Salesforce").roles[0].points.join(" ");
    for (const fact of ["0% to 100%", "Rollup 4", "ESM, CJS, UMD", "dist/", "Slack alerting", "propagation-failure visibility", "v18 to v25", "11 high", "TLS / Service Worker", "zero breaking changes", "92%", "99.96%", "2,506 → 1", "46%", "29", "80 files", "13 vulnerabilities", "52 months", "6 releases", "10.7%", "235 PRs", "9 repositories"]) {
      expect(text, fact).toContain(fact);
    }
    expect(company("Salesforce").roles[0].points).toHaveLength(8);
  });

  it("leads each recent role with impact tiles", () => {
    expect(company("Salesforce").roles[0].impact.map((i) => i.value)).toEqual(["0 → 100%", "6 releases", "99.96%", "235 PRs"]);
    expect(company("Informatica").roles[0].impact.map((i) => i.value)).toEqual(["60+", "132 files"]);
    for (const c of experiences) for (const r of c.roles) for (const i of r.impact ?? []) {
      expect(i.label.length, i.label).toBeLessThanOrEqual(34);
    }
  });

  it("lists tech that matches the work", () => {
    expect(company("Salesforce").roles[0].tech).toEqual(["TypeScript", "Rollup", "Vite", "Stylus", "GitHub Actions", "semantic-release", "MSW", "Playwright", "AI agents", "Slack", "WCAG 2.2 AA"]);
    expect(company("Informatica").roles[0].tech).toEqual(["Jest", "React Testing Library", "Playwright", "Evinced", "Storybook", "Web Components", "Docker"]);
  });

  it("has the Informatica role ending Feb 2026", () => {
    const [role] = company("Informatica").roles;
    expect(role).toMatchObject({ title: "Software Engineer", start: "2024-06", end: "2026-02" });
    const text = role.points.join(" ");
    for (const fact of ["60+", "132-file", "Evinced", "Storybook MDX", "80-line"]) expect(text, fact).toContain(fact);
  });

  it("groups both Paytm roles, newest first, with the corrected dates", () => {
    expect(company("Paytm").roles.map((r) => [r.title, r.start, r.end])).toEqual([
      ["Software Engineer", "2022-07", "2024-05"],
      ["Software Engineer Intern", "2022-04", "2022-07"],
    ]);
  });

  it("drops the CI failure-response agent, which is not in use", () => {
    expect(company("Salesforce").roles[0].points.join(" ")).not.toMatch(/failure-response agent|60 to 5 min/);
  });

  it("leads Paytm with the NAGAD Wallet modules, including RBAC", () => {
    const [se] = company("Paytm").roles;
    expect(se.points[0]).toMatch(/^Engineered core modules of \*\*NAGAD Wallet\*\*/);
    expect(se.points[0]).toContain("role-based access control (RBAC)");
  });

  it("leads the 2021 internship with its measured outcome", () => {
    expect(company("JWilliamson.INC").roles[0].points[0]).toContain("**30%**");
  });

  it("moves 'Tech Used' bullets into tech chips", () => {
    const [se, intern] = company("Paytm").roles;
    expect(se.tech).toEqual(["React", "TypeScript", "Material UI", "Redux", "React Hook Form"]);
    expect(intern.tech).toEqual(["React", "TypeScript", "Redux"]);
    for (const c of experiences) for (const r of c.roles) {
      expect(r.points.some((p) => p.startsWith("Tech Used")), r.title).toBe(false);
    }
  });

  it("marks only the 2021 internship as earlier", () => {
    expect(experiences.filter((c) => c.earlier).map((c) => c.company)).toEqual(["JWilliamson.INC"]);
  });

  it("marks only the Salesforce role as present", () => {
    const current = experiences.flatMap((c) => c.roles.filter((r) => r.end === "present").map(() => c.company));
    expect(current).toEqual(["Salesforce"]);
  });

  it("gives every company a logo", () => {
    for (const c of experiences) expect(c.logo, c.company).toBeTruthy();
  });
});
