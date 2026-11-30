import data from "@/data/portfolio.json";
import { BookingCalendar, ContactForm, PortfolioGrid, Section, SectionHeading, SiteFooter, SiteHeader, Testimonials, Timeline } from "@/components/shared";
import type { FormField } from "@/components/shared";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Credentials from "@/components/portfolio/Credentials";
import Download from "@/components/portfolio/Download";

export default function Page() {
  return (
    <>
      <SiteHeader brand={data.brand} links={data.nav} cta={data.cta} />
      <main>
        <Hero name={data.brand} tagline={data.tagline} license={data.license} />
        <About paragraphs={data.about} facts={data.facts} />
        <Section id="career" aria-labelledby="career-title" className="bg-surface">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <SectionHeading id="career-title" eyebrow="Career" title="Twenty years from apprentice to licensed builder." />
            <Timeline items={data.timeline} className="pf-timeline" />
          </div>
        </Section>
        <Section id="projects" aria-labelledby="projects-title">
          <SectionHeading id="projects-title" eyebrow="Completed projects" title="Recent work" intro="A selection of finished builds across the Hudson Valley (sample projects)." />
          <PortfolioGrid items={data.projects} />
        </Section>
        <Credentials items={data.credentials} />
        <Section id="references" aria-labelledby="ref-title">
          <SectionHeading id="ref-title" eyebrow="References" title="What clients say" intro="Phone numbers are available on request." />
          <Testimonials items={data.references} />
        </Section>
        <Download />
        <Section id="booking" aria-labelledby="booking-title">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <SectionHeading id="booking-title" eyebrow="Consultation" title="Book a consultation" intro="Thirty minutes on site or by video to talk scope, schedule, and budget. No obligation." />
            <BookingCalendar title="Choose a day and time" />
          </div>
        </Section>
        <Section id="contact" aria-labelledby="contact-title" className="bg-surface">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <SectionHeading id="contact-title" eyebrow="Contact" title="Tell me about your project" intro="Send a few details and I'll reply within one business day. This form is a demo and sends nothing." />
            <ContactForm fields={data.contactFields as FormField[]} formName="portfolio-contact" submitLabel="Send enquiry" />
          </div>
        </Section>
      </main>
      <SiteFooter brand={data.brand} links={data.nav} note={data.license} />
    </>
  );
}
