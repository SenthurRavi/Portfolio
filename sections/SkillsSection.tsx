"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MotionInView from "@/components/ui/MotionInView";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import { skillGroups } from "@/lib/portfolio-data";

type HoveredSkill = {
  group: string;
  skill: string;
};

const skillIconMap: Record<string, { logo: string; alt: string }> = {
  Java: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    alt: "Java logo"
  },
  "Spring Boot": {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
    alt: "Spring Boot logo"
  },
  "REST APIs": {
    logo: "https://cdn.simpleicons.org/swagger/85EA2D",
    alt: "REST API icon"
  },
  "Spring Security": {
    logo: "https://cdn.simpleicons.org/springsecurity/6DB33F",
    alt: "Spring Security logo"
  },
  Microservices: {
    logo: "https://cdn.simpleicons.org/dotnet/512BD4",
    alt: "Microservices icon"
  },
  PySpark: {
    logo: "https://cdn.simpleicons.org/apachespark/E25A1C",
    alt: "PySpark logo"
  },
  Kafka: {
    logo: "https://cdn.simpleicons.org/apachekafka/FFFFFF",
    alt: "Kafka logo"
  },
  Snowflake: {
    logo: "https://cdn.simpleicons.org/snowflake/29B5E8",
    alt: "Snowflake logo"
  },
  dbt: {
    logo: "https://cdn.simpleicons.org/dbt/FF694B",
    alt: "dbt logo"
  },
  SQL: {
    logo: "https://cdn.simpleicons.org/postgresql/4169E1",
    alt: "SQL database logo"
  },
  PostgreSQL: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    alt: "PostgreSQL logo"
  },
  MongoDB: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    alt: "MongoDB logo"
  },
  MySQL: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    alt: "MySQL logo"
  },
  "Data Modeling": {
    logo: "https://cdn.simpleicons.org/mysql/4479A1",
    alt: "Data modeling icon"
  },
  AWS: {
    logo: "https://cdn.simpleicons.org/amazonwebservices/FF9900",
    alt: "AWS logo"
  },
  Docker: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    alt: "Docker logo"
  },
  Kubernetes: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    alt: "Kubernetes logo"
  },
  Helm: {
    logo: "https://cdn.simpleicons.org/helm/0F1689",
    alt: "Helm logo"
  },
  "CI/CD": {
    logo: "https://cdn.simpleicons.org/githubactions/2088FF",
    alt: "CI CD logo"
  },
  Monitoring: {
    logo: "https://cdn.simpleicons.org/grafana/F46800",
    alt: "Monitoring icon"
  },
  LLM: {
    logo: "https://cdn.simpleicons.org/openai/10A37F",
    alt: "LLM icon"
  },
  LLMs: {
    logo: "https://cdn.simpleicons.org/openai/10A37F",
    alt: "LLM icon"
  },
  RAG: {
    logo: "https://cdn.simpleicons.org/langchain/1C3C3C",
    alt: "RAG icon"
  },
  NLP: {
    logo: "https://cdn.simpleicons.org/spacy/09A3D5",
    alt: "NLP icon"
  },
  "Prompt Engineering": {
    logo: "https://cdn.simpleicons.org/huggingface/FFD21E",
    alt: "Prompt Engineering icon"
  },
  "AI Workflows": {
    logo: "https://cdn.simpleicons.org/n8n/EA4B71",
    alt: "AI workflows icon"
  },
  "Data Structures and Algorithms": {
    logo: "https://cdn.simpleicons.org/leetcode/FFA116",
    alt: "Data structures and algorithms icon"
  },
  DBMS: {
    logo: "https://cdn.simpleicons.org/mysql/4479A1",
    alt: "DBMS icon"
  },
  "Computer Networks": {
    logo: "https://cdn.simpleicons.org/cisco/1BA0D7",
    alt: "Computer networks icon"
  },
  "Operating Systems": {
    logo: "https://cdn.simpleicons.org/linux/FCC624",
    alt: "Operating systems icon"
  },
  "System Design": {
    logo: "https://cdn.simpleicons.org/diagramsdotnet/F08705",
    alt: "System design icon"
  }
};

const categoryIconMap: Record<string, string> = {
  Backend: "BE",
  "Data Engineering": "DE",
  "Cloud and DevOps": "CD",
  Databases: "DB",
  "Core Computer Science": "CS",
  "AI and Automation": "AI"
};

export default function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<HoveredSkill | null>(null);

  const hoveredLogo = useMemo(() => {
    if (!hoveredSkill) {
      return null;
    }

    return skillIconMap[hoveredSkill.skill] ?? null;
  }, [hoveredSkill]);

  return (
    <section id="skills" className="section-pad section-divider">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Backend, data, cloud, and AI capabilities in one execution stack"
          description="Hover any skill to preview the technology symbol and focus area."
          className="max-w-none"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <MotionInView key={group.title} delay={index * 0.05}>
              <article className="glass accent-glow relative rounded-2xl p-5 transition duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[var(--text)]">{group.title}</h3>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(145,209,158,0.72)] bg-[rgba(255,255,255,0.9)] text-[10px] font-semibold tracking-[0.08em] text-[var(--brand-strong)]">
                    {categoryIconMap[group.title] ?? "SK"}
                  </span>
                </div>

                <AnimatePresence>
                  {hoveredSkill?.group === group.title && hoveredLogo ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 8 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="pointer-events-none absolute right-4 top-4 z-10 flex items-center gap-2 rounded-xl border border-[rgba(145,209,158,0.72)] bg-[rgba(255,255,255,0.94)] px-3 py-2 shadow-[0_10px_30px_-18px_rgba(76,181,255,0.45)]"
                    >
                      <img
                        src={hoveredLogo.logo}
                        alt={hoveredLogo.alt}
                        className="h-6 w-6"
                        loading="lazy"
                      />
                      <span className="text-xs font-medium text-[var(--text)]">
                        {hoveredSkill.skill}
                      </span>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <div className="mt-2 text-xs text-[var(--text-muted)]">
                  {group.skills.length} core capabilities
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <button
                      key={`${group.title}-${skill}`}
                      type="button"
                      onMouseEnter={() => setHoveredSkill({ group: group.title, skill })}
                      onMouseLeave={() => setHoveredSkill(null)}
                      onFocus={() => setHoveredSkill({ group: group.title, skill })}
                      onBlur={() => setHoveredSkill(null)}
                      className="focus-ring rounded-full border border-[rgba(145,209,158,0.72)] bg-[rgba(255,255,255,0.88)] px-3 py-1 text-xs text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand-strong)]"
                    >
                      {skill}
                    </button>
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
