import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@/themes/showcase.css";
import data from "@/data/showcase.json";

const BRANDS = [
  { slug: "portfolio", name: "Marcus Hale", font: "Fraunces", colors: ["#FAFAF7", "#8F3A06", "#1C1C1C"] },
  { slug: "commercial", name: "Ironline", font: "Archivo", colors: ["#0A1A2F", "#C8A24A", "#FFFFFF"] },
  { slug: "luxury", name: "Maison Atelier", font: "Cormorant Garamond", colors: ["#F6F1EA", "#7A5F30", "#1F1A17"] },
  { slug: "ai", name: "NexBuild AI", font: "Space Grotesk", colors: ["#070B14", "#22D3EE", "#A78BFA"] },
  { slug: "portal", name: "Forge & Steel", font: "Oswald", colors: ["#111111", "#FACC15", "#FFFFFF"] },
];
// Fan layout per card: [rotation, vertical offset, z-index, extra classes]
const FAN = [
  "-rotate-[9deg] translate-y-6 z-10",
  "-rotate-[4.5deg] translate-y-2 z-20",
  "z-30 scale-[1.06]",
  "rotate-[4.5deg] translate-y-2 z-20",
  "rotate-[9deg] translate-y-6 z-10",
];

const STACK = ["Next.js App Router", "TypeScript", "Tailwind CSS", "Shared design system", "JSON sample data", "Playwright e2e", "Local @fontsource fonts"];

export default function Showcase() {
  return (
    <div data-theme="showcase" className="font-body min-h-screen bg-bg text-fg">
      <header className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,#3f3f46_0%,transparent_70%)] opacity-50" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-muted">{data.title}</p>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-6xl">Five contractor websites, one build</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
            Five distinct visual identities for five kinds of contractor, all running from one Next.js codebase with a shared design system.
          </p>
          <p className="mt-6 inline-block rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted">
            All brands, people and data are fictional demos with simulated integrations.
          </p>
          <div className="mt-8">
            <a href="#sites" className="inline-flex rounded bg-accent px-6 py-3 font-semibold text-accent-fg hover:opacity-90">
              Explore the sites
            </a>
          </div>

          <div aria-hidden="true" className="mx-auto mt-16 max-w-5xl overflow-hidden px-2 pb-10 pt-4 [perspective:1600px]">
            <div className="flex items-start justify-center">
              {data.sites.map((s, i) => (
                <div
                  key={s.slug}
                  className={`relative -ml-[7%] aspect-[16/11] w-[34%] shrink-0 overflow-hidden rounded-xl border border-white/15 bg-surface shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] first:ml-0 motion-safe:transition-transform motion-safe:duration-500 hover:z-40 motion-safe:hover:-translate-y-2 md:w-[27%] ${FAN[i]}`}
                >
                  <Image
                    src={asset(`/previews/${s.slug}.png`)}
                    alt=""
                    fill
                    sizes="(min-width:768px) 280px, 34vw"
                    className="object-cover object-top"
                    priority={i === 2}
                    loading={i === 2 ? undefined : "lazy"}
                  />
                  <span className="absolute inset-x-0 top-0 h-5 border-b border-white/10 bg-black/40" />
                </div>
              ))}
            </div>
          </div>

          <ul aria-label="Brand palettes and typefaces" className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-3 text-left sm:grid-cols-3 lg:grid-cols-5">
            {BRANDS.map((b) => (
              <li key={b.slug} className="rounded-xl border border-border bg-surface/80 p-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  {b.colors.map((c) => (
                    <span key={c} className="h-5 w-5 rounded-full border border-white/20" style={{ backgroundColor: c }} />
                  ))}
                </span>
                <p className="mt-2 text-sm font-semibold">{b.name}</p>
                <p className="text-xs text-muted">{b.font}</p>
                <span className="sr-only">Palette: {b.colors.join(", ")}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main id="sites" className="mx-auto max-w-6xl scroll-mt-4 space-y-10 px-4 py-16 sm:px-6">
        {data.sites.map((s, i) => (
          <article key={s.slug} data-testid={`card-${s.slug}`} className="grid overflow-hidden rounded-2xl border border-border bg-surface lg:grid-cols-2">
            <Link href={s.href} tabIndex={-1} aria-hidden="true" className={`relative block aspect-[16/10] bg-border ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={asset(`/previews/${s.slug}.png`)} alt="" fill sizes="(min-width:1024px) 576px, 100vw" className="object-cover object-top" />
            </Link>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-sm font-semibold text-muted">
                Site {String(s.n).padStart(2, "0")} · {s.identity}
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">{s.brand}</h2>
              <p className="mt-3 text-muted">{s.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Features">
                {s.features.map((f) => (
                  <li key={f} className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium">
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Link href={s.href} className="inline-flex items-center rounded bg-accent px-5 py-2.5 font-semibold text-accent-fg hover:opacity-90">
                  Open site →<span className="sr-only">: {s.brand}</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </main>

      <section aria-labelledby="stack" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h2 id="stack" className="font-display text-2xl font-bold">How it was built</h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {STACK.map((t) => (
              <li key={t} className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted">
        BMTech Contractor Website Showcase. Fictional demo sites, sample data, simulated integrations.
      </footer>
    </div>
  );
}
