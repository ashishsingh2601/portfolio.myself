#!/usr/bin/env node
// Fetches Ashish's open-source contributions from GitHub and writes
// src/data/openSource.json. Used by CI before every build (daily + on push).
//
//   node scripts/fetch-open-source.mjs [--compare-live <url>]
//
// Token: $GITHUB_TOKEN, else `gh auth token`. With --compare-live it also
// writes changed=true|false to $GITHUB_OUTPUT by comparing against the
// JSON the live site publishes.

import { execSync } from "node:child_process";
import { appendFileSync, writeFileSync } from "node:fs";
import { buildOpenSourceData, mergeMemberOrgs, validateOpenSourceData } from "./open-source/build-data.mjs";
import { GITHUB_USER, SINCE, MEMBER_ORGS, OVERRIDES, EXTRAS } from "../src/config/openSource.js";

const OUT = new URL("../src/data/openSource.json", import.meta.url);

const token = process.env.GITHUB_TOKEN || execSync("gh auth token", { encoding: "utf8" }).trim();

const gh = async (path) => {
  const res = await fetch(`https://api.github.com/${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}: ${await res.text()}`);
  return res.json();
};

const search = async (kind) => {
  const q = `author:${GITHUB_USER} -user:${GITHUB_USER} is:${kind} is:public created:>=${SINCE}`;
  const { items, total_count } = await gh(`search/issues?per_page=100&q=${encodeURIComponent(q)}`);
  if (total_count > items.length) throw new Error(`more than ${items.length} ${kind}s: add pagination`);
  return items;
};

const apiPathFromUrl = (url) => {
  const m = url.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/(?:issues|pull)\/(\d+)$/);
  if (!m) throw new Error(`unsupported extra URL: ${url}`);
  return `repos/${m[1]}/issues/${m[2]}`;
};

const main = async () => {
  const [prs, issues, publicOrgs, listedOrgs, extras] = await Promise.all([
    search("pr"),
    search("issue"),
    gh(`users/${GITHUB_USER}/orgs`),
    Promise.all(MEMBER_ORGS.map((login) => gh(`orgs/${login}`))),
    Promise.all(EXTRAS.map(async (extra) => ({ ...extra, raw: await gh(apiPathFromUrl(extra.url)) }))),
  ]);

  const repoNames = new Set([...prs, ...issues, ...extras.map((e) => e.raw)].map((i) => i.repository_url.replace("https://api.github.com/repos/", "")));
  const repos = Object.fromEntries(await Promise.all([...repoNames].map(async (name) => [name, await gh(`repos/${name}`)])));

  const memberOrgs = mergeMemberOrgs(publicOrgs, listedOrgs);
  const data = buildOpenSourceData({ user: GITHUB_USER, since: SINCE, prs, issues, repos, extras, overrides: OVERRIDES, memberOrgs });
  validateOpenSourceData(data);
  const json = `${JSON.stringify(data, null, 2)}\n`;
  writeFileSync(OUT, json);
  console.log(`open-source: ${data.contributions.length} contributions, contributed to ${data.orgs.contributedTo.map((o) => o.login).join(", ") || "none"}, member of ${data.orgs.memberOf.map((o) => o.login).join(", ") || "none (public)"}`);

  const liveIdx = process.argv.indexOf("--compare-live");
  if (liveIdx !== -1) {
    const res = await fetch(process.argv[liveIdx + 1], { cache: "no-store" });
    const live = res.ok ? await res.text() : "";
    const changed = live.trim() !== json.trim();
    console.log(`open-source: live data ${res.ok ? "fetched" : `unavailable (${res.status})`}; changed=${changed}`);
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
  }
};

main().catch((err) => {
  console.error(`open-source: ${err.message}`);
  process.exit(1);
});
