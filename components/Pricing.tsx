"use client";

import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";
import { PRICING } from "@/lib/data";
import { SectionHeading, useRipple } from "./ui/shared";

export default function Pricing() {
  const ripple = useRipple();

  return (
    <section id="pricing" className="section bg-light">
      <div className="container-x">
        <SectionHeading
          eyebrow="Packages"
          title="Simple, Transparent Pricing"
          subtitle="Every project is quoted individually — these packages show what's included at each level."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {PRICING.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              whileHover={{ y: -10 }}
              className={`relative flex flex-col rounded-[2rem] p-8 ${
                p.highlighted
                  ? "bg-primary text-white shadow-glow lg:-translate-y-4 lg:scale-105"
                  : "bg-white shadow-soft"
              }`}
            >
              {p.highlighted && (
                <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-secondary to-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                  <Crown size={13} aria-hidden /> Most Popular
                </span>
              )}

              <h3 className={`font-display text-2xl font-bold ${p.highlighted ? "text-white" : "text-primary"}`}>
                {p.name}
              </h3>
              <p className={`mt-1 text-sm ${p.highlighted ? "text-white/70" : "text-gray-400"}`}>
                {p.tagline}
              </p>

              <ul className="mt-7 flex-1 space-y-3.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                      p.highlighted ? "bg-accent/25 text-accent" : "bg-secondary/10 text-secondary"
                    }`}>
                      <Check size={12} strokeWidth={3} aria-hidden />
                    </span>
                    <span className={p.highlighted ? "text-white/85" : "text-gray-600"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={ripple}
                className={`ripple mt-8 block rounded-full py-3.5 text-center font-display font-semibold transition-transform duration-300 hover:scale-105 ${
                  p.highlighted
                    ? "btn-gradient !px-0"
                    : "border-2 border-secondary text-secondary hover:bg-secondary hover:text-white"
                }`}
              >
                Get Quote
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
