"use client";

import {
  AlertCircle,
  BookMarked,
  ExternalLink,
  GitFork,
  RefreshCw,
  RotateCcw,
  Star,
  Users,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GithubIcon } from "@/components/ui/TechIcon";
import { portfolioConfig } from "@/data/portfolio";

interface GitHubRepoSummary {
  id: number;
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  isFork: boolean;
}

interface GitHubSuccessPayload {
  available: true;
  username: string;
  user: {
    login: string;
    name: string;
    avatarUrl: string;
    htmlUrl: string;
    bio: string | null;
    location: string | null;
    company: string | null;
  };
  stats: {
    publicRepos: number;
    followers: number;
    following: number;
    totalStars: number;
    totalForks: number;
    recentPublicEvents: number;
  };
  repos: GitHubRepoSummary[];
  activityWeeks: { date: string; count: number }[][];
}

interface GitHubFallbackPayload {
  available: false;
  username: string;
  reason: string;
  message: string;
}

type GitHubPayload = GitHubSuccessPayload | GitHubFallbackPayload;

function activityCellColor(count: number) {
  if (count === 0) return "bg-[#E6FAFF]/[0.06] border-[#22D3EE]/[0.1]";
  if (count === 1) return "bg-[#22D3EE]/35 border-[#22D3EE]/45";
  if (count <= 3) return "bg-[#5EEAD4]/60 border-[#5EEAD4]/60";
  return "bg-[#22D3EE]/95 border-[#E6FAFF]/70";
}

