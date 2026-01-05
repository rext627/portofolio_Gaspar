import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) return notFound();

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Link href="/projects" className="text-sm text-white/70 hover:text-white">
        ← Back to Projects
      </Link>

      <h1 className="mt-6 text-3xl font-extrabold tracking-tight">
        {project.title}
      </h1>
      <p className="mt-3 text-white/70">{project.desc}</p>

      {/* Tags */}
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 px-2 py-1 text-[11px] text-white/70"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-6 flex flex-wrap gap-3">
        {project.link && (
          <a
            href={project.link}
            className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-black hover:opacity-90"
          >
            Open Demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 hover:bg-white/10"
          >
            GitHub
          </a>
        )}
      </div>

      {/* Highlights */}
      <section className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-sm font-semibold">Highlights</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/70">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      {/* Screenshots */}
      {project.screenshots?.length ? (
        <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <h2 className="text-sm font-semibold">Screenshots</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {project.screenshots.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt={project.title}
                className="rounded-2xl border border-white/10"
              />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
