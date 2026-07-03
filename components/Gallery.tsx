"use client";

import Image from "next/image";
import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { GALLERY } from "@/lib/data";
import { SectionHeading } from "./ui/shared";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const next = useCallback(
    () => setActive((a) => (a === null ? null : (a + 1) % GALLERY.length)),
    []
  );
  const prev = useCallback(
    () => setActive((a) => (a === null ? null : (a - 1 + GALLERY.length) % GALLERY.length)),
    []
  );

  // Keyboard navigation inside the lightbox
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, next, prev]);

  return (
    <section id="gallery" className="section bg-light">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Work"
          title="Before & After Gallery"
          subtitle="Real transformations from recent residential and commercial projects."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {GALLERY.map((img, i) => (
            <motion.button
              key={img.src}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              onClick={() => setActive(i)}
              className="group relative aspect-square overflow-hidden rounded-3xl"
              aria-label={`View ${img.label} full size`}
            >
              <Image
                src={img.src}
                alt={img.label}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex w-full items-center justify-between p-4">
                  <span className="font-display text-sm font-semibold text-white">{img.label}</span>
                  <ZoomIn size={18} className="text-white" aria-hidden />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-primary/95 p-4 backdrop-blur-sm"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <button
              className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
              aria-label="Close lightbox"
            >
              <X size={22} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-6"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>

            <motion.div
              key={active}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={GALLERY[active].src}
                alt={GALLERY[active].label}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <p className="absolute bottom-0 w-full bg-gradient-to-t from-primary/85 to-transparent p-5 font-display font-semibold text-white">
                {GALLERY[active].label}
              </p>
            </motion.div>

            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-6"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
