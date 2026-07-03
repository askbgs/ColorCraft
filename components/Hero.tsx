"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Paintbrush, Droplet, SprayCan } from "lucide-react";
import { useRef, useState } from "react";
import { useRipple } from "./ui/shared";

const TRUST_BADGES = [
  { icon: Star, text: "Rated 5 Stars", stars: true },
  { icon: Paintbrush, text: "500+ Projects" },
  { icon: Droplet, text: "10+ Years Experience" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ripple = useRipple();
  const [glow, setGlow] = useState({ x: -500, y: -500 });

  // Parallax: background moves slower than scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
      onMouseMove={(e) => setGlow({ x: e.clientX, y: e.clientY })}
      aria-label="Hero"
    >
      {/* Parallax background image */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1920&q=80"
          alt="Modern house being professionally painted"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-primary/90" />
      </motion.div>

      {/* Mouse-follow glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background: `radial-gradient(500px circle at ${glow.x}px ${glow.y}px, rgba(37,99,235,0.18), transparent 60%)`,
        }}
      />

      {/* Floating paint elements */}
      <FloatingDecor />

      {/* Content */}
      <motion.div style={{ y: contentY }} className="container-x pt-28 pb-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl 2xl:text-7xl"
        >
          Transform Your Home with{" "}
          <span className="bg-gradient-to-r from-blue-400 to-accent bg-clip-text text-transparent">
            Professional Painting
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-white/80 sm:text-xl"
        >
          Premium residential and commercial painting services with flawless
          finishes and guaranteed satisfaction.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a href="#contact" onClick={ripple} className="btn-gradient ripple w-full sm:w-auto">
            Get Free Quote
          </a>
          <a href="#gallery" onClick={ripple} className="btn-outline ripple w-full sm:w-auto">
            View Our Projects
          </a>
        </motion.div>

        {/* Trust badges — glass cards */}
        <motion.ul
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mx-auto mt-14 flex max-w-3xl flex-col items-stretch justify-center gap-4 sm:flex-row"
        >
          {TRUST_BADGES.map((b) => (
            <li key={b.text} className="glass flex flex-1 items-center justify-center gap-3 rounded-2xl px-6 py-4">
              {b.stars ? (
                <span className="flex text-accent" aria-label="5 star rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" aria-hidden />
                  ))}
                </span>
              ) : (
                <b.icon size={20} className="text-accent" aria-hidden />
              )}
              <span className="font-display text-sm font-semibold text-white">{b.text}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        aria-hidden
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="h-10 w-6 rounded-full border-2 border-white/50 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-white/70" />
        </div>
      </motion.div>
    </section>
  );
}

/** Animated floating paint brushes & splashes */
function FloatingDecor() {
  const items = [
    { Icon: Paintbrush, cls: "left-[8%] top-[22%]", size: 44, delay: 0 },
    { Icon: SprayCan, cls: "right-[10%] top-[28%]", size: 40, delay: 1.2 },
    { Icon: Droplet, cls: "left-[15%] bottom-[18%]", size: 34, delay: 0.6 },
    { Icon: Paintbrush, cls: "right-[16%] bottom-[24%]", size: 36, delay: 1.8 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
      {items.map(({ Icon, cls, size, delay }, i) => (
        <motion.div
          key={i}
          className={`absolute ${cls} text-white/20`}
          animate={{ y: [0, -20, 0], rotate: [-8, 8, -8] }}
          transition={{ repeat: Infinity, duration: 6, delay, ease: "easeInOut" }}
        >
          <Icon size={size} />
        </motion.div>
      ))}
      {/* Paint splash blobs */}
      <motion.div
        className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-secondary/25 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
        animate={{ scale: [1.15, 1, 1.15] }}
        transition={{ repeat: Infinity, duration: 9 }}
      />
    </div>
  );
}
