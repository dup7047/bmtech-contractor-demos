"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { useState } from "react";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import Section from "@/components/shared/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import Testimonials from "@/components/shared/Testimonials";
import data from "@/data/ai.json";
import ChatPanel from "./ChatPanel";
import ChatLauncher from "./ChatLauncher";
import EstimateFlow, { type Submission } from "./EstimateFlow";
import Booking from "./Booking";
import FollowUps from "./FollowUps";
import { useChat } from "./useChat";

type Lang = "en" | "es" | "zh";
const LANGS: { code: Lang; label: string; name: string; html: string }[] = [
  { code: "en", label: "EN", name: "English", html: "en" },
  { code: "es", label: "ES", name: "Español", html: "es" },
  { code: "zh", label: "中文", name: "中文", html: "zh-Hans" },
];
const NAV_IDS = ["features", "receptionist", "estimate", "booking", "followups"];

const ICONS: Record<string, React.ReactNode> = {
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  score: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  send: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  photo: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-9 9" /></>,
};

export default function AiSite() {
  const [lang, setLang] = useState<Lang>("en");
  const [submission, setSubmission] = useState<Submission | null>(null);
  const t = data.i18n[lang];
  const links = data.nav.map((n, i) => ({ label: t.nav[i], href: `/ai#${NAV_IDS[i]}` }));
  const html = LANGS.find((l) => l.code === lang)!.html;
  return (
    <>
      <SiteHeader
        brand={<span className="flex items-center gap-2"><span aria-hidden="true" className="h-3 w-3 rounded-full bg-gradient-to-br from-[#22D3EE] to-[#A78BFA]" /> {data.brand}</span>}
        links={links}
        cta={{ label: t.cta, href: "/ai#estimate" }}
        className="!bg-bg/85 backdrop-blur"
        ctaClassName="!rounded-full !bg-gradient-to-r !from-[#22D3EE] !to-[#A78BFA]"
      />
      <AiBody key={lang} lang={lang} html={html} t={t} submission={submission} onSubmit={setSubmission} onLang={setLang} />
    </>
  );
}

