"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const t = new Set<string>();
    projects.forEach((p) => p.tags.forEach((x) => t.add(x)));
    return Array.from(t).sort();
  }, []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const q = query.toLowerCase();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));

      const matchTag = !tag || p.tags.includes(tag);

      return matchQuery && matchTag;
    });
  }, [query, tag]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-extrabold tracking-tight">Projects</h1>
      <p className="mt-2 text-white/70">
        Filter project berdasarkan kebutuhan atau teknologi.
      </p>

      {/* Search + filter */}
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari: dashboard, booking, CI3, Next.js..."
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 md:max-w-md"
        />

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTag(null)}
            className={`rounded-full px-3 py-1 text-xs border transition ${
              !tag
                ? "border-white/30 bg-white/15"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            All
          </button>

          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`rounded-full px-3 py-1 text-xs border transition ${
                tag === t
                  ? "border-white/30 bg-white/15"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {filtered.map((p) => (
          <Link
            key={p.id}
            href={`/projects/${p.id}`}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur hover:bg-white/10 transition"
          >
            <div className="text-sm font-semibold">{p.title}</div>
            <div className="mt-2 text-sm text-white/70">{p.desc}</div>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 px-2 py-1 text-[11px] text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full text-white/50">
            Tidak ada project yang cocok.
          </div>
        )}
      </div>
    </main>
  );
}
