import Container from "./container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-white/10">
      <Container>
        <div className="flex flex-col gap-3 py-10 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-white/60">
            © {year} Gaspar Ferdiansyah. Built with Next.js.
          </p>

          <div className="flex gap-4 text-sm">
            <a
              className="text-white/60 hover:text-white"
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="text-white/60 hover:text-white"
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="text-white/60 hover:text-white"
              href="mailto:you@example.com"
            >
              Email
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
