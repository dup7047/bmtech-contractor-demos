"use client";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import SimulatedBadge from "@/components/shared/SimulatedBadge";
import data from "@/data/ai.json";
import { scoreLead, type LeadResult, type LeadTier } from "./leadScore";
import type { Lang } from "./receptionist";

export type Submission = { name: string; email: string; phone: string; projectType: string; result: LeadResult };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIER_STYLE: Record<string, string> = {
  Hot: "text-[#FCA5A5] border-[#FCA5A5]/50 bg-[#7F1D1D]/30",
  Warm: "text-[#FCD34D] border-[#FCD34D]/50 bg-[#78350F]/30",
  Cold: "text-[#93C5FD] border-[#93C5FD]/50 bg-[#1E3A8A]/30",
};
const TIER_LABEL: Record<Lang, Record<LeadTier, string>> = {
  en: { Hot: "Hot", Warm: "Warm", Cold: "Cold" },
  es: { Hot: "caliente", Warm: "tibio", Cold: "frío" },
  zh: { Hot: "热", Warm: "温", Cold: "冷" },
};

type Photo = { id: number; url: string; name: string };

function Choice({ name, value, label, hint, checked, onChange }: { name: string; value: string; label: string; hint?: string; checked: boolean; onChange: (v: string) => void }) {
  return (
    <label className={`flex cursor-pointer flex-col rounded-xl border px-4 py-3 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-accent ${checked ? "border-accent bg-accent/10" : "border-border bg-bg hover:border-accent/60"}`}>
      <input type="radio" className="sr-only" name={name} value={value} checked={checked} onChange={() => onChange(value)} />
      <span className="text-sm font-semibold">{label}</span>
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  );
}

