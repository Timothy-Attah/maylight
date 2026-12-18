"use client";

import { clients } from "@/lib/data";

export function Clients() {
  return (
    <section className="border-y border-navy-100 bg-white py-12 lg:py-14">
      <div className="container-wide">
        <p className="mb-8 text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-navy-500">
          Clients we&apos;ve worked with
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 md:gap-x-14">
          {clients.map((name) => (
            <div
              key={name}
              className="text-[15px] font-semibold tracking-tight text-navy-400 transition hover:text-navy-700 sm:text-base"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
