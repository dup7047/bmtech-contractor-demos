"use client";
import { useId, useRef, useState } from "react";
import SimulatedBadge from "@/components/shared/SimulatedBadge";

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select" | "number"; required?: boolean; options?: string[]; wide?: boolean };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function makeRegId() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `IL-SUB-2026-${n}`;
}

function SimForm({
  name, fields, submit, success, intro, withRegistrationId,
}: {
  name: string; fields: Field[]; submit: string; success: string; intro: string; withRegistrationId?: boolean;
}) {
  const uid = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [regId, setRegId] = useState("");

  if (done) {
    return (
      <div role="status" data-testid={`${name}-success`} className="rounded-lg border border-accent bg-bg p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-xl font-semibold">Submission received</h3>
          <SimulatedBadge />
        </div>
        <p className="mt-2 text-muted">{success}</p>
        {regId && (
          <p className="mt-3 font-display text-sm font-semibold tracking-wider text-accent">
            Registration ID: <span data-testid="registration-id">{regId}</span>
          </p>
        )}
        <button type="button" className="mt-4 text-sm font-semibold text-accent underline underline-offset-4" onClick={() => { setDone(false); setValues({}); setErrors({}); setRegId(""); }}>
          Submit another
        </button>
      </div>
    );
  }

  const validate = () => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) e[f.name] = `${f.label} is required.`;
      else if (v && f.type === "email" && !EMAIL.test(v)) e[f.name] = "Enter a valid email address.";
      else if (v && f.type === "tel" && v.replace(/\D/g, "").length < 7) e[f.name] = "Enter a valid phone number.";
      else if (v && f.type === "number" && !(Number(v) >= 0)) e[f.name] = "Enter a valid number.";
    }
    return e;
  };

  return (
    <form
      noValidate
      data-testid={`${name}-form`}
      onSubmit={(ev) => {
        ev.preventDefault();
        const e = validate();
        setErrors(e);
        const first = Object.keys(e)[0];
        if (first) document.getElementById(`${uid}-${first}`)?.focus();
        else {
          if (withRegistrationId) setRegId(makeRegId());
          setDone(true);
        }
      }}
    >
      <p className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted">
        {intro} <SimulatedBadge label="Simulated, nothing is sent" />
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `${uid}-${f.name}`;
          const err = errors[f.name];
          const common = {
            id,
            name: f.name,
            value: values[f.name] ?? "",
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? `${id}-err` : undefined,
            "aria-required": f.required || undefined,
            className: `mt-1.5 w-full rounded border bg-bg px-3 py-2.5 text-fg transition-colors focus:border-accent ${err ? "border-[#FF8A80]" : "border-border"}`,
            onChange: (ev: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement & HTMLSelectElement>) => setValues((v) => ({ ...v, [f.name]: ev.target.value })),
          };
          return (
            <div key={f.name} className={f.type === "textarea" || f.wide ? "sm:col-span-2" : ""}>
              <label htmlFor={id} className="text-sm font-medium">
                {f.label}{f.required && <span aria-hidden="true" className="text-accent"> *</span>}
              </label>
              {f.type === "textarea" ? (
                <textarea rows={4} {...common} />
              ) : f.type === "select" ? (
                <select {...common}>
                  <option value="">Select…</option>
                  {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input type={f.type ?? "text"} {...common} />
              )}
              {err && <p id={`${id}-err`} className="mt-1 text-sm text-[#FF8A80]">{err}</p>}
            </div>
          );
        })}
      </div>
      <button type="submit" className="mt-6 inline-flex items-center justify-center rounded bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-accent-fg transition hover:brightness-110">
        {submit}
      </button>
    </form>
  );
}

const SHOP = ["Union", "Open shop", "Both / mixed"];
const CERT = ["None", "MBE", "WBE", "MBE/WBE", "DBE", "SDVOSB"];
const GL = ["$1 million", "$2 million", "$5 million", "$10 million+"];

export default function ContactTabs({ projectTypes, budgets, trades }: { projectTypes: string[]; budgets: string[]; trades: string[] }) {
  const uid = useId();
  const [tab, setTab] = useState<"rfp" | "sub">("rfp");
  const refs = [useRef<HTMLButtonElement>(null), useRef<HTMLButtonElement>(null)];
  const tabs = [
    { key: "rfp" as const, label: "Request a proposal" },
    { key: "sub" as const, label: "Subcontractor registration" },
  ];
  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % 2;
    else if (e.key === "ArrowLeft") n = (i + 1) % 2;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = 1;
    else return;
    e.preventDefault();
    setTab(tabs[n].key);
    refs[n].current?.focus();
  };

  return (
    <div className="rounded-lg border border-border bg-surface">
      <div role="tablist" aria-label="Contact forms" className="flex flex-col border-b border-border sm:flex-row">
        {tabs.map((t, i) => (
          <button
            key={t.key}
            ref={refs[i]}
            role="tab"
            type="button"
            id={`${uid}-tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`${uid}-panel-${t.key}`}
            tabIndex={tab === t.key ? 0 : -1}
            onClick={() => setTab(t.key)}
            onKeyDown={(e) => onKey(e, i)}
            className={`px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider transition-colors sm:flex-1 sm:text-center ${
              tab === t.key ? "bg-bg text-accent shadow-[inset_0_-3px_0_var(--accent)]" : "text-muted hover:text-fg"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${uid}-panel-rfp`} aria-labelledby={`${uid}-tab-rfp`} hidden={tab !== "rfp"} className="p-5 sm:p-8">
        {tab === "rfp" && (
          <SimForm
            name="rfp"
            intro="Tell us about your project and a preconstruction lead will respond within two business days."
            submit="Submit RFP"
            success="Thank you. In a real deployment the preconstruction team would receive your request. This is a demo, so no data left your browser."
            fields={[
              { name: "company", label: "Company", required: true },
              { name: "contact", label: "Contact name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel" },
              { name: "type", label: "Project type", type: "select", options: projectTypes, required: true },
              { name: "budget", label: "Estimated budget", type: "select", options: budgets, required: true },
              { name: "location", label: "Project address or borough", required: true },
              { name: "bid", label: "Bid due date", type: "text" },
              { name: "scope", label: "Scope summary", type: "textarea", required: true },
            ]}
          />
        )}
      </div>
      <div role="tabpanel" id={`${uid}-panel-sub`} aria-labelledby={`${uid}-tab-sub`} hidden={tab !== "sub"} className="p-5 sm:p-8">
        {tab === "sub" && (
          <SimForm
            name="sub"
            withRegistrationId
            intro="Register your firm for Ironline's approved subcontractor list."
            submit="Submit registration"
            success="Thank you. Your registration has been recorded. In a real deployment our subcontractor manager would review your safety and insurance documents. This is a demo, so nothing was sent."
            fields={[
              { name: "company", label: "Company name", required: true },
              { name: "trade", label: "Primary trade", type: "select", options: trades, required: true },
              { name: "license", label: "License #", required: true },
              { name: "insurance", label: "Insurance (GL limit)", type: "select", options: GL, required: true },
              { name: "emr", label: "Current EMR", type: "number", required: true },
              { name: "shop", label: "Union / open shop", type: "select", options: SHOP, required: true },
              { name: "cert", label: "MBE/WBE status", type: "select", options: CERT, required: true },
              { name: "bonding", label: "Bonding capacity (USD)", type: "text", required: true },
              { name: "contact", label: "Contact name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel", required: true },
            ]}
          />
        )}
      </div>
    </div>
  );
}
