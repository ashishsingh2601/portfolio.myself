import { describe, it, expect } from "vitest";
import { projects } from "./index";

const byName = (n) => projects.find((p) => p.name === n);

describe("projects", () => {
  it("shows the three latest projects in order, without ThreadIt", () => {
    expect(projects.map((p) => p.name)).toEqual(["loosequad", "ClearConnect", "Foodify"]);
  });

  it("links every project to its live site and source", () => {
    expect(projects.map((p) => [p.liveUrl, p.codeUrl])).toEqual([
      ["https://ashishsingh2601.github.io/loosequad/", "https://github.com/ashishsingh2601/loosequad"],
      ["https://clearconnect.netlify.app", "https://github.com/ashishsingh2601/ClearConnect"],
      ["https://foodify-frontend-048b.onrender.com", "https://github.com/ashishsingh2601/foodify"],
    ]);
  });

  it("links loosequad to npm", () => {
    expect(byName("loosequad").npmUrl).toBe("https://www.npmjs.com/package/loosequad");
  });

  it("states loosequad downloads as the verified total, not a weekly rate", () => {
    expect(byName("loosequad").stat).toBe("590+ npm downloads");
  });

  it("gives every project a landing image, short highlights and a tech stack", () => {
    for (const p of projects) {
      expect(p.image, p.name).toBeTruthy();
      expect(p.highlights.length, p.name).toBeGreaterThanOrEqual(3);
      expect(p.highlights.length, p.name).toBeLessThanOrEqual(5);
      for (const h of p.highlights) expect(h.length, h).toBeLessThanOrEqual(28);
      expect(p.tech.length, p.name).toBeGreaterThan(0);
    }
  });

  it("highlights the features each project actually ships", () => {
    expect(byName("Foodify").highlights).toEqual(
      expect.arrayContaining(["Stripe payments", "Auth0 authentication", "MongoDB"])
    );
    expect(byName("ClearConnect").highlights).toEqual(
      expect.arrayContaining(["Peer-to-peer WebRTC video", "Socket.IO signaling"])
    );
    expect(byName("loosequad").highlights).toEqual(expect.arrayContaining(["O(1) moves", "Zero dependencies"]));
  });
});

describe("project previews", () => {
  it("frames each screenshot on its most important part", () => {
    expect(projects.map((p) => p.imagePosition)).toEqual(["top", "center", "15% 50%"]);
  });
});
