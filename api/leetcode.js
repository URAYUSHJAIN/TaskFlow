// Vercel serverless function — proxies LeetCode's GraphQL API (no CORS for browsers).
// Deployed automatically by Vercel at /api/leetcode. Run locally with `vercel dev`.
//
// Returns: { username, ranking, total, easy, medium, hard }
// Override the username with ?username=someone.

const DEFAULT_USER = "";

export default async function handler(req, res) {
  const username = (req.query && req.query.username) || DEFAULT_USER;

  if (!username) {
    res.status(400).json({ error: "No username provided" });
    return;
  }

  const query = `
    query userStats($username: String!) {
      matchedUser(username: $username) {
        username
        profile { ranking }
        submitStatsGlobal { acSubmissionNum { difficulty count } }
        userContestRanking { rating globalRanking attendedContestsCount }
      }
    }`;

  try {
    const r = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Referer": "https://leetcode.com",
        "User-Agent": "Mozilla/5.0 (Sankalp PWA)"
      },
      body: JSON.stringify({ query, variables: { username } })
    });

    if (!r.ok) {
      res.status(502).json({ error: "LeetCode returned HTTP " + r.status });
      return;
    }

    const json = await r.json();
    const user = json && json.data && json.data.matchedUser;
    if (!user) {
      res.status(404).json({ error: "LeetCode user '" + username + "' not found" });
      return;
    }

    const counts = {};
    for (const s of user.submitStatsGlobal.acSubmissionNum) {
      counts[s.difficulty.toLowerCase()] = s.count;
    }

    const contests = user.userContestRanking || {};
    res.setHeader("Cache-Control", "s-maxage=21600, stale-while-revalidate=86400");
    res.status(200).json({
      username: user.username,
      ranking: (user.profile && user.profile.ranking) || null,
      total: counts.all || 0,
      easy: counts.easy || 0,
      medium: counts.medium || 0,
      hard: counts.hard || 0,
      contestRating: contests.rating || null,
      globalRanking: contests.globalRanking || null,
      attendedContests: contests.attendedContestsCount || 0
    });
  } catch (e) {
    res.status(500).json({ error: e.message || "Failed to reach LeetCode" });
  }
}
