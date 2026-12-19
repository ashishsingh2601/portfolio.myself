import { describe, it, expect } from "vitest";
import * as constants from "./index";

const { skills } = constants;

describe("skills", () => {
  it("shows the categories in display order", () => {
    expect(skills.map((g) => g.category)).toEqual([
      "Languages",
      "AI Engineering",
      "Frontend",
      "Backend",
      "Build & CI/CD",
      "Testing & Quality",
      "Leadership",
    ]);
  });

  it("keeps every skill exactly as provided", () => {
    const names = Object.fromEntries(skills.map((g) => [g.category, g.items.map((i) => i.name)]));
    expect(names).toEqual({
      Languages: ["TypeScript", "JavaScript", "Go", "Python", "C++", "Shell / Bash", "HTML / CSS"],
      "AI Engineering": ["Claude Code", "Agentic Workflows", "Multi-Agent Orchestration", "Custom Agent Skills", "MCP", "LLM Evals"],
      Frontend: ["React", "GraphQL", "Design Systems", "Design Tokens", "Web Components", "Storybook", "Stylus", "Accessibility (WCAG 2.2 AA)"],
      Backend: ["Node.js", "Express", "REST APIs", "WebSockets", "Kafka", "PostgreSQL", "MongoDB"],
      "Build & CI/CD": ["Rollup", "Vite", "webpack", "GitHub Actions", "Docker", "semantic-release", "Monorepos"],
      "Testing & Quality": ["Jest", "React Testing Library", "Playwright", "Visual Regression Testing", "MSW", "ESLint"],
      Leadership: ["Release Ownership", "Code Review", "Cross-Team Collaboration"],
    });
  });

  it("shows logos only for skills with an existing icon asset", () => {
    const withIcon = skills.flatMap((g) => g.items).filter((i) => i.icon).map((i) => i.name);
    expect(withIcon).toEqual(["TypeScript", "JavaScript", "Go", "HTML / CSS", "React", "Node.js", "MongoDB", "Docker"]);
  });

  it("renders Leadership in the quieter style", () => {
    expect(skills.find((g) => g.category === "Leadership").muted).toBe(true);
    expect(skills.filter((g) => g.muted).length).toBe(1);
  });

  it("drops the old 3D icon-ball list", () => {
    expect(constants.technologies).toBeUndefined();
  });
});
