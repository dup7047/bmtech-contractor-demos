"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "./types";

const ALL = "All";

export default function ProjectMap({ projects, sectors }: { projects: Project[]; sectors: string[] }) {
  const [sector, setSector] = useState(ALL);
  const [selectedId, setSelectedId] = useState<string>(projects[0].id);
  const visible = projects.filter((p) => sector === ALL || p.sector === sector);
  const selected = visible.find((p) => p.id === selectedId) ?? visible[0];

  return (
    <div>
      <div role="group" aria-label="Filter map by sector" className="mb-6 flex flex-wrap gap-2">
        {[ALL, ...sectors].map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={sector === s}
            onClick={() => setSector(s)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              sector === s ? "border-accent bg-accent text-accent-fg" : "border-border bg-surface text-fg hover:border-accent"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="relative aspect-[600/560] w-full overflow-hidden rounded-lg border border-border bg-[#081526] lg:min-h-[520px]">
          <svg viewBox="0 0 600 560" className="absolute inset-0 h-full w-full" role="img" aria-label="Simplified map of New York City: Manhattan, the Bronx, Queens, Brooklyn and Staten Island, with project locations">
            <defs>
              <pattern id="ml-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M30 0H0V30" fill="none" stroke="#12304f" strokeWidth="0.75" opacity="0.7" />
              </pattern>
              <radialGradient id="ml-water" cx="55%" cy="50%" r="75%">
                <stop offset="0%" stopColor="#0F2A47" />
                <stop offset="100%" stopColor="#081526" />
              </radialGradient>
            </defs>
            <rect width="600" height="560" fill="url(#ml-water)" />
            <rect width="600" height="560" fill="url(#ml-grid)" />
            {/* Land outside the five boroughs (context) */}
            <g fill="#141F31" stroke="#2c3e57" strokeWidth="1.5" strokeLinejoin="round">
              {/* New Jersey, west across the Hudson */}
              <polygon points="0,0 300,0 304,60 296,120 300,150 268,212 236,270 208,322 190,364 186,398 176,424 150,436 138,470 128,520 120,560 0,560" />
              {/* Westchester, north */}
              <polygon points="330,0 600,0 600,70 560,60 520,40 470,26 420,22 380,34 330,28" />
            </g>
            {/* The five boroughs */}
            <g fill="#223650" stroke="#9AA8BB" strokeWidth="1.75" strokeLinejoin="round">
              {/* Manhattan: long narrow island angled NNE */}
              <polygon points="238,404 252,398 270,366 300,312 330,258 362,204 388,160 392,148 378,136 356,146 336,184 308,238 276,296 246,352 226,386 230,398" />
              {/* Bronx, north across the Harlem River */}
              <polygon points="366,120 392,96 410,52 440,40 490,56 520,92 500,118 458,124 430,134 404,128 388,130" />
              {/* Queens, east across the East River */}
              <polygon points="404,178 430,152 470,142 500,150 548,168 580,200 586,260 560,300 520,320 470,310 440,290 420,262 404,232 398,200" />
              {/* Brooklyn, south of Queens */}
              <polygon points="298,394 322,360 358,332 398,312 430,298 458,318 496,332 530,332 540,350 520,380 470,404 410,418 360,424 330,420 310,410" />
              {/* Staten Island, southwest across the bay */}
              <polygon points="250,448 280,432 296,448 290,486 262,520 214,536 176,520 164,484 184,456 214,446" />
            </g>
            <g fill="#B8C4D4" fontSize="13" fontWeight="700" letterSpacing="2.5" aria-hidden="true" style={{ textTransform: "uppercase" }}>
              <text x="452" y="100" textAnchor="middle" fontSize="12">Bronx</text>
              <text x="500" y="262" textAnchor="middle">Queens</text>
                            <text x="438" y="372" textAnchor="middle">Brooklyn</text>
              <text x="228" y="520" textAnchor="middle" fontSize="11">Staten Is.</text>
              <text x="0" y="0" textAnchor="middle" fontSize="11" transform="translate(300 280) rotate(-61)">Manhattan</text>
            </g>
            <g fill="#86A9D3" fontSize="9" letterSpacing="3" aria-hidden="true" textAnchor="middle">
              <text x="60" y="190" fill="#9AA8BB" fontSize="11">NEW JERSEY</text>
              <text x="470" y="20" fill="#9AA8BB">WESTCHESTER</text>
              <text x="0" y="0" transform="translate(270 250) rotate(-61)">HUDSON RIVER</text>
              <text x="0" y="0" transform="translate(372 266) rotate(-61)">EAST RIVER</text>
              <text x="232" y="426">UPPER BAY</text>
              <text x="470" y="470">ATLANTIC OCEAN</text>
              <text x="560" y="134">L.I. SOUND</text>
            </g>
            {/* compass */}
            <g aria-hidden="true" transform="translate(556 520)" stroke="#9AA8BB" fill="none" strokeWidth="1.25">
              <circle r="16" opacity=".5" />
              <path d="M0 -12 L4 4 L0 1 L-4 4 Z" fill="#9AA8BB" />
              <text y="-20" textAnchor="middle" fill="#9AA8BB" stroke="none" fontSize="10" fontWeight="700">N</text>
            </g>
          </svg>
          {projects.map((p, i) => {
            const on = visible.some((v) => v.id === p.id);
            const sel = selected?.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                data-testid="map-pin"
                disabled={!on}
                aria-pressed={sel}
                aria-label={`Project ${i + 1}: ${p.title}, ${p.sector}, ${p.borough}`}
                onClick={() => setSelectedId(p.id)}
                style={{ left: `${p.pin.x}%`, top: `${p.pin.y}%` }}
                className={`pin absolute flex h-6 w-6 -translate-x-1/2 sm:h-7 sm:w-7 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold ${
                  sel ? "z-10 border-white bg-accent text-accent-fg" : "border-[#0A1A2F] bg-accent text-accent-fg"
                } ${on ? "" : "pointer-events-none opacity-20"}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <div aria-live="polite" data-testid="map-detail" className="overflow-hidden rounded-lg border border-border bg-surface">
          {selected ? (
            <article>
              <div className="relative aspect-[16/9] bg-border">
                <Image src={asset(selected.image)} alt={selected.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {selected.sector} · {selected.borough}
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold">{selected.title}</h3>
                <p className="mt-3 text-muted">{selected.summary}</p>
                <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-4 text-sm">
                  <div><dt className="text-muted">Value</dt><dd className="font-display mt-0.5 text-lg font-semibold">{selected.value}</dd></div>
                  <div><dt className="text-muted">Size</dt><dd className="font-display mt-0.5 text-lg font-semibold">{selected.sqft}</dd></div>
                  <div><dt className="text-muted">Completed</dt><dd className="font-display mt-0.5 text-lg font-semibold">{selected.year}</dd></div>
                </dl>
              </div>
            </article>
          ) : (
            <p className="p-6 text-muted">No projects in this sector.</p>
          )}
        </div>
      </div>
    </div>
  );
}
