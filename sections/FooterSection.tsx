import Container from "@/components/ui/Container";
import { contactLinks } from "@/lib/portfolio-data";

export default function FooterSection() {
  return (
    <footer className="border-t border-[rgba(145,209,158,0.55)] py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-[var(--text-muted)] sm:flex-row">
        <p>© {new Date().getFullYear()} Senthur Ravi. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a
            className="focus-ring transition hover:text-[var(--brand)]"
            href={contactLinks.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="focus-ring transition hover:text-[var(--brand)]"
            href={contactLinks.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a className="focus-ring transition hover:text-[var(--brand)]" href={contactLinks.email}>
            Email
          </a>
        </div>
      </Container>
    </footer>
  );
}
