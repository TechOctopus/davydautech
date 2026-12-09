// Writes src/data/stats.json: the last year of GitHub contributions (public and private
// counts only, no repository names). Needs GITHUB_TOKEN, or a signed-in `gh` CLI.
import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const login = process.env.GITHUB_LOGIN ?? "TechOctopus";
const token = process.env.GITHUB_TOKEN ?? execSync("gh auth token").toString().trim();

const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      restrictedContributionsCount
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query, variables: { login } }),
});
if (!res.ok) throw new Error(`GitHub answered ${res.status}: ${await res.text()}`);
const c = (await res.json()).data.user.contributionsCollection;
const days = c.contributionCalendar.weeks.flatMap((w) =>
  w.contributionDays.map((d) => [d.date, d.contributionCount]),
);

const stats = {
  fetchedAt: new Date().toISOString().slice(0, 10),
  total: c.contributionCalendar.totalContributions,
  private: c.restrictedContributionsCount,
  from: days[0][0],
  to: days.at(-1)[0],
  // One number per day, oldest first.
  days: days.map(([, n]) => n),
};
writeFileSync(new URL("../src/data/stats.json", import.meta.url), JSON.stringify(stats) + "\n");
console.log(`stats.json: ${stats.total} contributions, ${stats.from} to ${stats.to}`);
