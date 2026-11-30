export default function SimulatedBadge({ label = "Simulated", className = "" }: { label?: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-border bg-surface px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted ${className}`}
    >
      {label}
    </span>
  );
}
