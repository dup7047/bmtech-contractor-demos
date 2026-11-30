export type Stat = { value: string; label: string };

export default function StatBand({ stats, className = "" }: { stats: Stat[]; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-6 border-y border-border bg-surface px-4 py-8 text-center sm:px-6 lg:grid-cols-4 ${className}`}>
      {stats.map((s) => (
        <div key={s.label}>
          <dd className="font-display text-3xl font-bold text-accent sm:text-4xl">{s.value}</dd>
          <dt className="mt-1 text-sm text-muted">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}
