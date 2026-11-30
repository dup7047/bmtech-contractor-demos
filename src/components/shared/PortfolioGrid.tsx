"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { useId, useState } from "react";

export type PortfolioItem = {
  image: string;
  title: string;
  category: string;
  location: string;
  year: string | number;
  alt?: string;
};

export default function PortfolioGrid({
  items,
  filters = false,
  allLabel = "All",
  className = "",
}: {
  items: PortfolioItem[];
  filters?: boolean;
  allLabel?: string;
  className?: string;
}) {
  const [active, setActive] = useState<string>(allLabel);
  const labelId = useId();
  const cats = Array.from(new Set(items.map((i) => i.category)));
  const shown = active === allLabel ? items : items.filter((i) => i.category === active);

  return (
    <div className={className}>
      {filters && (
        <div role="group" aria-labelledby={labelId} className="mb-6 flex flex-wrap gap-2">
          <span id={labelId} className="sr-only">
            Filter projects by category
          </span>
          {[allLabel, ...cats].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
                active === c ? "border-accent bg-accent text-accent-fg" : "border-border bg-surface text-fg hover:border-accent"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="portfolio-grid">
        {shown.map((p) => (
          <li key={p.title} className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="relative aspect-[4/3] bg-border">
              <Image
                src={asset(p.image)}
                alt={p.alt ?? `${p.title}, ${p.category} project in ${p.location}`}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">{p.category}</p>
              <h3 className="font-display mt-1 text-lg font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">
                {p.location} · {p.year}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
