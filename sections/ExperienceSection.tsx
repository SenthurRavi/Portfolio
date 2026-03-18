"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import MotionInView from "@/components/ui/MotionInView";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import { experiences } from "@/lib/portfolio-data";

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const isTimelineVisible = useInView(timelineRef, { once: true, amount: 0.3 });

  return (
    <section id="experience" className="section-pad section-divider">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Career timeline"
          description="Progressive timeline reveal with role-specific highlights."
        />

        <div ref={timelineRef} className="relative ml-3 pl-8">
          <span className="absolute bottom-0 left-0 top-0 w-[1px] bg-[rgba(145,209,158,0.48)]" />
          <motion.span
            initial={{ scaleY: 0 }}
            animate={{ scaleY: isTimelineVisible ? 1 : 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-gradient-to-b from-[var(--brand)] via-[var(--accent)] to-transparent"
          />
          {experiences.map((experience, index) => (
            <MotionInView key={experience.role} delay={index * 0.08} className="group mb-10">
              <article className="glass accent-glow relative rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand)]">
                <span className="absolute -left-[2.9rem] top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(145,209,158,0.75)] bg-[rgba(255,255,255,0.92)] text-[10px] font-semibold tracking-[0.1em] text-[var(--brand-strong)] shadow-[0_0_18px_var(--glow)]">
                  {experience.icon}
                </span>
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--brand-strong)]">
                  {experience.duration}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[var(--text)]">
                  {experience.role}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{experience.company}</p>

                <div className="mt-4 max-h-20 overflow-hidden transition-all duration-500 ease-out group-hover:max-h-96">
                  <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                    {experience.details.map((detail) => (
                      <li key={detail} className="flex gap-2 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </MotionInView>
          ))}
        </div>
      </Container>
    </section>
  );
}
