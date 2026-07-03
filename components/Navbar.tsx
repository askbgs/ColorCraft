"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Paintbrush, Phone } from "lucide-react";
import { NAV_LINKS, CONTACT_INFO } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Transparent over hero → glass card after 40px of scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 shadow-soft backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="container-x flex h-[76px] items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <Link href="#" className="flex items-center gap-2" aria-label="ColorCraft Painting home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white shadow-glow">
            <Paintbrush size={20} aria-hidden />
          </span>
          <span className={`font-display text-xl font-bold ${scrolled ? "text-primary" : "text-white"}`}>
            ColorCraft
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  scrolled ? "text-dark" : "text-white/90"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
            className={`flex items-center gap-2 text-sm font-semibold ${scrolled ? "text-primary" : "text-white"}`}
          >
            <Phone size={16} aria-hidden /> {CONTACT_INFO.phone}
          </a>
          <a href="#contact" className="btn-gradient !px-6 !py-3 text-sm">
            Get Free Quote
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden ${scrolled ? "text-primary" : "text-white"}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-medium text-dark hover:bg-light hover:text-secondary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="px-4 pt-2">
                <a href="#contact" onClick={() => setOpen(false)} className="btn-gradient block text-center text-sm">
                  Get Free Quote
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
