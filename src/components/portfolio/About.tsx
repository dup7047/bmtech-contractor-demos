import { asset } from "@/lib/asset";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/shared";

export default function About({ paragraphs, facts }: { paragraphs: string[]; facts: { value: string; label: string }[] }) {
  return (
    <Section id="about" aria-labelledby="about-title">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="about-title" eyebrow="About" title="Built on accountability, one project at a time." />
          <div className="space-y-4 text-base leading-relaxed">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-xs text-muted sm:text-sm">{f.label}</dt>
                <dd className="font-display text-3xl font-semibold text-accent sm:text-4xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[4/3] self-center overflow-hidden rounded-sm bg-surface lg:aspect-[5/4]">
          <Image
            src={asset("/img/portfolio/hero-home.jpg")}
            alt="A finished whole-home renovation in warm evening light"
            fill
            sizes="(min-width:1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
