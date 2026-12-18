import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="bg-navy-950 py-20 lg:py-24">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to power your next project?
          </h2>
          <p className="mb-10 text-lg text-navy-300">
            Tell us about your solar, electrical or piping requirements. Our
            team will respond with a clear, practical proposal.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-solar-500 px-8 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-solar-400"
            >
              Request a consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Explore services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
