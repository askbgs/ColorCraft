"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { REVIEWS } from "@/lib/data";
import { SectionHeading } from "./ui/shared";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + REVIEWS.length) % REVIEWS.length);
  };

  // Autoplay every 6s
  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const r = REVIEWS[index];

  return (
    <section id="reviews" className="section bg-light">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Customers Say"
          subtitle="Six of the five-star reviews our clients have left us."
        />

        <div className="relative mx-auto max-w-3xl">
          <Quote aria-hidden className="absolute -top-6 left-4 h-16 w-16 text-secondary/10" />

          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -80 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="rounded-[2rem] bg-white p-8 text-center shadow-soft sm:p-12"
              >
                <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full ring-4 ring-secondary/15">
                  <Image src={r.photo} alt={r.name} width={80} height={80} loading="lazy" />
                </div>
                <div className="mb-4 flex justify-center gap-1 text-accent" aria-label={`${r.rating} star rating`}>
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" aria-hidden />
                  ))}
                </div>
                <blockquote className="text-lg leading-relaxed text-gray-600">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-display font-semibold text-primary">{r.name}</p>
                  <p className="text-sm text-gray-400">{r.role}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              onClick={() => go(-1)}
              className="rounded-full bg-white p-3 text-primary shadow-soft transition hover:bg-secondary hover:text-white"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Review navigation">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-secondary" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                  aria-selected={i === index}
                  role="tab"
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              className="rounded-full bg-white p-3 text-primary shadow-soft transition hover:bg-secondary hover:text-white"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
