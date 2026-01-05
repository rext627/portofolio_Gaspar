"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Goal, Persona } from "@/data/projects";
import { recommendProjects } from "@/lib/recommend";

const personas: { value: Persona; label: string; hint: string }[] = [
  { value: "HR", label: "HR", hint: "lihat impact & konsistensi" },
  { value: "Client", label: "Client", hint: "lihat value bisnis" },
  { value: "Dev", label: "Developer", hint: "lihat sisi teknis" },
];

const goals: { value: Goal; label: string }[] = [
  { value: "Hiring", label: "Hiring" },
  { value: "Build MVP", label: "Build MVP" },
  { value: "Improve UI", label: "Improve UI" },
  { value: "Scale", label: "Scale" },
];

export default function RecommendWidget() {
  const [persona, setPersona] = useState<Persona>("Client");
  const [goal, setGoal] = useState<Goal>("Build MVP");

  const rec = useMemo(
    () => recommendProjects(persona, goal, 3),
    [persona, goal]
  );

  return (
    <section className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-xl font-bold">Smart Project Recommender</h2>
          <p className="mt-1 text-sm text-white/70">
            Pilih persona & goal, nanti muncul 3 project paling relevan.
          </p>
        </div>
        <div className="text-xs text-white/50">rule-based • fast • stable</div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
          <div className="text-sm font-semibold">Persona</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {personas.map((p) => (
              <button
                key={p.value}
                onClick={() => setPersona(p.value)}
                className={[
                  "rounded-full border px-3 py-2 text-xs transition",
                  persona === p.value
                    ? "border-white/30 bg-white/15 text-white"
                    : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10",
                ].join(" ")}
              >
                {p.label} <span className="text-white/40">• {p.hint}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 text-sm font-semibold">Goal</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {goals.map((g) => (
              <button
                key={g.value}
                onClick={() => setGoal(g.value)}
                className={[
                  "rounded-full border px-3 py-2 text-xs transition",
                  goal === g.value
                    ? "border-white/30 bg-white/15 text-white"
                    : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10",
                ].join(" ")}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold">Recommended</div>
            <div className="text-xs text-white/50">
              {persona} • {goal}
            </div>
          </div>

          <div className="mt-4 grid gap-3">
            {rec.map((p) => (
              <Link
                key={p.id}
                href={p.link ?? `/projects/${p.id}`}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition"
              >
                <div className="text-sm font-semibold">{p.title}</div>
                <div className="mt-1 text-xs text-white/70">{p.desc}</div>
                <div className="mt-2 text-xs text-white/50">
                  {(p as any).reason}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.slice(0, 4).map((t) => (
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
          </div>
        </div>
      </div>
    </section>
  );
}
