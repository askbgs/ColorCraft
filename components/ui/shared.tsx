"use client";

// ---------------------------------------------------------------
// Small reusable building blocks shared across sections
// ---------------------------------------------------------------
import { motion } from "framer-motion";
import { MouseEvent, ReactNode } from "react";

/** Fade-up on scroll wrapper */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Eyebrow + title + optional subtitle, centered */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h2">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-gray-500">{subtitle}</p>}
    </Reveal>
  );
}

/** Adds a material-style ripple to any clickable element */
export function useRipple() {
  return (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const circle = document.createElement("span");
    const d = Math.max(el.clientWidth, el.clientHeight);
    const rect = el.getBoundingClientRect();
    circle.className = "ripple-circle";
    circle.style.width = circle.style.height = `${d}px`;
    circle.style.left = `${e.clientX - rect.left - d / 2}px`;
    circle.style.top = `${e.clientY - rect.top - d / 2}px`;
    el.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  };
}
