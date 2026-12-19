import { describe, it, expect } from "vitest";
import { navLinks, socialLinks } from "./index";

describe("navLinks", () => {
  it("lists in-page sections only (Resume is its own button)", () => {
    expect(navLinks).toEqual([
      { id: "about", title: "About" },
      { id: "work", title: "Experience" },
      { id: "contact", title: "Contact" },
    ]);
  });
});

describe("socialLinks", () => {
  it("keeps the same profiles, with X in place of Twitter", () => {
    expect(socialLinks.map((s) => [s.name, s.url])).toEqual([
      ["X", "https://x.com/iashishhere"],
      ["Medium", "https://medium.com/@ashishere"],
      ["LinkedIn", "https://www.linkedin.com/in/ashishh99/"],
      ["GitHub", "https://github.com/ashishsingh2601"],
      ["Instagram", "https://www.instagram.com/iashishere/"],
    ]);
  });

  it("gives every profile an icon", () => {
    for (const s of socialLinks) expect(s.icon, s.name).toBeTruthy();
  });
});
