import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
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

  it("fetches loosequad's total downloads live, falling back to the verified count", () => {
    expect(byName("loosequad").npmDownloads).toEqual({ package: "loosequad", since: "2026-12-04" });
    expect(byName("loosequad").stat).toBe("590+ npm downloads");
  });

  it("lists the same project tech as the resume", () => {
    const tech = Object.fromEntries(projects.map((p) => [p.name, p.tech]));
    expect(tech.loosequad).toEqual(["TypeScript", "Vitest", "tsup", "Biome", "npm"]);
    expect(tech.Foodify).toEqual(["React", "TypeScript", "Vite", "Tailwind CSS", "React Query", "Node.js", "Express", "MongoDB", "Stripe", "Auth0"]);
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

// Reads width/height from a baseline or progressive JPEG's SOF marker.
const jpegSize = (path) => {
  const b = readFileSync(path);
  for (let i = 2; i < b.length; ) {
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xc2) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error("no SOF in " + path);
};

describe("project previews", () => {
  it("are exactly 3:2 so the card shows each one whole, uncropped", () => {
    for (const n of ["loosequad", "clearconnect", "foodify"]) {
      const { w, h } = jpegSize(`src/assets/projects/${n}.jpg`);
      expect(Math.abs(w / h - 1.5), `${n} ${w}x${h}`).toBeLessThan(0.01);
    }
  });
});
