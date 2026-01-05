"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-3xl font-extrabold tracking-tight">404</h1>
      <p className="mt-3 text-white/70">Project tidak ditemukan.</p>
      <Link
        href="/projects"
        className="mt-6 inline-block rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black"
      >
        Back to Projects
      </Link>
    </main>
  );
}
