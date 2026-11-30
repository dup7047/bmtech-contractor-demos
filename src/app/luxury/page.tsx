import { asset } from "@/lib/asset";
import Image from "next/image";
import data from "@/data/luxury.json";
import { BookingCalendar, SimulatedBadge, SiteFooter, SiteHeader } from "@/components/shared";
import BeforeAfter from "@/components/luxury/BeforeAfter";
import Estimator from "@/components/luxury/Estimator";
import InquiryForm from "@/components/luxury/InquiryForm";

const label = "text-xs font-medium uppercase tracking-[0.3em] text-accent";
const h2 = "font-display text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl";
const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-10";

function Head({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className={label}>{eyebrow}</p>
      <div className="my-5 h-px w-16 bg-[color:var(--champagne)]" />
      <h2 id={id} className={h2}>{title}</h2>
      {intro && <p className="mt-5 max-w-xl text-lg font-light leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <SiteHeader
        brand={<span className="font-display text-xl tracking-wide">{data.brand}</span>}
        links={data.nav}
        cta={{ label: "Inquire", href: "/luxury#inquiry" }}
        className="bg-bg/95 backdrop-blur"
        linkClassName="!text-xs uppercase tracking-[0.2em] font-normal"
        ctaClassName="!rounded-none uppercase tracking-[0.2em] !text-xs !font-normal"
      />
      <main className="font-light">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="overflow-hidden">
          <div className={`${wrap} grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-24`}>
            <div className="lg:col-span-7">
              <p className={label}>{data.tagline} · Est. 1998</p>
              <div className="my-6 h-px w-full max-w-md bg-border" />
              <h1 id="hero-title" className="font-display text-5xl font-medium leading-[0.98] sm:text-7xl xl:text-8xl">
                Rooms composed <em className="font-normal italic text-accent">with intention.</em>
              </h1>
              <p className="mt-8 max-w-lg text-lg font-light leading-relaxed text-muted">
                An architectural renovation studio for considered homes. Design, joinery and construction under one roof, delivered with quiet precision.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a href="#consultation" className="border border-accent bg-accent px-8 py-4 text-xs uppercase tracking-[0.25em] text-accent-fg transition-colors hover:bg-transparent hover:text-accent">Book a consultation</a>
                <a href="#before-after" className="text-xs uppercase tracking-[0.25em] underline decoration-[color:var(--champagne)] underline-offset-8 transition-colors hover:text-accent">View transformations</a>
              </div>
              <dl className="mt-14 grid max-w-lg grid-cols-3 border-t border-border pt-6 text-center sm:text-left">
                {[["25+", "Years of practice"], ["340", "Homes renovated"], ["12", "Design awards"]].map(([n, l]) => (
                  <div key={l} className="flex flex-col">
                    <dt className="order-2 mt-1 text-[11px] uppercase tracking-[0.2em] text-muted">{l}</dt>
                    <dd className="font-display text-4xl">{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="group relative lg:col-span-5">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src={asset("/img/luxury/hero-living.jpg")} alt="Elegant renovated living room with neutral tones and generous natural light" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-[1200ms] motion-safe:group-hover:scale-105" />
              </div>
              <div aria-hidden="true" className="absolute -bottom-3 -left-3 hidden h-24 w-24 border-b border-l border-[color:var(--champagne)] lg:block" />
            </div>
          </div>
        </section>

        {/* Before / After */}
        <section id="before-after" aria-labelledby="ba-title" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
          <div className={wrap}>
            <Head id="ba-title" eyebrow="Transformations" title="Before, and after" intro="Drag the handle to reveal the transformation. Two recent commissions, same discipline." />
            <BeforeAfter pairs={data.pairs} />
          </div>
        </section>

        {/* Showcase */}
        <section id="showcase" aria-labelledby="showcase-title" className="scroll-mt-20 bg-surface py-20 sm:py-28">
          <div className={wrap}>
            <Head id="showcase-title" eyebrow="Signature rooms" title="Kitchens and bathrooms, perfected" />
            <div className="space-y-20 sm:space-y-28">
              {data.showcase.map((s) => (
                <article key={s.id} id={s.id} className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-20">
                  <div className={`group relative aspect-[4/3] overflow-hidden ${s.flip ? "lg:order-2" : ""}`}>
                    <Image src={asset(s.image)} alt={s.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] motion-safe:group-hover:scale-105" />
                  </div>
                  <div>
                    <p className={label}>{s.eyebrow}</p>
                    <div className="my-5 h-px w-16 bg-[color:var(--champagne)]" />
                    <h3 className="font-display text-3xl font-medium leading-tight sm:text-5xl">{s.title}</h3>
                    <p className="mt-5 text-lg font-light leading-relaxed text-muted">{s.body}</p>
                    <ul className="mt-8 divide-y divide-border border-y border-border">
                      {s.points.map((p) => <li key={p} className="py-3 text-sm uppercase tracking-[0.15em]">{p}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Estimator */}
        <section id="estimator" aria-labelledby="est-title" className="scroll-mt-20 py-20 sm:py-28">
          <div className={wrap}>
            <Head id="est-title" eyebrow="Investment" title="Renovation cost estimator" intro="Shape a project and see an indicative range instantly." />
            <Estimator />
          </div>
        </section>

        {/* Consultation */}
        <section id="consultation" aria-labelledby="consult-title" className="scroll-mt-20 border-t border-border bg-surface py-20 sm:py-28">
          <div className={wrap}>
            <Head id="consult-title" eyebrow="Consultation" title="Begin with a conversation" intro="Reserve a private design consultation at our atelier or in your home." />
            <BookingCalendar title="Reserve your consultation" className="!rounded-none !bg-bg" />
          </div>
        </section>

        {/* Inquiry */}
        <section id="inquiry" aria-labelledby="inq-title" className="scroll-mt-20 py-20 sm:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
            <div>
              <Head id="inq-title" eyebrow="Inquiry" title="Tell us about your home" intro="Share a few details and photographs of your space. We reply within one business day." />
              <p className="text-sm uppercase tracking-[0.2em] text-muted">Atelier · 18 Alder Row, Fictional City<br />hello@maison-atelier.test</p>
            </div>
            <InquiryForm />
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" aria-labelledby="rev-title" className="scroll-mt-20 bg-fg py-20 text-bg sm:py-28">
          <div className={wrap}>
            <div className="mb-12 max-w-3xl">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-[color:var(--champagne)]">Client reviews</p>
              <div className="my-5 h-px w-16 bg-[color:var(--champagne)]" />
              <h2 id="rev-title" className={h2}>In their words</h2>
            </div>
            <ul className="grid gap-px bg-bg/20 md:grid-cols-2">
              {data.reviews.map((r) => (
                <li key={r.name} className="bg-fg p-6 sm:p-10">
                  <figure>
                    <p role="img" aria-label={`${r.rating} out of 5 stars`} className="text-lg tracking-widest text-[color:var(--champagne)]">
                      {"★".repeat(r.rating)}<span className="text-bg/30">{"★".repeat(5 - r.rating)}</span>
                    </p>
                    <blockquote className="mt-4 font-display text-2xl leading-snug sm:text-3xl">“{r.quote}”</blockquote>
                    <figcaption className="mt-6 text-xs uppercase tracking-[0.2em] text-bg/75">{r.name} · {r.role}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-bg/70">Sample reviews for a fictional business. <SimulatedBadge label="Sample content" className="!border-bg/30 !bg-transparent !text-bg/80" /></p>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" aria-labelledby="gal-title" className="scroll-mt-20 py-20 sm:py-28">
          <div className={wrap}>
            <Head id="gal-title" eyebrow="Inspiration" title="A gallery of details" />
            <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
              {data.gallery.map((g) => (
                <li key={g.src} className="group break-inside-avoid overflow-hidden">
                  <Image src={asset(g.src)} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full transition-transform duration-[1200ms] motion-safe:group-hover:scale-105" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter brand={data.brand} links={data.nav} />
    </>
  );
}
