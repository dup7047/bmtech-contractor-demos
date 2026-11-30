"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { useState } from "react";

type Pair = { id: string; label: string; before: string; after: string; beforeAlt: string; afterAlt: string; caption: string };

export default function BeforeAfter({ pairs }: { pairs: Pair[] }) {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const p = pairs[active];

  return (
    <div data-testid="before-after">
      <div className="mb-6 flex gap-6 border-b border-border" role="group" aria-label="Choose a transformation">
        {pairs.map((x, i) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => { setActive(i); setPos(50); }}
            className={`-mb-px border-b pb-3 text-xs font-medium uppercase tracking-[0.25em] transition-colors ${i === active ? "border-accent text-accent" : "border-transparent text-muted hover:text-fg"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-surface" data-testid="ba-stage">
        <Image src={asset(p.after)} alt={p.afterAlt} fill sizes="(min-width: 1280px) 1100px, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={asset(p.before)} alt={p.beforeAlt} fill sizes="(min-width: 1280px) 1100px, 100vw" className="object-cover" />
        </div>
        <span className="absolute left-3 top-3 bg-fg/80 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-bg">Before</span>
        <span className="absolute right-3 top-3 bg-bg/90 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-fg">After</span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Reveal ${p.label.toLowerCase()} before and after`}
          aria-valuetext={`${pos}% before`}
          className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-[5] w-px bg-bg shadow-[0_0_0_1px_rgba(31,26,23,0.25)]" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bg bg-fg/70 text-sm text-bg backdrop-blur transition-transform peer-hover:scale-105">
            ◂ ▸
          </span>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[6] opacity-0 outline outline-2 -outline-offset-4 outline-bg peer-focus-visible:opacity-100" />
      </div>
      <p className="mt-4 text-sm text-muted">{p.caption}</p>
    </div>
  );
}
