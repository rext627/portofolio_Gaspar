import Container from "./container";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 py-10 text-sm text-white/60">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>© {year} Gaspar Ferdiansyah. Built with Next.js.</div>
          <div className="flex gap-4">
            <a
              className="hover:text-white"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="hover:text-white"
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a className="hover:text-white" href="mailto:you@example.com">
              Email
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
