import { describe, it, expect } from "vitest";
import { formatDownloads, downloadWindows, fetchTotalDownloads, downloadsLabel } from "./npmDownloads";

describe("formatDownloads", () => {
  it("shows small counts exactly", () => {
    expect(formatDownloads(0)).toBe("0");
    expect(formatDownloads(42)).toBe("42");
    expect(formatDownloads(99)).toBe("99");
  });

  it("rounds hundreds down to the nearest 10 with a plus", () => {
    expect(formatDownloads(100)).toBe("100+");
    expect(formatDownloads(591)).toBe("590+");
    expect(formatDownloads(999)).toBe("990+");
  });

  it("rounds thousands down to one decimal k, never up", () => {
    expect(formatDownloads(1000)).toBe("1k+");
    expect(formatDownloads(1299)).toBe("1.2k+");
    expect(formatDownloads(15999)).toBe("15.9k+");
  });

  it("uses whole k from 100k", () => {
    expect(formatDownloads(123456)).toBe("123k+");
  });
});

describe("downloadsLabel", () => {
  it("builds the badge text", () => {
    expect(downloadsLabel(591)).toBe("590+ npm downloads");
  });
});

describe("downloadWindows", () => {
  it("is a single window inside npm's 18-month limit", () => {
    expect(downloadWindows("2026-12-04", "2026-12-16")).toEqual([["2026-12-04", "2026-12-16"]]);
  });

  it("splits long histories into back-to-back windows of at most 365 days", () => {
    expect(downloadWindows("2024-01-01", "2026-03-01")).toEqual([
      ["2024-01-01", "2024-12-30"],
      ["2024-12-31", "2025-12-30"],
      ["2025-12-31", "2026-03-01"],
    ]);
  });
});

const fakeFetch = (counts) => {
  const calls = [];
  const impl = async (url) => {
    calls.push(url);
    const range = url.match(/point\/([^/]+)\//)[1];
    if (!(range in counts)) return { ok: false, status: 404, json: async () => ({}) };
    return { ok: true, json: async () => ({ downloads: counts[range] }) };
  };
  return { impl, calls };
};

describe("fetchTotalDownloads", () => {
  it("asks npm for the package's downloads since publishing", async () => {
    const { impl, calls } = fakeFetch({ "2026-12-04:2026-12-16": 591 });
    await expect(fetchTotalDownloads("loosequad", "2026-12-04", { today: "2026-12-16", fetchImpl: impl })).resolves.toBe(591);
    expect(calls).toEqual(["https://api.npmjs.org/downloads/point/2026-12-04:2026-12-16/loosequad"]);
  });

  it("sums every window for histories longer than 18 months", async () => {
    const { impl } = fakeFetch({
      "2024-01-01:2024-12-30": 1000,
      "2024-12-31:2025-12-30": 200,
      "2025-12-31:2026-03-01": 30,
    });
    await expect(fetchTotalDownloads("pkg", "2024-01-01", { today: "2026-03-01", fetchImpl: impl })).resolves.toBe(1230);
  });

  it("rejects when npm fails, so the caller keeps its fallback", async () => {
    const { impl } = fakeFetch({});
    await expect(fetchTotalDownloads("pkg", "2026-12-04", { today: "2026-12-16", fetchImpl: impl })).rejects.toThrow();
  });

  it("rejects a response without a numeric count", async () => {
    const impl = async () => ({ ok: true, json: async () => ({ error: "package not found" }) });
    await expect(fetchTotalDownloads("pkg", "2026-12-04", { today: "2026-12-16", fetchImpl: impl })).rejects.toThrow();
  });
});
