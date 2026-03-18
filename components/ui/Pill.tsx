type PillProps = {
  label: string;
};

export default function Pill({ label }: PillProps) {
  return (
    <span className="inline-flex rounded-full border border-[rgba(145,209,158,0.72)] bg-[rgba(255,255,255,0.88)] px-3 py-1 text-xs text-[var(--text)] transition hover:border-[var(--brand)] hover:text-[var(--brand-strong)]">
      {label}
    </span>
  );
}
