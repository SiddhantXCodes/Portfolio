"use client";

import { useEffect, useState } from "react";
import { Eye, GitFork, Star } from "lucide-react";

const REPO = "SiddhantXCodes/Portfolio";

const VIEWS_URL =
  "https://countapi.mileshilliard.com/api/v1/hit/siddhant-mishra-portfolio-site-views";

type Stats = {
  views: number | null;
  stars: number | null;
  forks: number | null;
};

/*
 * The view counter increments once per page load, so the request is shared
 * across mounts (React strict mode runs effects twice in development).
 */
let viewsPromise: Promise<number | null> | null = null;

function countView(): Promise<number | null> {
  if (!viewsPromise) {
    viewsPromise = fetch(VIEWS_URL, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const value = Number(data?.value);
        return Number.isFinite(value) ? value : null;
      })
      .catch(() => null);
  }
  return viewsPromise;
}

function format(n: number | null) {
  return n === null ? "—" : n.toLocaleString("en-US");
}

export default function RepoStats() {
  const [stats, setStats] = useState<Stats>({ views: null, stars: null, forks: null });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const [views, repo] = await Promise.all([
        countView(),
        fetch(`https://api.github.com/repos/${REPO}`, {
          headers: { Accept: "application/vnd.github+json" },
        })
          .then((res) => (res.ok ? res.json() : null))
          .catch(() => null),
      ]);

      if (cancelled) return;

      setStats({
        views,
        stars: typeof repo?.stargazers_count === "number" ? repo.stargazers_count : null,
        forks: typeof repo?.forks_count === "number" ? repo.forks_count : null,
      });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <span
        className="gh-btn-ghost inline-flex"
        title="Total page views on this site"
        aria-label={`${format(stats.views)} page views`}
      >
        <Eye size={14} />
        <span className="hidden sm:inline">Views</span>
        <b className="text-[var(--text)] sm:ml-1">{format(stats.views)}</b>
      </span>
      <a
        href={`https://github.com/${REPO}/fork`}
        target="_blank"
        rel="noopener noreferrer"
        className="gh-btn-ghost hidden md:inline-flex"
        title="Fork this repository"
      >
        <GitFork size={14} /> Fork <b className="ml-1 text-[var(--text)]">{format(stats.forks)}</b>
      </a>
      <a
        href={`https://github.com/${REPO}/stargazers`}
        target="_blank"
        rel="noopener noreferrer"
        className="gh-btn-ghost hidden sm:inline-flex"
        title="Star this repository on GitHub"
      >
        <Star size={14} /> Star <b className="ml-1 text-[var(--text)]">{format(stats.stars)}</b>
      </a>
    </>
  );
}
