import { describe, it, expect } from "vitest";
import * as constants from "./index";

const { experiences } = constants;
const byCompany = (name) => experiences.filter((e) => e.company_name === name);

describe("experiences", () => {
  it("lists companies newest first", () => {
    expect(experiences.map((e) => e.company_name)).toEqual([
      "Salesforce",
      "Informatica",
      "Paytm",
      "Paytm",
      "JWilliamson.INC",
    ]);
  });

  it("keeps Salesforce as an explicit placeholder until details arrive", () => {
    const [sf] = byCompany("Salesforce");
    expect(sf.title).toBe("TBD");
    expect(sf.date).toBe("TBD");
  });

  it("has the Informatica role with an open end date", () => {
    const [infa] = byCompany("Informatica");
    expect(infa.title).toBe("Software Engineer");
    expect(infa.date).toBe("June 2024 - TBD");
    expect(infa.points).toContain("Contributing to Informatica's Design System 'Droplets'");
  });

  it("ends the Paytm Software Engineer role in May 2024", () => {
    const se = byCompany("Paytm").find((e) => e.title === "Software Engineer");
    expect(se.date).toBe("July 2022 - May 2024");
  });

  it("marks no role as Present while the current role is TBD", () => {
    expect(experiences.some((e) => e.date.includes("Present"))).toBe(false);
  });

  it("gives every role a logo", () => {
    for (const e of experiences) expect(e.icon, e.company_name).toBeTruthy();
  });

  it("no longer exports the About-section service cards", () => {
    expect(constants.services).toBeUndefined();
  });
});
