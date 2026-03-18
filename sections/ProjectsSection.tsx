import MotionInView from "@/components/ui/MotionInView";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import Pill from "@/components/ui/Pill";
import { projects } from "@/lib/portfolio-data";

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-pad section-divider">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Execution-focused projects with measurable business impact"
          description="Interactive case-study cards highlighting architecture choices, metrics, and outcomes."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <MotionInView key={project.title} delay={index * 0.08}>
              <article
                className={`glass accent-glow group flex h-full flex-col rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-[var(--brand)] ${
                  project.featured ? "ring-1 ring-[rgba(76,181,255,0.35)]" : ""
                }`}
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold leading-8 text-[var(--text)]">{project.title}</h3>
                  {project.featured ? (
                    <span className="rounded-full border border-[rgba(255,176,132,0.7)] bg-[rgba(255,243,235,0.95)] px-3 py-1 text-xs font-semibold tracking-[0.08em] text-[#d97745]">
                      Featured
                    </span>
                  ) : null}
                </div>

                <p className="mb-4 rounded-xl border border-[rgba(145,209,158,0.62)] bg-[rgba(255,255,255,0.9)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--brand-strong)]">
                  {project.metric}
                </p>

                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-2xl border border-[rgba(145,209,158,0.58)] bg-[rgba(255,255,255,0.88)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.11em] text-[var(--brand-strong)]">
                    Impact
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">{project.impact}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <Pill key={`${project.title}-${item}`} label={item} />
                  ))}
                </div>

              </article>
            </MotionInView>
          ))}
        </div>
      </Container>
    </section>
  );
}
