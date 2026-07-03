"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, MessageCircle, Paintbrush } from "lucide-react";
import { CONTACT_INFO } from "@/lib/data";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  const [showCta, setShowCta] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
      setShowCta(window.scrollY > window.innerHeight); // CTA appears after the hero
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp — always visible, bottom-left */}
      <motion.a
        href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi%20ColorCraft!%20I%27d%20like%20a%20free%20painting%20quote.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        whileHover={{ scale: 1.12 }}
        className="fixed bottom-6 left-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-green-500 text-white shadow-glow"
      >
        <MessageCircle size={26} aria-hidden />
        {/* Pulse ring */}
        <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-green-500/40" />
      </motion.a>

      {/* Floating CTA — appears after hero */}
      <AnimatePresence>
        {showCta && (
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            whileHover={{ scale: 1.06 }}
            className="btn-gradient fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2 !px-6 !py-3 text-sm md:flex"
          >
            <Paintbrush size={16} aria-hidden /> Get Free Quote
          </motion.a>
        )}
      </AnimatePresence>

      {/* Back to top — bottom-right */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-primary text-white shadow-soft transition-colors hover:bg-secondary"
          >
            <ArrowUp size={20} aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
