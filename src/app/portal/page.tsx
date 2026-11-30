import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import data from "@/data/portal.json";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import StatBand from "@/components/shared/StatBand";
import Testimonials from "@/components/shared/Testimonials";
import ContactForm from "@/components/shared/ContactForm";
import Brand from "@/components/portal/Brand";
import PortalPreview from "@/components/portal/PortalPreview";

export default function Page() {
  return (
    <>
      <SiteHeader
        brand={<Brand />}
        links={data.nav}
        cta={{ label: "Client login", href: "/portal/login" }}
        className="border-b-4 border-accent"
        linkClassName="font-display uppercase tracking-wider"
        ctaClassName="!rounded-none font-display uppercase tracking-wider"
      />
      <main>
        <section className="relative isolate overflow-hidden border-b-4 border-accent">
          <Image
            src={asset("/img/portal/hero-steel.jpg")}
            alt="Ironworkers assembling a steel frame high above the city skyline"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/30" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
            <p className="chip chip-yellow">Est. 1989 · Fictional demo</p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
              We build it <span className="text-accent">heavy.</span>
              <br />
              You watch it <span className="text-accent">rise.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/90">
              Structural steel and commercial construction with a live client portal: progress, photos, approvals and payments in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/portal/login" className="btn btn-primary">Client login</Link>
              <Link href="#services" className="btn btn-ghost">Our services</Link>
            </div>
          </div>
        </section>
        <div className="hazard hazard-bar" aria-hidden="true" />

        <Section id="services" aria-labelledby="services-h">
          <SectionHeading id="services-h" eyebrow="What we do" title="Built for heavy lifting" intro="Six disciplines under one roof, so nothing gets lost between trades." />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.services.map((s) => (
              <li key={s.n} className="card card-hover p-6">
                <p className="font-display text-5xl font-bold text-accent" aria-hidden="true">{s.n}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="portal" aria-labelledby="portal-h" className="border-y-4 border-border bg-surface/40">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading id="portal-h" eyebrow="Client portal" title="Your project, in your pocket" intro="Every client gets a private dashboard from day one. No chasing emails, no surprises." className="!mb-6" />
              <ul className="space-y-3">
                {data.portalFeatures.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 bg-accent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/portal/login" className="btn btn-primary mt-8">Try the demo portal</Link>
            </div>
            <PortalPreview />
          </div>
        </Section>

        <Section id="results" aria-labelledby="results-h">
          <SectionHeading id="results-h" eyebrow="Track record" title="Numbers that hold weight" />
          <StatBand stats={data.stats} className="border-4 border-border" />
        </Section>

        <Section aria-labelledby="clients-h" className="pt-0 sm:pt-0">
          <SectionHeading id="clients-h" eyebrow="Clients" title="Straight talk from owners" />
          <Testimonials items={data.testimonials} />
        </Section>

        <Section id="contact" aria-labelledby="contact-h" className="border-t-4 border-accent bg-surface/40">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading id="contact-h" eyebrow="Start a project" title="Tell us what you're building" intro="Send a few details and a preconstruction lead will call you back. This is a demo form, so nothing is sent." />
              <address className="not-italic text-muted">
                Forge &amp; Steel Construction (fictional)<br />
                1200 Foundry Row, Suite 400<br />
                555-0142 · bids@forgesteel.test
              </address>
            </div>
            <div className="card p-6">
              <ContactForm
                formName="portal-contact"
                fields={[
                  { name: "name", label: "Full name", required: true },
                  { name: "email", label: "Email", type: "email", required: true },
                  { name: "type", label: "Project type", type: "select", options: ["Structural steel", "Commercial build-out", "Design-build", "Other"] },
                  { name: "message", label: "Project details", type: "textarea", required: true },
                ]}
                submitLabel="Request a bid"
              />
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter
        brand="Forge & Steel Construction"
        links={[{ label: "Client login", href: "/portal/login" }, ...data.nav]}
      />
    </>
  );
}
