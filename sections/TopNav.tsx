"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#what-i-bring", label: "What I Bring" },
  { href: "#contact", label: "Contact" }
];

export default function TopNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("#home");
  const previousY = useRef(0);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const isGoingUp = currentY < previousY.current;

      setIsScrolled(currentY > 24);
      setIsNavVisible(currentY < 90 || isGoingUp);

      if (!isGoingUp && currentY - previousY.current > 30 && isOpen) {
        setIsOpen(false);
      }

      previousY.current = currentY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections[0]) {
          setActiveSection(`#${visibleSections[0].target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.2, 0.5, 0.8]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ y: isNavVisible ? 0 : -90, opacity: isNavVisible ? 1 : 0.92 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed inset-x-0 top-4 z-50"
    >
      <Container>
        <motion.div
          animate={{
            scale: isScrolled ? 0.985 : 1,
            borderColor: isScrolled ? "rgba(76,181,255,0.3)" : "rgba(111,220,120,0.4)"
          }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="glass rounded-2xl px-4 py-3 sm:px-6"
        >
          <div className="flex items-center justify-between gap-4">
            <a href="#home" className="focus-ring group relative">
              <span className="text-sm font-semibold tracking-[0.2em] text-[var(--text)]">
                SENTHUR
              </span>
              <span className="ml-2 shimmer-text text-sm font-semibold tracking-[0.2em]">
                RAVI
              </span>
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[var(--brand)] transition-all duration-300 group-hover:w-full" />
            </a>

            <nav aria-label="Section navigation" className="hidden items-center gap-1 sm:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`focus-ring accent-glow rounded-full px-4 py-2 text-sm transition duration-200 ${
                    activeSection === item.href
                      ? "bg-[rgba(219,252,224,0.9)] text-[var(--brand-strong)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[rgba(255,255,255,0.9)] text-[var(--text)] sm:hidden"
            >
              <span className="relative h-4 w-5">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-5 rounded bg-current transition ${
                    isOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] h-[2px] w-5 rounded bg-current transition ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] h-[2px] w-5 rounded bg-current transition ${
                    isOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>

          <motion.nav
            initial={false}
            animate={{
              height: isOpen ? "auto" : 0,
              opacity: isOpen ? 1 : 0,
              marginTop: isOpen ? 14 : 0
            }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="overflow-hidden sm:hidden"
          >
            <div className="space-y-2 border-t border-[rgba(145,209,158,0.55)] pt-4">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 8 }}
                  transition={{ duration: 0.2, delay: index * 0.04 }}
                  className={`focus-ring block rounded-xl border px-3 py-2 text-sm transition ${
                    activeSection === item.href
                      ? "border-[var(--border)] bg-[rgba(219,252,224,0.9)] text-[var(--brand-strong)]"
                      : "border-transparent text-[var(--text-muted)] hover:border-[var(--border)] hover:bg-[rgba(237,255,241,0.9)] hover:text-[var(--text)]"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        </motion.div>
      </Container>
    </motion.header>
  );
}
