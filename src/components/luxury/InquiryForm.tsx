"use client";
import { useEffect, useId, useState } from "react";
import { SimulatedBadge } from "@/components/shared";

type Thumb = { url: string; name: string };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function InquiryForm() {
  const uid = useId();
  const [thumbs, setThumbs] = useState<Thumb[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string | null>(null);

  useEffect(() => () => thumbs.forEach((t) => URL.revokeObjectURL(t.url)), [thumbs]);

  const onFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).filter((f) => f.type.startsWith("image/"));
    setThumbs(files.map((f) => ({ url: URL.createObjectURL(f), name: f.name })));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const next: Record<string, string> = {};
    if (!name) next.name = "Please enter your name.";
    if (!EMAIL.test(email)) next.email = "Please enter a valid email address.";
    setErrors(next);
    if (!Object.keys(next).length) setSent(name);
  };

  if (sent) {
    return (
      <div role="status" className="border border-accent bg-surface p-8">
        <h3 className="font-display text-3xl">Thank you, {sent}.</h3>
        <p className="mt-3 text-muted">Your inquiry{thumbs.length ? ` and ${thumbs.length} photo${thumbs.length > 1 ? "s" : ""}` : ""} would reach our design team within one business day. Demo only: nothing was sent or uploaded.</p>
        <button type="button" onClick={() => setSent(null)} className="mt-5 text-xs uppercase tracking-[0.25em] text-accent underline underline-offset-4">Send another inquiry</button>
      </div>
    );
  }

  const field = "mt-2 w-full border-0 border-b border-border bg-transparent px-0 py-2 text-fg focus:border-accent focus:outline-none focus:ring-0";
  const label = "block text-xs font-medium uppercase tracking-[0.25em] text-muted";
  const err = "mt-1 text-sm font-medium [color:color-mix(in_srgb,#DC2626_65%,var(--fg))]";

  return (
    <form onSubmit={onSubmit} noValidate data-testid="inquiry-form" className="space-y-8">
      <div className="flex justify-end"><SimulatedBadge label="Simulated form and upload" /></div>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>Name *</label>
          <input id={`${uid}-name`} name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-e` : undefined} />
          {errors.name && <p id={`${uid}-name-e`} role="alert" className={err}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>Email *</label>
          <input id={`${uid}-email`} name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-e` : undefined} />
          {errors.email && <p id={`${uid}-email-e`} role="alert" className={err}>{errors.email}</p>}
        </div>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-phone`} className={label}>Phone</label>
          <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor={`${uid}-scope`} className={label}>Project</label>
          <select id={`${uid}-scope`} name="scope" className={field} defaultValue="kitchen">
            <option value="kitchen">Kitchen</option>
            <option value="bath">Bathroom</option>
            <option value="living">Living space</option>
            <option value="whole">Whole-floor</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor={`${uid}-msg`} className={label}>Tell us about your home</label>
        <textarea id={`${uid}-msg`} name="message" rows={4} className={field} />
      </div>
      <div>
        <label htmlFor={`${uid}-photos`} className={label}>Photos of your space</label>
        <input id={`${uid}-photos`} type="file" accept="image/*" multiple onChange={onFiles} className="mt-3 block w-full text-sm text-muted file:mr-4 file:border file:border-fg file:bg-transparent file:px-5 file:py-2 file:text-xs file:uppercase file:tracking-[0.2em] file:text-fg hover:file:bg-fg hover:file:text-bg" />
        <p className="mt-2 text-sm text-muted">Previews stay in your browser. Nothing is uploaded.</p>
        {thumbs.length > 0 && (
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5" data-testid="upload-previews">
            {thumbs.map((t) => (
              <li key={t.url} className="aspect-square overflow-hidden bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.url} alt={`Preview of ${t.name}`} className="h-full w-full object-cover" />
              </li>
            ))}
          </ul>
        )}
      </div>
      <button type="submit" className="w-full border border-accent bg-accent px-8 py-4 text-xs font-medium uppercase tracking-[0.25em] text-accent-fg transition-colors hover:bg-transparent hover:text-accent sm:w-auto">Submit inquiry</button>
    </form>
  );
}
