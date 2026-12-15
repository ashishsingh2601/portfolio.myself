import { describe, it, expect } from "vitest";
import { formatRange, duration, companyRange, progressionLabel } from "./experience";

describe("formatRange", () => {
  it("formats a closed range", () => {
    expect(formatRange("2022-07", "2024-05")).toBe("Jul 2022 – May 2024");
  });
  it("keeps an unknown end as TBD", () => {
    expect(formatRange("2024-06", "TBD")).toBe("Jun 2024 – TBD");
  });
  it("collapses a fully unknown range to TBD", () => {
    expect(formatRange("TBD", "TBD")).toBe("TBD");
  });
  it("shows Present for an ongoing role", () => {
    expect(formatRange("2024-06", "present")).toBe("Jun 2024 – Present");
  });
});

describe("duration", () => {
  it("counts months inclusively, LinkedIn style", () => {
    expect(duration("2022-07", "2024-05")).toBe("1 yr 11 mos");
  });
  it("handles short stints", () => {
    expect(duration("2022-04", "2022-07")).toBe("4 mos");
  });
  it("handles exactly one year", () => {
    expect(duration("2023-01", "2023-12")).toBe("1 yr");
  });
  it("handles a single month", () => {
    expect(duration("2023-05", "2023-05")).toBe("1 mo");
  });
  it("returns null when either end is unknown", () => {
    expect(duration("2024-06", "TBD")).toBeNull();
    expect(duration("TBD", "TBD")).toBeNull();
  });
  it("measures an ongoing role up to now", () => {
    expect(duration("2024-06", "present", new Date(2026, 11, 16))).toBe("2 yrs 7 mos");
  });
});

describe("companyRange", () => {
  it("spans the earliest start to the latest end across roles", () => {
    const roles = [
      { start: "2022-07", end: "2024-05" },
      { start: "2022-04", end: "2022-07" },
    ];
    expect(companyRange(roles)).toEqual({ start: "2022-04", end: "2024-05" });
  });
  it("lets an ongoing or unknown end win", () => {
    expect(companyRange([{ start: "2024-06", end: "TBD" }])).toEqual({ start: "2024-06", end: "TBD" });
    expect(companyRange([{ start: "2020-01", end: "2021-01" }, { start: "2021-02", end: "present" }]).end).toBe("present");
  });
});

describe("progressionLabel", () => {
  it("labels an intern-to-full-time path", () => {
    expect(progressionLabel([{ title: "Software Engineer" }, { title: "Software Engineer Intern" }])).toBe("Intern → Full-time");
  });
  it("says nothing for a single role", () => {
    expect(progressionLabel([{ title: "Software Engineer" }])).toBeNull();
  });
  it("says nothing when titles don't show that path", () => {
    expect(progressionLabel([{ title: "Senior Engineer" }, { title: "Engineer" }])).toBeNull();
  });
});
