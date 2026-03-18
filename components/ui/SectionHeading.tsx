type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  descriptionClassName?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  descriptionClassName = ""
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 max-w-3xl ${className}`.trim()}>
      {eyebrow ? (
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(145,209,158,0.62)] bg-[rgba(255,255,255,0.88)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)] animate-pulse-soft" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--text)] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 max-w-2xl text-base leading-8 text-[var(--text-muted)] ${descriptionClassName}`.trim()}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
