"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Paintbrush } from "lucide-react";

/** Brand loading screen shown briefly on first paint */
export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[100] grid place-items-center bg-primary"
          aria-label="Loading"
        >
          <div className="text-center">
            <motion.span
              animate={{ rotate: [0, 15, -15, 0], y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-secondary to-accent text-white shadow-glow"
            >
              <Paintbrush size={30} aria-hidden />
            </motion.span>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 font-display font-semibold text-white"
            >
              ColorCraft
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1 }}
              className="mx-auto mt-3 h-1 w-32 origin-left rounded-full bg-gradient-to-r from-secondary to-accent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