function AiBody({ lang, html, t, submission, onSubmit, onLang }: {
  lang: Lang;
  html: string;
  t: (typeof data.i18n)[Lang];
  submission: Submission | null;
  onSubmit: (s: Submission) => void;
  onLang: (l: Lang) => void;
}) {
  const chat = useChat(lang);

  const openFloating = () => document.querySelector<HTMLButtonElement>('[data-testid="chat-launcher"]')?.click();

  return (
    <>
      <div lang={html}>
        <main>
          {/* HERO */}
          <section aria-labelledby="hero-title" className="relative overflow-hidden">
            <div className="ai-grid-bg absolute inset-0" aria-hidden="true" />
            <div className="ai-orb -left-24 top-0 h-80 w-80 bg-[#22D3EE]/25" aria-hidden="true" />
            <div className="ai-orb -right-24 top-40 h-96 w-96 bg-[#8B5CF6]/30" aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-2 lg:pt-16">
              <div>
                <div role="group" aria-label={t.language} className="mb-8 inline-flex items-center gap-1 rounded-full border border-border bg-surface/80 p-1" data-testid="lang-toggle">
                  {LANGS.map((l) => (
                    <button key={l.code} type="button" aria-pressed={lang === l.code} aria-label={`${l.label}, ${l.name}`} title={l.name} onClick={() => onLang(l.code)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${lang === l.code ? "bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-accent-fg" : "text-muted hover:text-fg"}`}>
                      {l.label}
                    </button>
                  ))}
                </div>
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                  <span className="ai-pulse h-2 w-2 rounded-full bg-accent" aria-hidden="true" /> {t.eyebrow}
                </p>
                <h1 id="hero-title" className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="ai-gradient-text">{t.heroTitle}</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.heroSub}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#estimate" className="ai-btn">{t.ctaPrimary}</a>
                  <button type="button" onClick={() => document.getElementById("receptionist")?.scrollIntoView({ behavior: "smooth" })} className="ai-btn-ghost">{t.ctaSecondary}</button>
                </div>
                <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
                  {data.stats.map((s) => (
                    <div key={s.label}>
                      <dt className="sr-only">{s.label}</dt>
                      <dd className="font-display text-2xl font-bold sm:text-3xl">{s.value}</dd>
                      <dd className="text-xs text-muted">{s.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="relative">
                <div className="ai-border-glow relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl shadow-[#8B5CF6]/20">
                  <Image src={asset("/img/ai/hero-tablet.jpg")} alt="Contractor reviewing a project plan on a tablet with an AI scheduling dashboard" fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent" aria-hidden="true" />
                </div>
                <figure aria-label="Example conversation with the AI receptionist" className="ai-float relative z-10 -mt-12 ml-auto w-[min(20rem,92%)] rounded-2xl border border-border bg-surface/95 p-4 shadow-xl backdrop-blur lg:absolute lg:-bottom-8 lg:-left-10 lg:mt-0 lg:ml-0">
                  <figcaption className="mb-3 flex items-center gap-2 text-xs font-semibold text-muted">
                    <span className="ai-pulse h-2 w-2 rounded-full bg-accent" aria-hidden="true" /> Live preview · Simulated
                  </figcaption>
                  <p className="mb-2 max-w-[85%] rounded-2xl rounded-bl-sm border border-border bg-bg px-3 py-2 text-xs">Hi! I&apos;m the NexBuild receptionist. What are you planning?</p>
                  <p className="mb-2 ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] px-3 py-2 text-xs text-accent-fg">I need a quote for a bathroom remodel</p>
                  <p className="max-w-[90%] rounded-2xl rounded-bl-sm border border-border bg-bg px-3 py-2 text-xs">Great. Most bathrooms get a first estimate in 2 minutes. Want to start?</p>
                </figure>
              </div>
            </div>
          </section>

          {/* FEATURES */}
          <Section id="features" aria-labelledby="features-h">
            <SectionHeading id="features-h" eyebrow={t.features.eyebrow} title={t.features.title} intro={t.features.intro} />
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.features.map((f) => (
                <li key={f.title} className="ai-card p-6">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#8B5CF6]/25 text-accent">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[f.icon]}</svg>
                  </span>
                  <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
                </li>
              ))}
            </ul>
          </Section>

          {/* RECEPTIONIST */}
          <Section id="receptionist" aria-labelledby="receptionist-h" className="relative overflow-hidden bg-surface/40">
            <div className="ai-orb right-0 top-10 h-72 w-72 bg-[#8B5CF6]/20" aria-hidden="true" />
            <div className="relative grid items-center gap-10 lg:grid-cols-2 [&>*]:min-w-0">
              <div>
                <SectionHeading id="receptionist-h" eyebrow={t.receptionist.eyebrow} title={t.receptionist.title} intro={t.receptionist.intro} />
                <ul className="space-y-3 text-sm text-muted">
                  {t.receptionistBullets.map((x) => (
                    <li key={x} className="flex items-center gap-3"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />{x}</li>
                  ))}
                </ul>
                <button type="button" onClick={openFloating} className="ai-btn-ghost mt-6">{t.openFloating}</button>
              </div>
              <ChatPanel chat={chat} lang={lang} />
            </div>
          </Section>

          {/* ESTIMATE */}
          <Section id="estimate" aria-labelledby="estimate-h">
            <div className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] [&>*]:min-w-0">
              <div>
                <SectionHeading id="estimate-h" eyebrow={t.estimate.eyebrow} title={t.estimate.title} intro={t.estimate.intro} />
                <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl border border-border lg:block">
                  <Image src={asset("/img/ai/ai-home.jpg")} alt="Modern smart home interior with connected devices" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
                </div>
              </div>
              <EstimateFlow onSubmit={onSubmit} lang={lang} />
            </div>
          </Section>

          {/* BOOKING */}
          <Section id="booking" aria-labelledby="booking-h" className="relative overflow-hidden bg-surface/40">
            <div className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] [&>*]:min-w-0">
              <SectionHeading id="booking-h" eyebrow={t.booking.eyebrow} title={t.booking.title} intro={t.booking.intro} />
              <div className="min-w-0"><Booking lang={lang} /></div>
            </div>
          </Section>

          {/* FOLLOW-UPS */}
          <Section id="followups" aria-labelledby="followups-h">
            <div className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] [&>*]:min-w-0">
              <SectionHeading id="followups-h" eyebrow={t.followups.eyebrow} title={t.followups.title} intro={t.followups.intro} />
              <FollowUps submission={submission} lang={lang} />
            </div>
          </Section>

          {/* REVIEWS */}
          <Section id="reviews" aria-labelledby="reviews-h" className="bg-surface/40">
            <SectionHeading id="reviews-h" eyebrow={t.reviews.eyebrow} title={t.reviews.title} />
            <Testimonials items={data.testimonials} />
          </Section>
        </main>
      </div>
      <SiteFooter brand={data.company} links={data.footerLinks} note="Demo AI features are scripted. No real model or network calls are used." />
      <ChatLauncher chat={chat} lang={lang} />
    </>
  );
}
