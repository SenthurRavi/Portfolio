"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const typedRoles = ["Backend Engineer", "Data Engineer", "AI Systems"];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = typedRoles[roleIndex];
    const canDelete = typedText.length > 0;
    const canType = typedText.length < currentRole.length;

    const timeout = setTimeout(
      () => {
        if (!isDeleting && canType) {
          setTypedText(currentRole.slice(0, typedText.length + 1));
          return;
        }

        if (!isDeleting && !canType) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && canDelete) {
          setTypedText(currentRole.slice(0, typedText.length - 1));
          return;
        }

        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % typedRoles.length);
      },
      !isDeleting && canType ? 70 : isDeleting ? 40 : 1200
    );

    return () => clearTimeout(timeout);
  }, [isDeleting, roleIndex, typedText]);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-24">
      <div className="pointer-events-none absolute inset-0">
        <motion.span
          className="absolute left-[6%] top-[20%] h-24 w-24 rounded-full bg-[rgba(76,181,255,0.18)] blur-2xl"
          animate={{ y: [0, -20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute right-[16%] top-[28%] h-20 w-20 rounded-full bg-[rgba(255,176,132,0.18)] blur-2xl"
          animate={{ y: [0, 14, 0], x: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <Container className="grid items-center gap-14 md:grid-cols-[1.25fr_0.75fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[rgba(145,209,158,0.72)] bg-[rgba(255,255,255,0.88)] px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)] animate-pulse-soft" />
            Portfolio
          </p>
          <motion.h1
            className="max-w-4xl whitespace-nowrap text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
          >
            <motion.span
              className="inline-block"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            >
              Hi, I&apos;m Senthur Ravi
            </motion.span>
          </motion.h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--text)]/95 sm:text-xl">
            I build scalable backend systems, data platforms, and AI-powered workflows that turn complex data into real-world impact.
          </p>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.17em] text-[var(--brand)] sm:text-base">
            Software Engineer | Backend | Data Engineering | AI Systems
          </p>

          <p className="mt-4 flex min-h-8 items-center text-lg font-medium text-[var(--brand-strong)] sm:text-xl">
            <span className="inline-block min-w-[18ch]">{typedText}</span>
            <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-[var(--brand)]" />
          </p>

          <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--text-muted)] sm:text-lg">
            I&apos;ve designed high-performance APIs, optimized large-scale data pipelines, and deployed cloud-native systems handling thousands of users and real-time workloads.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="focus-ring accent-glow rounded-full bg-[var(--brand-strong)] px-7 py-3 text-sm font-semibold text-white shadow-[0_16px_28px_-18px_rgba(47,207,115,0.7)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-[var(--brand)]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="focus-ring accent-glow rounded-full border border-[var(--border)] bg-[rgba(255,255,255,0.88)] px-7 py-3 text-sm font-medium text-[var(--text)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-[var(--brand)]"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="animate-float mx-auto"
        >
          <div className="relative h-64 w-64 overflow-hidden rounded-full border border-[rgba(145,209,158,0.75)] bg-[rgba(255,255,255,0.88)] shadow-[0_22px_65px_-28px_var(--glow)] sm:h-[21rem] sm:w-[21rem]">
            <Image
              src="/profile-photo.png"
              alt="Portrait of Senthur Ravi"
              fill
              priority
              quality={100}
              sizes="(min-width: 640px) 336px, 256px"
              className="scale-[1.16] object-cover object-[50%_14%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(255,255,255,0.15)] via-transparent to-[rgba(255,255,255,0.28)]" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
