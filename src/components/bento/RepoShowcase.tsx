"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { GITHUB_PROFILE_URL, OPEN_SOURCE_REPOS } from "@/data/projects";
import type { RepoCategory } from "@/types/portfolio";

type RepoFilter = "All" | RepoCategory;

const FILTERS: readonly RepoFilter[] = ["All", "Analytics", "Systems", "Search & AI"];

const LANGUAGE_DOT: Record<string, string> = {
  Python: "bg-[#3572A5]",
  Java: "bg-[#B07219]",
  C: "bg-[#555555]",
  "Power BI": "bg-[#F2C811]",
};

export function RepoShowcase() {
  const [filter, setFilter] = useState<RepoFilter>("All");

  const repos =
    filter === "All"
      ? OPEN_SOURCE_REPOS
      : OPEN_SOURCE_REPOS.filter((repo) => repo.category === filter);

  return (
    <section id="repositories" aria-label="Public code repositories" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
            Code on GitHub
          </h2>
          <p className="mt-1 text-sm text-[#4B5563]">
            Public repositories you can clone, run and read line by line.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter repositories"
          className="inline-flex w-fit flex-wrap gap-1 rounded-xl border border-[#E5E7EB] bg-white p-1"
        >
          {FILTERS.map((item) => {
            const active = item === filter;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? "bg-[#111827] text-white"
                    : "text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {repos.map((repo) => (
            <motion.a
              layout
              key={repo.name}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${repo.name} on GitHub (opens in a new tab)`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:border-gray-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-0.5 font-mono text-[11px] text-[#4B5563]">
                    {repo.category}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#4B5563] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 break-words font-mono text-sm font-semibold text-[#111827] group-hover:text-[#2563EB]">
                  {repo.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{repo.summary}</p>

                <ul className="mt-4 space-y-1">
                  {repo.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-[#111827]">
                      <span className="h-1 w-1 rounded-full bg-[#2563EB]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[#E5E7EB] pt-4">
                <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#111827]">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${LANGUAGE_DOT[repo.language] ?? "bg-[#9CA3AF]"}`}
                    aria-hidden="true"
                  />
                  {repo.language}
                </span>
                {repo.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[10.5px] text-[#4B5563]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}

          <motion.a
            layout
            key="all-repos"
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="All repositories on GitHub (opens in a new tab)"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="group flex min-h-[180px] flex-col items-start justify-between rounded-2xl border border-dashed border-[#D1D5DB] bg-[#F5F3EE] p-6 transition-all duration-200 hover:border-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111827] text-white">
              <FolderGit2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#111827]">All repositories</p>
              <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-[#2563EB]">
                github.com/jaimin-valand
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
            </div>
          </motion.a>
        </AnimatePresence>
      </div>
    </section>
  );
}
