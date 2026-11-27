import type { NextRequest } from "next/server";
import { portfolioConfig } from "@/data/portfolio";

interface GitHubUserResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface GitHubRepoResponse {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface GitHubEventResponse {
  created_at: string;
}

function buildRecentActivityGrid(events: GitHubEventResponse[]) {
  const countsByDay = new Map<string, number>();
  for (const event of events) {
    const dayKey = event.created_at.slice(0, 10);
    countsByDay.set(dayKey, (countsByDay.get(dayKey) ?? 0) + 1);
  }

  // Build 12 weeks (84 days) ending today in UTC
  const today = new Date();
  const days: { date: string; count: number }[] = [];
  for (let offset = 83; offset >= 0; offset--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - offset);
    const key = d.toISOString().slice(0, 10);
    days.push({ date: key, count: countsByDay.get(key) ?? 0 });
  }

  const weeks: { date: string; count: number }[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

export async function GET(request: NextRequest) {
  const rawUsername =
    request.nextUrl.searchParams.get("username")?.trim() ||
    portfolioConfig.github.username;

  if (!/^[a-zA-Z0-9-]{1,39}$/.test(rawUsername)) {
    return Response.json(
      {
        available: false,
        username: rawUsername,
        reason: "invalid_username",
        message: "Please provide a valid GitHub username.",
      },
      { status: 400 }
    );
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "developer-portfolio-app",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(rawUsername)}`, {
        headers,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(
          rawUsername
        )}/repos?sort=updated&per_page=100&type=owner`,
        {
          headers,
        }
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(
          rawUsername
        )}/events/public?per_page=100`,
        {
          headers,
        }
      ),
    ]);

    if (!userRes.ok) {
      const reason =
        userRes.status === 404
          ? "not_found"
          : userRes.status === 403
            ? "rate_limited"
            : "api_error";

      return Response.json({
        available: false,
        username: rawUsername,
        reason,
        message:
          reason === "not_found"
            ? `GitHub user "@${rawUsername}" was not found. Update github.username in src/data/portfolio.ts.`
            : reason === "rate_limited"
              ? "GitHub public API rate limit reached. Add GITHUB_TOKEN in your environment or try again shortly."
              : "Unable to load live GitHub profile right now.",
      });
    }

    const user: GitHubUserResponse = await userRes.json();
    const allRepos: GitHubRepoResponse[] = reposRes.ok
      ? await reposRes.json()
      : [];
    const events: GitHubEventResponse[] = eventsRes.ok
      ? await eventsRes.json()
      : [];

    const totalStars = allRepos.reduce(
      (sum, repo) => sum + (repo.stargazers_count ?? 0),
      0
    );
    const totalForks = allRepos.reduce(
      (sum, repo) => sum + (repo.forks_count ?? 0),
      0
    );

    const featuredRepos = [...allRepos]
      .sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count ||
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      )
      .slice(0, 6)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        url: repo.html_url,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
        isFork: repo.fork,
      }));

    const activityWeeks = buildRecentActivityGrid(events);

    return Response.json(
      {
        available: true,
        username: user.login,
        user: {
          login: user.login,
          name: user.name ?? user.login,
          avatarUrl: user.avatar_url,
          htmlUrl: user.html_url,
          bio: user.bio,
          location: user.location,
          company: user.company,
        },
        stats: {
          publicRepos: user.public_repos,
          followers: user.followers,
          following: user.following,
          totalStars,
          totalForks,
          recentPublicEvents: events.length,
        },
        repos: featuredRepos,
        activityWeeks,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch {
    return Response.json({
      available: false,
      username: rawUsername,
      reason: "network_error",
      message:
        "GitHub API is currently unreachable. Showing offline fallback mode.",
    });
  }
}
