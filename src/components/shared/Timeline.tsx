export type TimelineItem = { year: string; title: string; text: string };

export default function Timeline({ items, className = "" }: { items: TimelineItem[]; className?: string }) {
  return (
    <ol className={`relative border-l-2 border-border pl-6 ${className}`}>
      {items.map((it) => (
        <li key={it.year + it.title} className="relative pb-8 last:pb-0">
          <span aria-hidden="true" className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-bg bg-accent" />
          <p className="text-sm font-semibold text-accent">{it.year}</p>
          <h3 className="font-display text-lg font-semibold">{it.title}</h3>
          <p className="mt-1 text-muted">{it.text}</p>
        </li>
      ))}
    </ol>
  );
}
