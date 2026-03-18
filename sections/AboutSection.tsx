import MotionInView from "@/components/ui/MotionInView";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import { aboutHighlights } from "@/lib/portfolio-data";

export default function AboutSection() {
  return (
    <section id="about" className="section-pad section-divider border-t border-[rgba(145,209,158,0.55)]">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Building reliable systems where backend engineering meets data intelligence"
          description="A concise overview of my technical depth, impact, and engineering approach."
          className="max-w-none"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <MotionInView className="glass h-full rounded-3xl p-6 sm:p-8">
            <div className="space-y-5 text-base leading-8 text-[var(--text-muted)] sm:text-lg">
              <p>
                I&apos;m a Computer Science graduate currently pursuing my Master&apos;s at
                the University of Texas at Dallas, with a strong focus on{" "}
                <span className="font-semibold text-[var(--brand-strong)]">
                  backend engineering and distributed systems
                </span>.
              </p>
              <p>
                I specialize in building scalable backend services using{" "}
                <span className="font-semibold text-[var(--brand)]">
                  Java, Spring Boot, and PostgreSQL
                </span>
                , with a strong emphasis on{" "}
                <span className="font-semibold text-[var(--accent)]">
                  API design, data modeling, and system performance
                </span>
                .
              </p>
              <p>
                I&apos;ve designed and optimized REST APIs handling thousands of users,
                improved database performance by up to{" "}
                <span className="font-semibold text-[var(--brand-strong)]">40%</span>{" "}
                through indexing and query tuning, and built secure,
                production-ready systems with{" "}
                <span className="font-semibold text-[var(--brand)]">
                  role-based access control and audit logging
                </span>
                .
              </p>
              <p>
                Beyond backend systems, I also work with data pipelines and
                cloud-native tools like{" "}
                <span className="font-semibold text-[var(--accent)]">
                  AWS, Docker, and Kubernetes
                </span>{" "}
                to build end-to-end applications that are scalable, reliable,
                and deployment-ready.
              </p>
            </div>
          </MotionInView>

          <MotionInView className="glass h-full rounded-3xl p-6 sm:p-8" delay={0.08}>
            <h3 className="text-xl font-semibold leading-8 text-[var(--text)]">Core Strengths</h3>
            <ul className="mt-4 space-y-3 text-base leading-8 text-[var(--text-muted)]">
              {aboutHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-[var(--brand)]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-2xl border border-[rgba(145,209,158,0.6)] bg-[rgba(255,255,255,0.86)] p-4">
              <p className="text-sm leading-7 text-[var(--text-muted)]">
                I focus on systems that combine{" "}
                <span className="font-medium text-[var(--text)]">
                  scalability, observability, and real-world delivery speed.
                </span>
              </p>
            </div>
          </MotionInView>
        </div>
      </Container>
    </section>
  );
}
