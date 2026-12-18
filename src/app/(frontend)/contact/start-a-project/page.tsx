"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

const steps = ["About you", "Project details", "Requirements", "Review"];

const industries = [
  "Construction",
  "Banking",
  "Energy",
  "Healthcare",
  "Manufacturing",
  "Oil & Gas",
  "Retail",
  "Transportation",
  "IT / Data centres",
  "Other",
];

const services = ["Solar", "Electrical", "Piping", "Not sure yet"];

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  location: string;
  services: string[];
  budget: string;
  timeline: string;
  description: string;
  challenges: string;
};

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  industry: "",
  location: "",
  services: [],
  budget: "",
  timeline: "",
  description: "",
  challenges: "",
};

export default function StartAProjectPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function toggleService(s: string) {
    setForm((f) => ({
      ...f,
      services: f.services.includes(s)
        ? f.services.filter((x) => x !== s)
        : [...f.services, s],
    }));
  }

  function next() {
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  function submit() {
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1000);
  }

  if (status === "sent") {
    return (
      <section className="flex min-h-[70vh] items-center bg-white pt-28 pb-20">
        <div className="container-wide max-w-lg text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#E8B923]/10 text-2xl text-[#E8B923]">
            ✓
          </div>
          <h1 className="text-3xl font-bold text-navy-950">Request received</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-navy-600">
            Thank you, {form.name || "there"}. Our team will review your project
            details and get back to you within one business day.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-[#E8B923] px-7 py-3 text-[14px] font-semibold text-white"
          >
            Back to home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-white pt-28 pb-10 lg:pt-36 lg:pb-12">
        <div className="container-wide">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E8B923]">
            Get started
          </p>
          <h1 className="text-[2.25rem] font-bold tracking-tight text-navy-950 sm:text-[3rem]">
            Start a project
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-navy-600">
            Share as much as you can about the industry, scope and any specific
            requirements or challenges. It only takes a few minutes.
          </p>
        </div>
      </section>

      {/* Progress */}
      <div className="border-y border-navy-100 bg-navy-50/50">
        <div className="container-wide flex gap-2 py-4 sm:gap-3">
          {steps.map((label, i) => (
            <div key={label} className="flex flex-1 flex-col gap-1.5">
              <div
                className={`h-1 rounded-full transition-colors ${
                  i <= step ? "bg-[#E8B923]" : "bg-navy-200"
                }`}
              />
              <span
                className={`hidden text-[11px] font-medium sm:block ${
                  i <= step ? "text-navy-800" : "text-navy-400"
                }`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-white py-12 lg:py-16">
        <div className="container-wide max-w-2xl">
          {/* Step 0 — About you */}
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-navy-950">About you</h2>
              <Field
                label="Full name"
                required
                value={form.name}
                onChange={(v) => update("name", v)}
              />
              <Field
                label="Email"
                type="email"
                required
                value={form.email}
                onChange={(v) => update("email", v)}
              />
              <Field
                label="Phone"
                type="tel"
                value={form.phone}
                onChange={(v) => update("phone", v)}
              />
              <Field
                label="Company"
                value={form.company}
                onChange={(v) => update("company", v)}
              />
            </div>
          )}

          {/* Step 1 — Project details */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-navy-950">Project details</h2>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-navy-700">
                  Industry <span className="text-[#E8B923]">*</span>
                </label>
                <select
                  value={form.industry}
                  onChange={(e) => update("industry", e.target.value)}
                  className="w-full rounded-sm border border-navy-200 bg-white px-3.5 py-2.5 text-[14px] outline-none focus:border-navy-400"
                >
                  <option value="">Select industry</option>
                  {industries.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </div>
              <Field
                label="Project location"
                required
                placeholder="City / site"
                value={form.location}
                onChange={(v) => update("location", v)}
              />
              <div>
                <label className="mb-2 block text-[13px] font-medium text-navy-700">
                  Services needed
                </label>
                <div className="flex flex-wrap gap-2">
                  {services.map((s) => {
                    const on = form.services.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleService(s)}
                        className={`rounded-full px-4 py-2 text-[13px] font-medium transition ${
                          on
                            ? "bg-navy-950 text-white"
                            : "bg-navy-100 text-navy-600 hover:bg-navy-200"
                        }`}
                      >
                        {on && <Check className="mr-1 inline h-3.5 w-3.5" />}
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 2 — Requirements */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-navy-950">Requirements</h2>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-navy-700">
                  Approximate budget
                </label>
                <select
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  className="w-full rounded-sm border border-navy-200 bg-white px-3.5 py-2.5 text-[14px] outline-none focus:border-navy-400"
                >
                  <option value="">Prefer not to say</option>
                  <option value="<50m">Under ₦50m</option>
                  <option value="50-200m">₦50m – ₦200m</option>
                  <option value="200m-1b">₦200m – ₦1bn</option>
                  <option value=">1b">Over ₦1bn</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-navy-700">
                  Target timeline
                </label>
                <select
                  value={form.timeline}
                  onChange={(e) => update("timeline", e.target.value)}
                  className="w-full rounded-sm border border-navy-200 bg-white px-3.5 py-2.5 text-[14px] outline-none focus:border-navy-400"
                >
                  <option value="">Flexible</option>
                  <option value="1-3">1–3 months</option>
                  <option value="3-6">3–6 months</option>
                  <option value="6-12">6–12 months</option>
                  <option value="12+">12+ months</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-navy-700">
                  Project description <span className="text-[#E8B923]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Scope, building type, capacity, phases…"
                  className="w-full resize-y rounded-sm border border-navy-200 bg-white px-3.5 py-2.5 text-[14px] outline-none focus:border-navy-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-navy-700">
                  Challenges or special requirements
                </label>
                <textarea
                  rows={3}
                  value={form.challenges}
                  onChange={(e) => update("challenges", e.target.value)}
                  placeholder="Constraints, standards, deadlines…"
                  className="w-full resize-y rounded-sm border border-navy-200 bg-white px-3.5 py-2.5 text-[14px] outline-none focus:border-navy-400"
                />
              </div>
            </div>
          )}

          {/* Step 3 — Review */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-navy-950">Review</h2>
              <dl className="space-y-4 rounded-sm border border-navy-100 bg-navy-50/40 p-6 text-[14px]">
                <Row label="Name" value={form.name} />
                <Row label="Email" value={form.email} />
                <Row label="Phone" value={form.phone || "—"} />
                <Row label="Company" value={form.company || "—"} />
                <Row label="Industry" value={form.industry || "—"} />
                <Row label="Location" value={form.location || "—"} />
                <Row
                  label="Services"
                  value={form.services.join(", ") || "—"}
                />
                <Row label="Budget" value={form.budget || "—"} />
                <Row label="Timeline" value={form.timeline || "—"} />
                <Row label="Description" value={form.description || "—"} />
                <Row label="Challenges" value={form.challenges || "—"} />
              </dl>
              <p className="text-[13px] text-navy-500">
                By submitting, you agree we may contact you about this enquiry.
              </p>
            </div>
          )}

          {/* Nav buttons */}
          <div className="mt-10 flex items-center justify-between border-t border-navy-100 pt-6">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-navy-600 disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E8B923] px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-[#C9A01A]"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={status === "sending"}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E8B923] px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-[#C9A01A] disabled:opacity-70"
              >
                {status === "sending" ? "Submitting…" : "Submit request"}
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-medium text-navy-700">
        {label}
        {required && <span className="text-[#E8B923]"> *</span>}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-sm border border-navy-200 bg-white px-3.5 py-2.5 text-[14px] outline-none focus:border-navy-400"
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 border-b border-navy-100 pb-3 sm:grid-cols-3">
      <dt className="text-[12px] font-semibold uppercase tracking-wider text-navy-400">
        {label}
      </dt>
      <dd className="sm:col-span-2 text-navy-800">{value}</dd>
    </div>
  );
}
