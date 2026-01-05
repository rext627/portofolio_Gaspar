import Link from "next/link";
import RecommendWidget from "@/components/ai/RecommendWidget";
import ContactForm from "@/components/contact/ContactForm";

export default function Home() {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-white/5 blur-3xl" />
        <div className="absolute top-44 right-1/4 h-[420px] w-[420px] rounded-full bg-white/5 blur-3xl" />
      </div>

      <section className="relative mx-auto max-w-6xl px-6 py-20">
        {/* badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-white/80" />
          Next.js • AI Portfolio • Full-stack
        </div>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-6xl">
          Gaspar Ferdiansyah
        </h1>

        <p className="mt-4 max-w-2xl text-base text-white/70 md:text-lg">
          Full-stack Web Developer yang fokus bikin{" "}
          <span className="text-white">dashboard enterprise</span>,{" "}
          <span className="text-white">web app</span>, dan{" "}
          <span className="text-white">UI modern</span>. Stack: Next.js,
          PHP/CI3, MySQL.
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black hover:opacity-90 transition"
          >
            View Projects
          </Link>

          <Link
            href="/playground"
            className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
          >
            Try AI Playground
          </Link>

          <a
            href="#contact"
            className="rounded-2xl border border-white/15 px-5 py-3 text-sm font-semibold text-white/70 hover:text-white hover:bg-white/5 transition"
          >
            Contact
          </a>
        </div>

        {/* mini highlights */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="text-sm font-semibold">Enterprise UI</div>
            <p className="mt-2 text-sm text-white/70">
              Dashboard rapi, tabel kuat, filter jelas, dan UX “banking feel”.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="text-sm font-semibold">Web App</div>
            <p className="mt-2 text-sm text-white/70">
              Booking, admin panel, laporan, auth/roles, integrasi API.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="text-sm font-semibold">AI Features</div>
            <p className="mt-2 text-sm text-white/70">
              Chat “Ask about me” + project recommender (persona-based).
            </p>
          </div>
        </div>

        {/* Recommender */}
        <RecommendWidget />
        <ContactForm />

        {/* Anchor target for contact */}
        <div id="contact" className="h-10" />
      </section>
    </main>
  );
}
