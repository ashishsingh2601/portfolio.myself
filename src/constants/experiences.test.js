import { describe, it, expect } from "vitest";
import { experiences } from "./index";

const company = (name) => experiences.find((c) => c.company === name);

describe("experiences", () => {
  it("lists companies newest first", () => {
    expect(experiences.map((c) => c.company)).toEqual(["Salesforce", "Informatica", "Paytm", "JWilliamson.INC"]);
  });

  it("keeps Salesforce as an explicit placeholder", () => {
    expect(company("Salesforce").roles).toEqual([
      { title: "TBD", start: "TBD", end: "TBD", points: ["TBD"], tech: [] },
    ]);
  });

  it("has the Informatica role with an open end", () => {
    const [role] = company("Informatica").roles;
    expect(role).toMatchObject({ title: "Software Engineer", start: "2024-06", end: "TBD" });
    expect(role.points).toContain("Contributing to Informatica's Design System 'Droplets'");
  });

  it("groups both Paytm roles, newest first, with the corrected dates", () => {
    expect(company("Paytm").roles.map((r) => [r.title, r.start, r.end])).toEqual([
      ["Software Engineer", "2022-07", "2024-05"],
      ["Software Engineer Intern", "2022-04", "2022-07"],
    ]);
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

  it("marks no role as present while dates are unconfirmed", () => {
    for (const c of experiences) for (const r of c.roles) expect(r.end).not.toBe("present");
  });

  it("gives every company a logo", () => {
    for (const c of experiences) expect(c.logo, c.company).toBeTruthy();
  });
});