export default function EstimateFlow({ onSubmit, lang = "en" }: { onSubmit: (s: Submission) => void; lang?: Lang }) {
  const uid = useId();
  const t = data.i18n[lang].estimateForm;
  const STEPS = t.steps;
  const [step, setStep] = useState(0);
  const [projectType, setProjectType] = useState("");
  const [scope, setScope] = useState("");
  const [details, setDetails] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<LeadResult | null>(null);
  const photosRef = useRef<Photo[]>([]);
  const idRef = useRef(0);
  useEffect(() => { photosRef.current = photos; }, [photos]);
  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  const validate = (): string => {
    if (step === 0 && !projectType) return t.errors.project;
    if (step === 1 && !scope) return t.errors.scope;
    if (step === 2 && !budget) return t.errors.budget;
    if (step === 3 && !timeline) return t.errors.timeline;
    if (step === 4) {
      if (!name.trim()) return t.errors.name;
      if (!EMAIL.test(email)) return t.errors.email;
    }
    return "";
  };

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    setError(err);
    if (err) return;
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    const r = scoreLead({ projectType, scope, budget, timeline, photos: photos.length, details });
    setResult(r);
    onSubmit({ name: name.trim(), email: email.trim(), phone: phone.trim(), projectType, result: r });
  };

  const addPhotos = (files: FileList | null) => {
    if (!files) return;
    const room = 4 - photos.length;
    const added = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, room)
      .map((f) => ({ id: idRef.current++, url: URL.createObjectURL(f), name: f.name }));
    setPhotos((p) => [...p, ...added]);
  };
  const removePhoto = (id: number) => {
    setPhotos((p) => {
      const hit = p.find((x) => x.id === id);
      if (hit) URL.revokeObjectURL(hit.url);
      return p.filter((x) => x.id !== id);
    });
  };
  const reset = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]); setResult(null); setStep(0); setProjectType(""); setScope(""); setBudget(""); setTimeline(""); setDetails(""); setName(""); setEmail(""); setPhone(""); setError("");
  };

  if (result) {
    const deg = Math.round((result.score / 100) * 360);
    const blurb = result.tier === "Hot" ? t.hot : result.tier === "Warm" ? t.warm : t.cold;
    return (
      <div className="ai-card ai-rise p-6 sm:p-8" role="status" data-testid="lead-result">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-xl font-semibold">{t.resultTitle}</h3>
          <SimulatedBadge label="Simulated scoring" />
        </div>
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative mx-auto h-36 w-36 shrink-0 rounded-full sm:mx-0" style={{ background: `conic-gradient(#22D3EE 0deg, #A78BFA ${deg}deg, #26334D ${deg}deg)` }}>
            <div className="absolute inset-3 flex flex-col items-center justify-center rounded-full bg-surface">
              <span className="font-display text-4xl font-bold" data-testid="lead-score">{result.score}</span>
              <span className="text-xs text-muted">{t.outOf}</span>
            </div>
          </div>
          <div>
            <p className={`inline-block rounded-full border px-3 py-1 text-sm font-semibold ${TIER_STYLE[result.tier]}`} data-testid="lead-tier">
              {t.lead.replace("{tier}", TIER_LABEL[lang][result.tier])}
            </p>
            <p className="mt-3 text-sm text-muted">{blurb}</p>
          </div>
        </div>
        <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted">{t.why}</h4>
        <ul className="mt-3 space-y-2 text-sm" data-testid="lead-reasons">
          {result.reasons.map((r) => (
            <li key={r} className="flex gap-2"><span aria-hidden="true" className="text-accent">▸</span><span>{r}</span></li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{t.triggered}</p>
        <button type="button" onClick={reset} className="ai-btn-ghost mt-4">{t.another}</button>
      </div>
    );
  }

  const g = (s: string) => `${uid}-${s}`;
  const types = data.projectTypes;
  return (
    <form onSubmit={next} noValidate className="ai-card p-6 sm:p-8" aria-label="Estimate request" data-testid="estimate-form">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold" aria-live="polite">{t.stepOf.replace("{n}", String(step + 1)).replace("{total}", String(STEPS.length))} <span className="text-accent">{STEPS[step]}</span></p>
        <SimulatedBadge label="Simulated, nothing is sent" />
      </div>
      <div className="mb-6 flex gap-1.5" aria-hidden="true">
        {STEPS.map((s, i) => (
          <span key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-gradient-to-r from-[#22D3EE] to-[#A78BFA]" : "bg-border"}`} />
        ))}
      </div>

      {step === 0 && (
        <fieldset>
          <legend className="mb-3 font-display text-lg font-semibold">{t.projectLegend}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {types.map((value, i) => (
              <Choice key={value} name="projectType" value={value} label={t.projectTypes[i]} checked={projectType === value} onChange={setProjectType} />
            ))}
          </div>
        </fieldset>
      )}
      {step === 1 && (
        <fieldset>
          <legend className="mb-3 font-display text-lg font-semibold">{t.scopeLegend}</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {t.scopes.map((s) => <Choice key={s.value} name="scope" value={s.value} label={s.label} hint={s.hint} checked={scope === s.value} onChange={setScope} />)}
          </div>
          <label htmlFor={g("details")} className="mt-5 block text-sm font-medium">{t.details} <span className="text-muted">{t.optional}</span></label>
          <textarea id={g("details")} value={details} onChange={(e) => setDetails(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none" placeholder={t.detailsPlaceholder} />
        </fieldset>
      )}
      {step === 2 && (
        <fieldset>
          <legend className="mb-3 font-display text-lg font-semibold">{t.budgetLegend}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.budgets.map((b) => <Choice key={b.value} name="budget" value={b.value} label={b.label} checked={budget === b.value} onChange={setBudget} />)}
          </div>
        </fieldset>
      )}
      {step === 3 && (
        <fieldset>
          <legend className="mb-3 font-display text-lg font-semibold">{t.timelineLegend}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.timelines.map((tl) => <Choice key={tl.value} name="timeline" value={tl.value} label={tl.label} checked={timeline === tl.value} onChange={setTimeline} />)}
          </div>
        </fieldset>
      )}
      {step === 4 && (
        <div className="space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor={g("photos")} className="font-display text-lg font-semibold">{t.photos} <span className="text-sm font-normal text-muted">{t.photosHint}</span></label>
              <SimulatedBadge label="Simulated upload" />
            </div>
            <input id={g("photos")} data-testid="photo-input" type="file" accept="image/*" multiple disabled={photos.length >= 4} onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} className="mt-3 block w-full text-sm text-muted file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-surface file:px-4 file:py-2 file:text-sm file:font-semibold file:text-fg hover:file:bg-border" />
            <p className="mt-1 text-xs text-muted">{t.photosNote}</p>
            {photos.length > 0 && (
              <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4" data-testid="photo-previews">
                {photos.map((p) => (
                  <li key={p.id} className="relative aspect-square overflow-hidden rounded-xl border border-border">
                    <Image src={p.url} alt={`Preview of uploaded photo ${p.name}`} fill unoptimized sizes="(min-width: 640px) 120px, 45vw" className="object-cover" />
                    <button type="button" onClick={() => removePhoto(p.id)} aria-label={t.removePhoto.replace("{name}", p.name)} className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-bg/80 text-fg hover:bg-bg">
                      <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" /></svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={g("name")} className="block text-sm font-medium">{t.name}</label>
              <input id={g("name")} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg focus:border-accent focus:outline-none" />
            </div>
            <div>
              <label htmlFor={g("email")} className="block text-sm font-medium">{t.email}</label>
              <input id={g("email")} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg focus:border-accent focus:outline-none" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={g("phone")} className="block text-sm font-medium">{t.phone} <span className="text-muted">{t.optional}</span></label>
              <input id={g("phone")} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg focus:border-accent focus:outline-none" />
            </div>
          </div>
        </div>
      )}

      <p role="alert" className="mt-4 min-h-5 text-sm text-[#FCA5A5]">{error}</p>
      <div className="mt-2 flex flex-wrap justify-between gap-3">
        <button type="button" onClick={() => { setError(""); setStep(Math.max(0, step - 1)); }} disabled={step === 0} className="ai-btn-ghost disabled:opacity-40">{t.back}</button>
        <button type="submit" className="ai-btn" data-testid="estimate-next">{step === STEPS.length - 1 ? t.scoreCta : t.continue}</button>
      </div>
    </form>
  );
}
