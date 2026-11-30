import { asset } from "@/lib/asset";
import { Section } from "@/components/shared";

export default function Download() {
  return (
    <Section id="download" aria-labelledby="dl-title" className="bg-fg text-bg">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F3B779]">Portfolio</p>
          <h2 id="dl-title" className="font-display mt-2 text-3xl font-semibold sm:text-4xl">Take the portfolio with you</h2>
          <p className="mt-3 text-[#D9D6CB]">A four-page PDF with career summary, selected projects, credentials, and references. Sample document, about 2 MB.</p>
        </div>
        <a
          href={asset("/marcus-hale-portfolio.pdf")}
          download
          className="pf-btn inline-flex shrink-0 items-center justify-center gap-2 rounded bg-bg px-6 py-3 font-semibold text-fg hover:bg-accent hover:text-accent-fg"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16" />
          </svg>
          Download portfolio (PDF)
        </a>
      </div>
    </Section>
  );
}
