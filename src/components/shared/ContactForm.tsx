"use client";
import { useId, useState } from "react";
import SimulatedBadge from "./SimulatedBadge";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  placeholder?: string;
};

const DEFAULT_FIELDS: FormField[] = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "message", label: "How can we help?", type: "textarea", required: true },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({
  fields = DEFAULT_FIELDS,
  submitLabel = "Send message",
  successTitle = "Thank you, message received",
  successText = "This is a demo: nothing was sent. A real site would reply within one business day.",
  className = "",
  formName = "contact",
}: {
  fields?: FormField[];
  submitLabel?: string;
  successTitle?: string;
  successText?: string;
  className?: string;
  formName?: string;
}) {
  const uid = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) e[f.name] = `${f.label} is required.`;
      else if (v && f.type === "email" && !EMAIL.test(v)) e[f.name] = "Enter a valid email address.";
      else if (v && f.type === "tel" && v.replace(/\D/g, "").length < 7) e[f.name] = "Enter a valid phone number.";
    }
    return e;
  };

  if (done) {
    return (
      <div role="status" data-testid={`${formName}-success`} className={`rounded-lg border border-accent bg-surface p-6 ${className}`}>
        <h3 className="font-display text-xl font-semibold">{successTitle}</h3>
        <p className="mt-2 text-muted">{successText}</p>
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-accent underline"
          onClick={() => {
            setDone(false);
            setValues({});
          }}
        >
          Send another
        </button>
      </div>
    );
  }

  const base = "mt-1 w-full rounded border bg-bg px-3 py-2 text-fg";
  return (
    <form
      noValidate
      data-testid={`${formName}-form`}
      className={`space-y-4 ${className}`}
      onSubmit={(ev) => {
        ev.preventDefault();
        const e = validate();
        setErrors(e);
        if (Object.keys(e).length === 0) setDone(true);
        else document.getElementById(`${uid}-${Object.keys(e)[0]}`)?.focus();
      }}
    >
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = errors[f.name];
        const common = {
          id,
          name: f.name,
          required: f.required,
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? `${id}-err` : undefined,
          value: values[f.name] ?? "",
          className: `${base} ${err ? "border-[#DC2626]" : "border-border"}`,
          placeholder: f.placeholder,
        };
        const set = (v: string) => setValues((s) => ({ ...s, [f.name]: v }));
        return (
          <div key={f.name}>
            <label htmlFor={id} className="block text-sm font-medium">
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea {...common} rows={4} onChange={(e) => set(e.target.value)} />
            ) : f.type === "select" ? (
              <select {...common} onChange={(e) => set(e.target.value)}>
                <option value="">Select…</option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input {...common} type={f.type ?? "text"} onChange={(e) => set(e.target.value)} />
            )}
            {err && (
              <p id={`${id}-err`} role="alert" className="mt-1 text-sm font-medium [color:color-mix(in_srgb,#DC2626_65%,var(--fg))]">
                {err}
              </p>
            )}
          </div>
        );
      })}
      <div className="flex items-center gap-3">
        <button type="submit" className="rounded bg-accent px-5 py-2.5 font-semibold text-accent-fg hover:opacity-90">
          {submitLabel}
        </button>
        <SimulatedBadge label="Simulated, no data sent" />
      </div>
    </form>
  );
}
