import MotionInView from "@/components/ui/MotionInView";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import { valueProps } from "@/lib/portfolio-data";

export default function WhatIBringSection() {
  return (
    <section id="what-i-bring" className="section-pad section-divider">
      <Container>
        <SectionHeading
          eyebrow="What I Bring"
          title="High-leverage engineering strengths for modern product teams"
          description="A concise view of how I contribute to velocity, reliability, and technical depth."
          className="max-w-none"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {valueProps.map((item, index) => (
            <MotionInView key={item.title} delay={index * 0.06}>
              <article className="glass accent-glow h-full rounded-2xl p-5 transition duration-300 hover:-translate-y-1.5 hover:border-[var(--brand)]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(145,209,158,0.75)] bg-[rgba(255,255,255,0.92)] text-xs font-semibold tracking-[0.08em] text-[var(--brand-strong)]">
                  {item.icon}
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-7 text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                  {item.description}
                </p>
              </article>
            </MotionInView>
          ))}
        </div>
      </Container>
    </section>
  );
}
