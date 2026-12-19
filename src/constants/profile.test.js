import { describe, it, expect } from "vitest";
import { profile } from "./index";

describe("profile", () => {
  it("has 4-5 short, punchy typewriter phrases", () => {
    expect(profile.phrases.length).toBeGreaterThanOrEqual(4);
    expect(profile.phrases.length).toBeLessThanOrEqual(5);
    for (const p of profile.phrases) expect(p.length, p).toBeLessThanOrEqual(36);
  });

  it("tells the headline story in order: scale, full stack, AI, frontend platform, design systems", () => {
    const order = [/at scale/i, /full-stack.*4\.5\+/i, /genai|agentic/i, /frontend platform/i, /design system/i];
    expect(profile.phrases).toHaveLength(order.length);
    order.forEach((re, i) => expect(profile.phrases[i]).toMatch(re));
  });

  it("describes the phrases for screen readers in one sentence", () => {
    expect(profile.phrasesSr).toMatch(/\.$/);
  });

  it("keeps the about section crisp", () => {
    const words = profile.about.join(" ").split(/\s+/).length;
    expect(profile.about.length).toBeLessThanOrEqual(3);
    expect(words).toBeLessThanOrEqual(110);
  });

  it("never calls itself staff-level", () => {
    expect([...profile.phrases, ...profile.about].join(" ")).not.toMatch(/staff/i);
  });
});
