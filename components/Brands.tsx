"use client";

import { BRANDS } from "@/lib/data";
import { SectionHeading } from "./ui/shared";

export default function Brands() {
  // Duplicate the list so the marquee loops seamlessly at -50%
  const loop = [...BRANDS, ...BRANDS];

  return (
    <section aria-label="Paint brands we use" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Trusted Materials"
          title="Brands We Use"
          subtitle="We only paint with products we'd put on our own walls."
        />
      </div>

      <div className="relative overflow-hidden">
        {/* Edge fade masks */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

        <ul className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
          {loop.map((brand, i) => (
            <li
              key={`${brand}-${i}`}
              className="flex h-20 w-52 shrink-0 items-center justify-center rounded-2xl border border-gray-100 bg-light font-display text-lg font-semibold text-gray-400 transition-colors duration-300 hover:border-secondary/30 hover:text-primary"
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
