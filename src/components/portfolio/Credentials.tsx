import { Section, SectionHeading } from "@/components/shared";

type Cred = { title: string; detail: string; year: string };

export default function Credentials({ items }: { items: Cred[] }) {
  return (
    <Section id="credentials" aria-labelledby="cred-title" className="bg-surface">
      <SectionHeading id="cred-title" eyebrow="Credentials" title="Qualifications & certifications" intro="All credentials below are fictional sample data for this demo." />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((c) => (
          <li key={c.title} className="pf-lift flex flex-col rounded-lg border border-border bg-bg p-6">
            <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="9" r="6" />
              <path d="M8.5 14.5 7 22l5-3 5 3-1.5-7.5" />
            </svg>
            <h3 className="font-display mt-4 text-lg font-semibold leading-snug">{c.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.detail}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent">{c.year}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
