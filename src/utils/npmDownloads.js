// Live npm download counts for project badges.
// npm's point endpoint silently clamps ranges longer than 18 months, so long
// histories are summed over back-to-back windows of at most 365 days.

const DAY_MS = 86_400_000;
const WINDOW_DAYS = 365;

const toDate = (iso) => new Date(`${iso}T00:00:00Z`);
const toIso = (date) => date.toISOString().slice(0, 10);
const addDays = (iso, days) => toIso(new Date(toDate(iso).getTime() + days * DAY_MS));

// Rounds down so the badge never overstates: 591 -> "590+", 1299 -> "1.2k+".
export const formatDownloads = (n) => {
  if (n < 100) return String(n);
  if (n < 1000) return `${Math.floor(n / 10) * 10}+`;
  if (n < 100_000) return `${Math.floor(n / 100) / 10}k+`;
  return `${Math.floor(n / 1000)}k+`;
};

export const downloadsLabel = (n) => `${formatDownloads(n)} npm downloads`;

export const downloadWindows = (since, today) => {
  const windows = [];
  for (let start = since; start <= today; start = addDays(start, WINDOW_DAYS)) {
    const end = addDays(start, WINDOW_DAYS - 1);
    windows.push([start, end < today ? end : today]);
  }
  return windows;
};

export const fetchTotalDownloads = async (pkg, since, { today = toIso(new Date()), fetchImpl = fetch, signal } = {}) => {
  const counts = await Promise.all(
    downloadWindows(since, today).map(async ([start, end]) => {
      const res = await fetchImpl(`https://api.npmjs.org/downloads/point/${start}:${end}/${pkg}`, { signal });
      if (!res.ok) throw new Error(`npm downloads request failed (${res.status})`);
      const { downloads } = await res.json();
      if (typeof downloads !== "number") throw new Error("npm downloads response had no count");
      return downloads;
    })
  );
  return counts.reduce((sum, n) => sum + n, 0);
};
