"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const offices = [
  {
    city: "Lagos",
    lines: ["7, Lanre Awolokun Street,", "Gbagada Phase 2, Lagos, Nigeria."],
  },
  {
    city: "Abuja",
    lines: [
      "12th Floor, Labour House,",
      "Plot 820/821, Central Business District,",
      "Garki, Abuja, Nigeria.",
    ],
  },
  {
    city: "Port Harcourt",
    lines: [
      "Mercy Mall Complex,",
      "No 7, Trans-Woji Road,",
      "Port Harcourt, Rivers State, Nigeria.",
    ],
  },
];

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Hook to API / Payload later
    setTimeout(() => setStatus("sent"), 900);
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="container-wide">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E8B923]">
            Contact
          </p>
          <h1 className="max-w-3xl text-[2.5rem] font-bold leading-[1.12] tracking-tight text-navy-950 sm:text-[3.25rem] lg:text-[3.75rem]">
            Contact us.
          </h1>
          <p className="mt-5 max-w-xl text-[16px] leading-[1.7] text-navy-600">
            Questions about a solar, electrical or piping project? Reach out —
            our engineers and support team are ready to help.
          </p>
        </div>
      </section>

      {/* Main grid */}
      <section className="border-t border-navy-100 bg-white pb-20 lg:pb-28">
        <div className="container-wide grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left — details */}
          <div className="lg:col-span-5">
            <div className="space-y-10">
              <div>
                <h2 className="mb-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                  Offices
                </h2>
                <div className="space-y-6">
                  {offices.map((o) => (
                    <div key={o.city} className="flex gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B923]" />
                      <div>
                        <p className="text-[14px] font-semibold text-navy-950">
                          {o.city}
                        </p>
                        {o.lines.map((line) => (
                          <p
                            key={line}
                            className="text-[14px] leading-relaxed text-navy-600"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-navy-100 pt-8">
                <a
                  href="tel:+23413429157"
                  className="flex items-center gap-3 text-[15px] text-navy-800 transition hover:text-[#E8B923]"
                >
                  <Phone className="h-4 w-4 text-[#E8B923]" />
                  +234 (1) 342 9157
                </a>
                <a
                  href="mailto:info@maylight.com"
                  className="flex items-center gap-3 text-[15px] text-navy-800 transition hover:text-[#E8B923]"
                >
                  <Mail className="h-4 w-4 text-[#E8B923]" />
                  info@maylight.com
                </a>
                <a
                  href="mailto:bd@maylight.com"
                  className="flex items-center gap-3 text-[15px] text-navy-800 transition hover:text-[#E8B923]"
                >
                  <Mail className="h-4 w-4 text-[#E8B923]" />
                  bd@maylight.com
                </a>
                <div className="flex items-start gap-3 text-[14px] text-navy-600">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B923]" />
                  <span>
                    Business hours: 9am – 5pm
                    <br />
                    <span className="text-navy-400">
                      We typically respond within one business day.
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-navy-100 bg-navy-50/40 p-6 sm:p-8 lg:p-10">
              {status === "sent" ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E8B923]/10 text-[#E8B923]">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-navy-950">
                    Message sent
                  </h3>
                  <p className="mt-2 max-w-sm text-[15px] text-navy-600">
                    Thank you. We&apos;ll get back to you as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-[13px] font-semibold text-[#E8B923]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-navy-950">
                      Send a message
                    </h2>
                    <p className="mt-1 text-[14px] text-navy-500">
                      Tell us about your project and we&apos;ll follow up.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" name="name" required />
                    <Field label="Email" name="email" type="email" required />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Phone" name="phone" type="tel" />
                    <Field label="Company" name="company" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-medium text-navy-700">
                      Service interest
                    </label>
                    <select
                      name="service"
                      className="w-full rounded-sm border border-navy-200 bg-white px-3.5 py-2.5 text-[14px] text-navy-900 outline-none transition focus:border-navy-400"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option value="solar">Solar</option>
                      <option value="electrical">Electrical</option>
                      <option value="piping">Piping</option>
                      <option value="general">General enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-medium text-navy-700">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Project location, scope, timeline…"
                      className="w-full resize-y rounded-sm border border-navy-200 bg-white px-3.5 py-2.5 text-[14px] text-navy-900 outline-none transition placeholder:text-navy-400 focus:border-navy-400"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#E8B923] px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#C9A01A] disabled:opacity-70 sm:w-auto"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="relative h-[320px] overflow-hidden bg-navy-200 lg:h-[400px]">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-200 via-navy-300 to-navy-400" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-medium uppercase tracking-wider text-navy-500">
            Map placeholder — Lagos HQ
          </span>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-medium text-navy-700">
        {label}
        {required && <span className="text-[#E8B923]"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-sm border border-navy-200 bg-white px-3.5 py-2.5 text-[14px] text-navy-900 outline-none transition focus:border-navy-400"
      />
    </div>
  );
}
