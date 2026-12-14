import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { Reveal } from "./effects";
import Icon from "./Icon";

const langColors = { PHP: "#8892bf", HTML: "#e34c26", "C++": "#f34b7d", JavaScript: "#f1e05a", CSS: "#563d7c", C: "#555555", Python: "#3572a5" };

function timeAgo(date) {
  const days = Math.floor((Date.now() - new Date(date)) / 86400000);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
}

// Loads my public repositories straight from the GitHub API, so this panel is always up to date.
export default function GitHubLive() {
  const [state, setState] = useState({ loading: true, repos: [], user: null, error: false });

  useEffect(() => {
    const controller = new AbortController();
    const base = `https://api.github.com/users/${profile.githubUser}`;
    Promise.all([
      fetch(base, { signal: controller.signal }).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
      fetch(`${base}/repos?sort=updated&per_page=100`, { signal: controller.signal }).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    ])
      .then(([user, repos]) => setState({ loading: false, user, repos: repos
            // Hide forks, the profile repo and empty repos. Repos with a description come first.
            .filter((r) => !r.fork && r.name !== profile.githubUser && (r.description || r.language))
            .sort((a, b) => Boolean(b.description) - Boolean(a.description)), error: false }))
      .catch((err) => {
        if (err?.name !== "AbortError") setState((s) => ({ ...s, loading: false, error: true }));
      });
    return () => controller.abort();
  }, []);

  const counts = {};
  state.repos.forEach((r) => r.language && (counts[r.language] = (counts[r.language] || 0) + 1));
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  return (
    <Reveal className="mt-6">
      <div className="glass rounded-3xl p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            <h3 className="font-display text-xl font-semibold">Live from GitHub</h3>
          </div>
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary">
            <Icon name="github" size={16} />@{profile.githubUser}
          </a>
        </div>

        {state.loading && (
          <div className="grid gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-24 animate-pulse rounded-2xl bg-surface" />
            ))}
          </div>
        )}

        {state.error && (
          <p className="text-muted">
            GitHub didn't answer just now. You can still see everything on{" "}
            <a className="text-primary underline" href={profile.github} target="_blank" rel="noreferrer">my GitHub profile</a>.
          </p>
        )}

        {!state.loading && !state.error && (
          <>
            {total > 0 && (
              <div className="mb-6">
                <div className="flex h-2.5 overflow-hidden rounded-full">
                  {langs.map(([lang, n]) => (
                    <span key={lang} style={{ width: `${(n / total) * 100}%`, background: langColors[lang] || "var(--primary)" }} title={lang} />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                  {langs.map(([lang, n]) => (
                    <span key={lang} className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: langColors[lang] || "var(--primary)" }} />
                      {lang} <span className="opacity-60">{Math.round((n / total) * 100)}%</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {state.repos.slice(0, 6).map((r) => (
                <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="group rounded-2xl bg-surface p-4 ring-1 ring-line transition hover:-translate-y-1 hover:ring-primary/50">
                  <p className="flex items-center justify-between gap-2 font-mono text-sm font-semibold">
                    <span className="truncate">{r.name}</span>
                    <Icon name="external" size={14} className="shrink-0 text-muted transition group-hover:text-primary" />
                  </p>
                  <p className="mt-1 line-clamp-2 min-h-10 text-sm text-muted">{r.description || "No description yet."}</p>
                  <p className="mt-3 flex items-center gap-3 text-xs text-muted">
                    {r.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full" style={{ background: langColors[r.language] || "var(--primary)" }} />
                        {r.language}
                      </span>
                    )}
                    <span>updated {timeAgo(r.pushed_at)}</span>
                  </p>
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted">{state.user?.public_repos ?? state.repos.length} public repositories in total.</p>
          </>
        )}
      </div>
    </Reveal>
  );
}
