import { describe, it, expect } from "vitest";
import { splitEmphasis } from "./emphasis";

describe("splitEmphasis", () => {
  it("splits **bold** spans out of plain text", () => {
    expect(splitEmphasis("cut it **99.96%** across **15** components")).toEqual([
      { text: "cut it ", strong: false },
      { text: "99.96%", strong: true },
      { text: " across ", strong: false },
      { text: "15", strong: true },
      { text: " components", strong: false },
    ]);
  });

  it("leaves text without markers alone", () => {
    expect(splitEmphasis("plain")).toEqual([{ text: "plain", strong: false }]);
  });

  it("ignores an unmatched marker", () => {
    expect(splitEmphasis("a ** b")).toEqual([{ text: "a ** b", strong: false }]);
  });
});
