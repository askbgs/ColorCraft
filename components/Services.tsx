"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/data";
import { SectionHeading } from "./ui/shared";

export default function Services() {
  return (
    <section id="services" className="section bg-light">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Services"
          title="Painting Services for Every Space"
          subtitle="From a single feature wall to entire hotels — one team, one standard of excellence."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl bg-white p-8 shadow-soft transition-shadow duration-300 hover:shadow-glow"
            >
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-secondary/10 text-secondary transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-secondary group-hover:to-accent group-hover:text-white">
                <s.icon size={26} aria-hidden />
              </div>
              <h3 className="text-lg font-semibold text-primary">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{s.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
