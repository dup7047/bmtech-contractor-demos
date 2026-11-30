"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "./types";

export default function PortfolioFilter({ projects, sectors }: { projects: Project[]; sectors: string[] }) {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.sector === active);
  return (
    <div data-testid="portfolio-filter">
      <div role="group" aria-label="Filter portfolio by sector" className="mb-8 flex flex-wrap gap-2">
        {["All", ...sectors].map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={active === s}
            onClick={() => setActive(s)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              active === s ? "border-accent bg-accent text-accent-fg" : "border-border bg-surface text-fg hover:border-accent"
            }`}
          >
            {s}
          </button>
        ))}
        <span className="ml-auto self-center text-sm text-muted" aria-live="polite">
          {shown.length} project{shown.length === 1 ? "" : "s"}
        </span>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="portfolio-grid">
        {shown.map((p) => (
          <li key={p.id} className="card-lift overflow-hidden rounded-lg border border-border bg-surface">
            <div className="img-zoom relative aspect-[4/3] overflow-hidden bg-border">
              <Image src={asset(p.image)} alt={p.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
              <span className="absolute left-3 top-3 rounded bg-bg/90 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-accent">{p.sector}</span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.borough} · {p.year}</p>
              <p className="mt-3 flex justify-between border-t border-border pt-3 text-sm">
                <span>{p.sqft}</span>
                <span className="font-semibold text-accent">{p.value}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
