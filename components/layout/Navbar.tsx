import Link from "next/link";
import Container from "./container";

const nav = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/playground", label: "AI Playground" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070A13]/70 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-white/80" />
            <span className="font-semibold">Gaspar</span>
            <span className="text-white/40">• Portfolio</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-white">
                {n.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/projects"
            className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
          >
            View Work
          </Link>
        </div>
      </Container>
    </header>
  );
}
