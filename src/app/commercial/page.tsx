import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import data from "@/data/commercial.json";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import Testimonials from "@/components/shared/Testimonials";
import ProjectMap from "@/components/commercial/ProjectMap";
import PortfolioFilter from "@/components/commercial/PortfolioFilter";
import ContactTabs from "@/components/commercial/ContactTabs";


const ICONS: Record<string, ReactNode> = {
  estimate: <><path d="M6 3h9l5 5v13H6z" /><path d="M15 3v5h5M8 13h8M8 17h5" /></>,
  hardhat: <><path d="M4 14h16v3H4z" /><path d="M5 14a7 7 0 0 1 14 0" /><path d="M12 7V4M3 17h18" /></>,
  clipboard: <><rect x="6" y="4" width="12" height="17" rx="2" /><path d="M9 4V3h6v1M8 10h8M8 14h6" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5 10 10l-1.5 5.5L14 14z" /></>,
  interior: <><path d="M4 20V8l8-4 8 4v12" /><path d="M10 20v-6h4v6" /></>,
  mep: <><path d="M4 10h6v10H4zM14 4h6v16h-6z" /><path d="M7 7V4h3M17 20v-3" /></>,
};

export default function Page() {
  const { hero } = data;
  return (
    <>
      <SiteHeader
        brand={
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-sm bg-accent font-display text-base font-bold text-accent-fg">I</span>
            <span className="font-display text-base font-bold uppercase tracking-[0.14em]">Ironline <span className="font-medium text-accent">NYC</span></span>
          </span>
        }
        links={data.nav}
        cta={data.cta}
        linkClassName="text-fg/90 uppercase tracking-wider text-xs"
        ctaClassName="uppercase tracking-wider text-xs rounded-sm"
      />
      <main>
        <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden bg-bg" aria-labelledby="hero-title">
          <div className="kenburns absolute inset-0 -z-20">
            <Image src={asset(hero.image)} alt={hero.alt} fill priority quality={60} sizes="100vw" className="object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-bg via-bg/70 to-bg/30" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-bg/80 via-transparent to-transparent" />
          <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-24">
            <p className="rise mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-accent">{hero.eyebrow}</p>
            <h1 id="hero-title" className="rise font-display max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {hero.title}
            </h1>
            <p className="rise mt-6 max-w-xl text-lg text-fg/85">{hero.text}</p>
            <div className="rise mt-9 flex flex-wrap gap-4">
              <Link href="/commercial#contact" className="inline-flex items-center rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-accent-fg transition hover:-translate-y-0.5 hover:brightness-110">
                Request a proposal
              </Link>
              <Link href="/commercial#projects" className="inline-flex items-center rounded-sm border border-fg/50 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider transition hover:border-accent hover:text-accent">
                Explore our projects
              </Link>
            </div>
          </div>
        </section>

        <section aria-label="Company statistics" className="border-y border-border bg-surface">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 lg:grid-cols-4">
            {data.stats.map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse px-2 text-center lg:px-6 ${i > 0 ? "lg:border-l lg:border-border" : ""}`}>
                <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-4xl font-bold text-accent sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>


        <Section id="services" aria-labelledby="services-h">
          <SectionHeading id="services-h" eyebrow="What we do" title="Services" intro="A full-service commercial builder, from the first estimate to the last punch-list item." />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.services.map((s) => (
              <li key={s.id} className="card-lift rounded-lg border border-border bg-surface p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm border border-accent/40 text-accent" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{ICONS[s.icon]}</svg>
                </span>
                <h3 className="font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" aria-labelledby="projects-h">
          <SectionHeading id="projects-h" eyebrow="Across the five boroughs" title="Our work, mapped" intro="Select a pin to see project details, or filter by sector." />
          <ProjectMap projects={data.projects} sectors={data.sectors} />
        </Section>

        <Section id="portfolio" aria-labelledby="portfolio-h" className="bg-surface/40">
          <SectionHeading id="portfolio-h" eyebrow="Portfolio" title="Delivered, occupied, performing" intro="A cross-section of recent work by sector." />
          <PortfolioFilter projects={data.projects} sectors={data.sectors} />
        </Section>

        <Section id="case-studies" aria-labelledby="cases-h">
          <SectionHeading id="cases-h" eyebrow="Case studies" title="Hard problems, measured results" />
          <div className="space-y-10">
            {data.caseStudies.map((c, i) => (
              <article key={c.id} className="card-lift grid overflow-hidden rounded-lg border border-border bg-surface lg:grid-cols-2">
                <div className={`img-zoom relative min-h-64 overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={asset(c.image)} alt={c.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6 sm:p-10">
                  <ul className="mb-4 flex flex-wrap gap-2" aria-label="Project facts">
                    {c.tags.map((t) => (
                      <li key={t} className="rounded-sm border border-border px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-accent">{t}</li>
                    ))}
                  </ul>
                  <h3 className="font-display text-2xl font-bold sm:text-3xl">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">Client: {c.client}</p>
                  <dl className="mt-6 space-y-5">
                    <div><dt className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Challenge</dt><dd className="mt-1 text-fg/90">{c.challenge}</dd></div>
                    <div><dt className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Solution</dt><dd className="mt-1 text-fg/90">{c.solution}</dd></div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Result</dt>
                      <dd className="mt-1">
                        <ul className="space-y-1.5">
                          {c.results.map((r) => (
                            <li key={r} className="flex gap-2"><span aria-hidden="true" className="text-accent">▪</span><span>{r}</span></li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="clients" aria-labelledby="clients-h" className="bg-surface/40">
          <SectionHeading id="clients-h" eyebrow="Client testimonials" title="Trusted by owners who can't afford delays" />
          <Testimonials items={data.testimonials} />
          <ul aria-label="Selected clients" className="mt-12 grid grid-cols-2 gap-3 border-t border-border pt-8 sm:grid-cols-3 lg:grid-cols-6">
            {data.clients.map((c) => (
              <li key={c} className="flex min-h-20 items-center justify-center border border-border bg-bg px-3 py-4 text-center">
                <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted sm:text-sm">{c}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" aria-labelledby="contact-h">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div>
              <SectionHeading id="contact-h" eyebrow="Start a conversation" title="Bid with us, or build with us" intro="Owners: send us your RFP. Trade partners: register your firm for upcoming bid packages." className="mb-6" />
              <address className="space-y-1 text-sm not-italic text-muted">
                <p>{data.contact.address}</p>
                <p><a href={`tel:${data.contact.phone.replace(/\D/g, "")}`} className="underline underline-offset-4 hover:text-accent">{data.contact.phone}</a></p>
                <p>{data.contact.email}</p>
              </address>
            </div>
            <ContactTabs projectTypes={data.rfp.projectTypes} budgets={data.rfp.budgets} trades={data.sub.trades} />
          </div>
        </Section>
      </main>
      <SiteFooter brand={data.brand} links={data.nav} note="Licensed, bonded and insured (fictional)." />
    </>
  );
}
