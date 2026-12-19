import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));

describe("resume", () => {
  it("ships the current resume as a PDF", () => {
    const bytes = readFileSync(here("./Ashish_Singh_Resume.pdf"));
    expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
  });

  it("no longer ships the old resume", () => {
    expect(existsSync(here("./_ashish_singh_resume_new.pdf"))).toBe(false);
  });

  it("is what the Resume button points at, downloaded as a .pdf", () => {
    expect(readFileSync(here("./index.js"), "utf8")).toContain('import ashishResume from "./Ashish_Singh_Resume.pdf"');
    expect(readFileSync(here("../components/Navbar.jsx"), "utf8")).toContain("download='Ashish_Singh_Resume.pdf'");
  });
});
