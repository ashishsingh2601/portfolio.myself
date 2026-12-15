// Date helpers for the experience section. Dates are "YYYY-MM", "present" or "TBD".

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const isKnown = (d) => /^\d{4}-\d{2}$/.test(d);

const parse = (d, now) => {
  if (d === "present") return { y: now.getFullYear(), m: now.getMonth() + 1 };
  const [y, m] = d.split("-").map(Number);
  return { y, m };
};

const label = (d) => {
  if (d === "present") return "Present";
  if (!isKnown(d)) return "TBD";
  const { y, m } = parse(d);
  return `${MONTHS[m - 1]} ${y}`;
};

export function formatRange(start, end) {
  if (!isKnown(start) && !isKnown(end) && end !== "present") return "TBD";
  return `${label(start)} – ${label(end)}`;
}

// Inclusive month count (Jul 2022 – May 2024 = 1 yr 11 mos), or null if unknown.
export function duration(start, end, now = new Date()) {
  if (!isKnown(start) || !(isKnown(end) || end === "present")) return null;
  const s = parse(start, now);
  const e = parse(end, now);
  const months = (e.y - s.y) * 12 + (e.m - s.m) + 1;
  if (months < 1) return null;

  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  const parts = [];
  if (yrs) parts.push(`${yrs} ${yrs === 1 ? "yr" : "yrs"}`);
  if (mos) parts.push(`${mos} ${mos === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

const endRank = (d) => (d === "present" || !isKnown(d) ? Infinity : Number(d.replace("-", "")));

export function companyRange(roles) {
  const starts = roles.map((r) => r.start).filter(isKnown).sort();
  const end = roles.reduce((best, r) => (endRank(r.end) > endRank(best) ? r.end : best), roles[0].end);
  return { start: starts[0] ?? "TBD", end };
}

// roles are newest first.
export function progressionLabel(roles) {
  if (roles.length < 2) return null;
  const isIntern = (t) => /\bintern\b/i.test(t);
  const oldest = roles[roles.length - 1].title;
  const newest = roles[0].title;
  return isIntern(oldest) && !isIntern(newest) ? "Intern → Full-time" : null;
}
