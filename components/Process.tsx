"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/data";
import { SectionHeading } from "./ui/shared";

export default function Process() {
  return (
    <section id="process" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="How It Works"
          title="Our Six-Step Process"
          subtitle="A proven workflow that takes you from first call to flawless finish."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <motion.div
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute left-6 top-0 h-full w-0.5 origin-top bg-gradient-to-b from-secondary to-accent md:left-1/2"
          />

          {PROCESS_STEPS.map((step, i) => {
            const left = i % 2 === 0; // alternate sides on desktop
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: left ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className={`relative mb-10 flex md:w-1/2 ${
                  left ? "md:pr-14" : "md:ml-auto md:pl-14"
                } pl-16 md:pl-0 ${!left ? "md:!pl-14" : ""}`}
              >
                {/* Number badge on the line */}
                <span
                  className={`absolute top-1 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-secondary to-accent font-display font-bold text-white shadow-glow left-0 md:left-auto ${
                    left ? "md:-right-6" : "md:-left-6"
                  }`}
                  aria-hidden
                >
                  {i + 1}
                </span>

                <div className="w-full rounded-3xl bg-light p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1">
                  <h3 className="font-display text-lg font-semibold text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-gray-500">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
