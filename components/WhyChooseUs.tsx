"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { WHY_US } from "@/lib/data";
import { Reveal } from "./ui/shared";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section bg-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        {/* Left — image with floating accent card */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=900&q=80"
              alt="Professional painter at work"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
          {/* Floating glass stat card */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute -bottom-6 -right-4 rounded-2xl border border-gray-100 bg-white/90 p-5 shadow-glow backdrop-blur-xl sm:-right-8"
          >
            <p className="font-display text-3xl font-bold text-secondary">10+</p>
            <p className="text-sm text-gray-500">Years of Excellence</p>
          </motion.div>
        </Reveal>

        {/* Right — checklist */}
        <div>
          <Reveal>
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="h2">Craftsmanship You Can Trust</h2>
            <p className="mt-4 text-lg text-gray-500">
              Every ColorCraft project is delivered by licensed professionals
              using premium materials — finished on time and left spotless.
            </p>
          </Reveal>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {WHY_US.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex items-center gap-3 rounded-2xl bg-light px-5 py-4 transition-colors hover:bg-secondary/5"
              >
                <CheckCircle2 className="shrink-0 text-accent" size={22} aria-hidden />
                <span className="font-medium text-primary">{item}</span>
              </motion.li>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <a href="#contact" className="btn-gradient mt-10 inline-block">
              Get Free Quote
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
