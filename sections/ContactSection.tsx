"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import MotionInView from "@/components/ui/MotionInView";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import { contactLinks } from "@/lib/portfolio-data";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type ContactCard = {
  title: string;
  value: string;
  href?: string;
  icon: string;
};

const initialFormState: FormState = {
  name: "",
  email: "",
  message: ""
};

const contactCards: ContactCard[] = [
  {
    title: "Email",
    value: "senthurravi2001@gmail.com",
    href: contactLinks.email,
    icon: "✉"
  },
  {
    title: "Location",
    value: "Richardson, Dallas, Texas",
    icon: "⌖"
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/senthur-r-7777-r/",
    href: contactLinks.linkedin,
    icon: "in"
  },
  {
    title: "GitHub",
    value: "github.com/SenthurRavi",
    href: contactLinks.github,
    icon: "gh"
  }
];

export default function ContactSection() {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: ""
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Unable to send message.");
      }

      setFormData(initialFormState);
      setStatus({
        type: "success",
        message: "Thanks for reaching out. Your message has been sent."
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="section-pad">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Contact Me"
          description="Feel free to reach out if you'd like to connect, discuss opportunities, or learn more about my work."
          className="max-w-none"
          descriptionClassName="max-w-none whitespace-nowrap"
        />

        <MotionInView className="glass rounded-3xl p-6 sm:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            {contactCards.map((card) => {
              const content = (
                <div className="rounded-2xl border border-[rgba(145,209,158,0.58)] bg-[rgba(255,255,255,0.92)] px-5 py-4 transition hover:-translate-y-0.5 hover:border-[var(--brand)]">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[rgba(111,220,120,0.18)] text-sm font-semibold uppercase text-[var(--brand-strong)]">
                      {card.icon}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-[var(--text)]">{card.title}</p>
                      <p className="text-sm text-[var(--text-muted)]">{card.value}</p>
                    </div>
                  </div>
                </div>
              );

              if (card.href) {
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    target={card.title === "Email" ? undefined : "_blank"}
                    rel={card.title === "Email" ? undefined : "noreferrer"}
                    className="focus-ring block rounded-2xl"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={card.title} className="rounded-2xl">
                  {content}
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm text-[var(--text-muted)]">Name</span>
              <input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="focus-ring w-full rounded-xl border border-[var(--border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[rgba(96,130,107,0.65)]"
                placeholder="Your name"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-[var(--text-muted)]">Email</span>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="focus-ring w-full rounded-xl border border-[var(--border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[rgba(96,130,107,0.65)]"
                placeholder="you@example.com"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-[var(--text-muted)]">Message</span>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="focus-ring w-full rounded-xl border border-[var(--border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[rgba(96,130,107,0.65)]"
                placeholder="Tell me about your project..."
              />
            </label>

            <button
              type="submit"
              disabled={isLoading}
              className="focus-ring accent-glow inline-flex rounded-full bg-[var(--brand-strong)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? "Sending..." : "Send Message"}
            </button>

            {status.type !== "idle" ? (
              <p
                className={`text-sm ${
                  status.type === "success" ? "text-[var(--brand-strong)]" : "text-[#d97745]"
                }`}
              >
                {status.message}
              </p>
            ) : null}
          </form>
        </MotionInView>
      </Container>
    </section>
  );
}
