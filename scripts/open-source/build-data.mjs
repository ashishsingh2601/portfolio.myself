// Pure transforms from raw GitHub API responses to the Open Source section's
// data. No network here: scripts/fetch-open-source.mjs does the I/O.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CLOSING_KEYWORD = /\b(?:fix(?:e[sd])?|close[sd]?|resolve[sd]?)\s+#(\d+)/gi;

// Stored as displayed, so star drift alone doesn't change the data (and
// doesn't trigger a deploy).
export const formatStars = (n) => {
  if (n < 1000) return String(n);
  if (n < 10_000) return `${Math.round(n / 100) / 10}k`;
  return `${Math.round(n / 1000)}k`;
};

export const formatMonth = (timestamp) => {
  const d = new Date(timestamp);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

export const fixedIssueNumbers = (body) => [...(body ?? "").matchAll(CLOSING_KEYWORD)].map((m) => Number(m[1]));

const repoName = (item) => item.repository_url.replace("https://api.github.com/repos/", "");
const sized = (avatarUrl) => `${avatarUrl}${avatarUrl.includes("?") ? "&" : "?"}s=64`;
const orgPill = (login, avatarUrl) => ({ login, url: `https://github.com/${login}`, avatar: sized(avatarUrl) });

const status = (item, type) => {
  if (item.state === "open") return "Open";
  if (type === "pr" && item.pull_request?.merged_at) return "Merged";
  return "Closed";
};

export const buildOpenSourceData = ({ user, since, prs, issues, repos, extras, overrides, memberOrgs }) => {
  const own = (item) => repoName(item).split("/")[0].toLowerCase() === user.toLowerCase();
  const tracked = (item) => !own(item) && item.created_at.slice(0, 10) >= since;

  const toCard = (item, type, sortDate) => {
    const repo = repoName(item);
    return {
      card: {
        type,
        repo,
        repoUrl: `https://github.com/${repo}`,
        stars: formatStars(repos[repo].stargazers_count),
        title: item.title,
        number: item.number,
        url: item.html_url,
        status: status(item, type),
        date: formatMonth(sortDate),
      },
      sortDate,
    };
  };

  const myIssues = issues.filter(tracked);
  const folded = new Set();

  const prCards = prs.filter(tracked).map((item) => {
    const entry = toCard(item, "pr", item.created_at);
    const repo = repoName(item);
    const mine = myIssues.find((i) => repoName(i) === repo && fixedIssueNumbers(item.body).includes(i.number));
    if (mine) {
      folded.add(mine.html_url);
      entry.card.note = `Fixes the bug I reported in #${mine.number}.`;
      entry.card.relatedUrl = mine.html_url;
    }
    return entry;
  });

  const issueCards = [
    ...myIssues.filter((i) => !folded.has(i.html_url)).map((item) => toCard(item, "issue", item.created_at)),
    ...extras.map(({ raw, status: label, note, date }) => {
      const entry = toCard(raw, "issue", `${date}T00:00:00Z`);
      Object.assign(entry.card, { status: label, note });
      return entry;
    }),
  ];

  const newestFirst = (a, b) => b.sortDate.localeCompare(a.sortDate);
  const ordered = [...prCards.sort(newestFirst), ...issueCards.sort(newestFirst)];

  const contributions = ordered.map(({ card }) => ({ ...card, ...overrides[card.url] }));

  const contributedTo = [];
  for (const { card } of [...ordered].sort(newestFirst)) {
    const { owner } = repos[card.repo];
    if (owner.type === "Organization" && !contributedTo.some((o) => o.login === owner.login)) {
      contributedTo.push(orgPill(owner.login, owner.avatar_url));
    }
  }

  return {
    contributions,
    orgs: { contributedTo, memberOf: memberOrgs.map((o) => orgPill(o.login, o.avatar_url)) },
  };
};
