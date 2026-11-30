import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";

export default function Hero({ name, tagline, license }: { name: string; tagline: string; license: string }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:py-20 lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{tagline}</p>
          <h1 id="hero-title" className="font-display mt-4 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {name}
          </h1>
          <div className="pf-rule mt-6" aria-hidden="true" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Additions, kitchens, and light commercial builds, delivered on schedule by one accountable builder who is on site every day.
          </p>
          <p className="mt-4 text-sm font-medium tabular-nums">{license}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/portfolio#booking" className="pf-btn inline-flex items-center justify-center rounded bg-accent px-6 py-3 font-semibold text-accent-fg hover:bg-fg">
              Book a consultation
            </Link>
            <a
              href={asset("/marcus-hale-portfolio.pdf")}
              download
              className="pf-btn inline-flex items-center justify-center rounded border border-fg px-6 py-3 font-semibold hover:bg-fg hover:text-bg"
            >
              Download portfolio (PDF)
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div aria-hidden="true" className="absolute -bottom-3 -right-3 h-full w-full rounded-sm border-2 border-accent" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-surface">
            <Image
              src={asset("/img/portfolio/portrait.jpg")}
              alt="Portrait of Marcus Hale, general contractor, standing on a job site"
              fill
              priority
              sizes="(min-width:768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