export function GitHubSection() {
  const { github } = portfolioConfig;
  const [activeUsername, setActiveUsername] = useState(github.username);
  const [inputUsername, setInputUsername] = useState(github.username);
  const [data, setData] = useState<GitHubPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerFetch = useCallback((usernameToFetch: string) => {
    setLoading(true);
    setActiveUsername(usernameToFetch);
    setRefreshKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    fetch(`/api/github?username=${encodeURIComponent(activeUsername)}`, {
      signal: controller.signal,
    })
      .then((response) => response.json() as Promise<GitHubPayload>)
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((error: unknown) => {
        if (
          !cancelled &&
          !(error instanceof DOMException && error.name === "AbortError")
        ) {
          setData({
            available: false,
            username: activeUsername,
            reason: "fetch_failed",
            message: "Unable to contact GitHub telemetry endpoint.",
          });
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [activeUsername, refreshKey]);

  const handleLookup = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = inputUsername.trim();
    if (!cleaned) return;
    triggerFetch(cleaned);
  };

  const handleReset = () => {
    setInputUsername(github.username);
    triggerFetch(github.username);
  };

  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={github.eyebrow}
          heading={github.heading}
          subtitle={github.subtitle}
        />

        {/* Configurable username preview toolbar */}
        <ScrollReveal className="mb-10">
          <form
            onSubmit={handleLookup}
            className="glass-panel flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-2.5 text-sm text-[#E6FAFF]/85">
              <GithubIcon className="h-4 w-4 text-[#22D3EE]" />
              <span>
                Inspecting GitHub handle:{" "}
                <code className="rounded bg-[#071923] px-2.5 py-0.5 font-mono text-xs text-[#5EEAD4]">
                  @{activeUsername}
                </code>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label htmlFor="github-username-input" className="sr-only">
                Preview GitHub username
              </label>
              <input
                id="github-username-input"
                type="text"
                value={inputUsername}
                onChange={(e) => setInputUsername(e.target.value)}
                placeholder="GitHub username"
                className="h-9 w-44 rounded-xl border border-[#22D3EE]/25 bg-[#071923] px-3 font-mono text-xs text-[#E6FAFF] placeholder:text-[#E6FAFF]/40 focus:border-[#22D3EE] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#22D3EE]/15 px-3.5 text-xs font-semibold text-[#E6FAFF] ring-1 ring-inset ring-[#22D3EE]/40 transition-colors hover:bg-[#22D3EE]/25 disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#22D3EE] ${loading ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                Load Profile
              </button>
              {activeUsername !== github.username && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#22D3EE]/20 bg-[#071923] px-3 text-xs text-[#E6FAFF]/80 hover:text-[#E6FAFF]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </form>
        </ScrollReveal>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-7 lg:grid-cols-12" aria-busy="true">
            <div className="glass-panel h-72 animate-pulse rounded-3xl p-6 lg:col-span-4" />
            <div className="glass-panel h-72 animate-pulse rounded-3xl p-6 lg:col-span-8" />
          </div>
        )}

        {/* Live Data State */}
        {!loading && data?.available && (
          <div className="space-y-7">
            <div className="grid gap-7 lg:grid-cols-12">
              {/* Profile Card */}
              <ScrollReveal className="lg:col-span-4">
                <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-4">
                      <Image
                        src={data.user.avatarUrl}
                        alt={`${data.user.name} GitHub avatar`}
                        width={64}
                        height={64}
                        className="h-16 w-16 rounded-2xl border border-[#22D3EE]/40 object-cover"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate font-[family-name:var(--font-display)] text-lg font-bold text-[#E6FAFF]">
                          {data.user.name}
                        </h3>
                        <p className="truncate font-mono text-xs text-[#22D3EE]">
                          @{data.user.login}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#E6FAFF]/75">
                      {data.user.bio ||
                        "Public GitHub profile synced directly from the official GitHub REST API."}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="rounded-xl border border-[#22D3EE]/15 bg-[#071923]/70 p-3.5">
                        <p className="flex items-center gap-1.5 text-xs text-[#E6FAFF]/70">
                          <BookMarked
                            className="h-3.5 w-3.5 text-[#22D3EE]"
                            aria-hidden="true"
                          />
                          Repositories
                        </p>
                        <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#E6FAFF]">
                          {data.stats.publicRepos}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#22D3EE]/15 bg-[#071923]/70 p-3.5">
                        <p className="flex items-center gap-1.5 text-xs text-[#E6FAFF]/70">
                          <Star
                            className="h-3.5 w-3.5 text-[#5EEAD4]"
                            aria-hidden="true"
                          />
                          Total Stars
                        </p>
                        <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#E6FAFF]">
                          {data.stats.totalStars}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#22D3EE]/15 bg-[#071923]/70 p-3.5">
                        <p className="flex items-center gap-1.5 text-xs text-[#E6FAFF]/70">
                          <Users
                            className="h-3.5 w-3.5 text-[#22D3EE]"
                            aria-hidden="true"
                          />
                          Followers
                        </p>
                        <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#E6FAFF]">
                          {data.stats.followers}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#22D3EE]/15 bg-[#071923]/70 p-3.5">
                        <p className="flex items-center gap-1.5 text-xs text-[#E6FAFF]/70">
                          <GitFork
                            className="h-3.5 w-3.5 text-[#5EEAD4]"
                            aria-hidden="true"
                          />
                          Following
                        </p>
                        <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#E6FAFF]">
                          {data.stats.following}
                        </p>
                      </div>
                    </div>

                    <a
                      href={data.user.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#22D3EE]/25 bg-[#071923]/80 px-4 py-2.5 text-xs font-semibold text-[#E6FAFF] transition-colors hover:border-[#5EEAD4]/60 hover:bg-[#22D3EE]/15"
                    >
                      View GitHub Profile
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* Public Activity Graph & Top Repos */}
              <div className="space-y-7 lg:col-span-8">
                {/* 12-week Public Event Graph */}
                <ScrollReveal delay={0.05}>
                  <div className="glass-panel rounded-3xl p-6 sm:p-7">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#E6FAFF]">
                          Recent Public Event Graph (Last 12 Weeks)
                        </h3>
                        <p className="mt-0.5 text-xs text-[#E6FAFF]/70">
                          Derived from live GitHub public events API (
                          {data.stats.recentPublicEvents} recent public events)
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-[#E6FAFF]/70">
                        <span>Less</span>
                        <span className="h-3 w-3 rounded-sm border border-[#22D3EE]/15 bg-[#E6FAFF]/[0.06]" />
                        <span className="h-3 w-3 rounded-sm border border-[#22D3EE]/45 bg-[#22D3EE]/35" />
                        <span className="h-3 w-3 rounded-sm border border-[#5EEAD4]/60 bg-[#5EEAD4]/60" />
                        <span className="h-3 w-3 rounded-sm border border-[#E6FAFF]/70 bg-[#22D3EE]/95" />
                        <span>More</span>
                      </div>
                    </div>

                    <div className="overflow-x-auto pb-1">
                      <div className="inline-grid grid-flow-col gap-1.5">
                        {data.activityWeeks.map((week, wIdx) => (
                          <div key={wIdx} className="grid grid-rows-7 gap-1.5">
                            {week.map((day) => (
                              <div
                                key={day.date}
                                title={`${day.date}: ${day.count} public event${day.count === 1 ? "" : "s"}`}
                                className={`h-3.5 w-3.5 rounded-[4px] border transition-transform hover:scale-125 ${activityCellColor(
                                  day.count
                                )}`}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Public Repositories */}
                <ScrollReveal delay={0.1}>
                  <div className="glass-panel rounded-3xl p-6 sm:p-7">
                    <h3 className="mb-5 font-[family-name:var(--font-display)] text-base font-bold text-[#E6FAFF]">
                      Public Repositories
                    </h3>

                    {data.repos.length === 0 ? (
                      <p className="text-sm text-[#E6FAFF]/70">
                        No public repositories found for this GitHub account yet.
                      </p>
                    ) : (
                      <div className="grid gap-4 sm:grid-cols-2">
                        {data.repos.map((repo) => (
                          <a
                            key={repo.id}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col justify-between rounded-2xl border border-[#22D3EE]/15 bg-[#071923]/65 p-4 transition-all hover:border-[#5EEAD4]/55 hover:bg-[#0D2935]"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate font-mono text-sm font-semibold text-[#E6FAFF] group-hover:text-[#22D3EE]">
                                  {repo.name}
                                </span>
                                <ExternalLink
                                  className="h-3.5 w-3.5 shrink-0 text-[#E6FAFF]/50 group-hover:text-[#5EEAD4]"
                                  aria-hidden="true"
                                />
                              </div>
                              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#E6FAFF]/70">
                                {repo.description ||
                                  "Public repository on GitHub."}
                              </p>
                            </div>

                            <div className="mt-3.5 flex items-center gap-4 font-mono text-[11px] text-[#E6FAFF]/70">
                              {repo.language && (
                                <span className="text-[#5EEAD4]">
                                  {repo.language}
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1">
                                <Star
                                  className="h-3 w-3 text-[#22D3EE]"
                                  aria-hidden="true"
                                />
                                {repo.stars}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <GitFork
                                  className="h-3 w-3 text-[#5EEAD4]"
                                  aria-hidden="true"
                                />
                                {repo.forks}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        )}

        {/* Graceful Fallback State */}
        {!loading && data && !data.available && (
          <ScrollReveal>
            <div className="glass-panel rounded-3xl p-7 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#22D3EE]/35 bg-[#22D3EE]/15 text-[#22D3EE]">
                    <AlertCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#E6FAFF]">
                      Live GitHub Telemetry Unavailable
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#E6FAFF]/75">
                      {data.message} No fabricated statistics are displayed.
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => triggerFetch(activeUsername)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/25 bg-[#071923] px-4 py-2 text-xs font-semibold text-[#E6FAFF] hover:border-[#5EEAD4]/60"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Retry
                  </button>
                  <a
                    href={`https://github.com/${encodeURIComponent(activeUsername)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#22D3EE]/20 px-4 py-2 text-xs font-semibold text-[#E6FAFF] ring-1 ring-inset ring-[#22D3EE]/40"
                  >
                    Open GitHub
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Project & Open Source Highlights */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {github.openSourceHighlights.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.05}>
              <div className="glass-panel glass-panel-hover h-full rounded-2xl p-6">
                <p className="font-mono text-xs text-[#5EEAD4]">
                  0{idx + 1} / FEATURED WORK
                </p>
                <h4 className="mt-2.5 font-[family-name:var(--font-display)] text-base font-semibold text-[#E6FAFF]">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#E6FAFF]/75">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
