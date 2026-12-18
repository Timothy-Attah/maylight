import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "End-to-end solar EPC capability",
  "Code-compliant electrical systems",
  "Precision piping & fire protection",
  "Strict HSE and quality culture",
  "Long-term client partnerships",
];

export function AboutPreview() {
  return (
    <section className="bg-navy-50 py-20 lg:py-28">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-solar-600">
              About Maylight
            </p>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
              Engineering solutions that exceed expectations
            </h2>
            <p className="mb-6 text-base leading-relaxed text-navy-600">
              Maylight is a Nigerian engineering contractor focused on solar
              energy, electrical systems and piping. We combine technical
              depth with disciplined project delivery so our clients get
              systems that perform from day one and stay reliable for years.
            </p>
            <p className="mb-8 text-base leading-relaxed text-navy-600">
              Quality management is built into
              every stage of our work — from design and procurement through
              installation, commissioning and aftercare.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition hover:text-solar-600"
            >
              More about us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-navy-200 bg-white p-8 shadow-sm lg:p-10">
            <h3 className="mb-6 text-lg font-semibold text-navy-950">
              Why clients choose us
            </h3>
            <ul className="space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-solar-500" />
                  <span className="text-navy-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
