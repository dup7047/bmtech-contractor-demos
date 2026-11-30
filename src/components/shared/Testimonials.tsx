export type Testimonial = { quote: string; name: string; role?: string; extra?: string; rating?: number };

export default function Testimonials({ items, className = "" }: { items: Testimonial[]; className?: string }) {
  return (
    <ul className={`grid gap-6 md:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {items.map((t) => (
        <li key={t.name}>
          <figure className="h-full rounded-lg border border-border bg-surface p-6">
            {t.rating != null && (
              <p className="mb-2 text-accent" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {"★".repeat(t.rating)}
                <span className="text-muted">{"★".repeat(5 - t.rating)}</span>
              </p>
            )}
            <blockquote className="text-base leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-semibold">{t.name}</span>
              {t.role && <span className="text-muted">, {t.role}</span>}
              {t.extra && <span className="block text-muted">{t.extra}</span>}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
