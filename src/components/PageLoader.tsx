"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { portfolioConfig } from "@/data/portfolio";

export function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a060c]"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-300/35 bg-[#160d19] shadow-[0_0_40px_rgba(249,168,212,0.28)]"
            >
              <span className="font-mono text-lg font-bold tracking-wider text-pink-200">
                {portfolioConfig.profile.brandMonogram}
              </span>
              <span className="absolute -inset-px rounded-2xl border border-rose-300/20" />
            </motion.div>
            <div className="h-0.5 w-28 overflow-hidden rounded-full bg-pink-950/60">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-pink-200 via-pink-300 to-rose-300"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
