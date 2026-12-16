"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { resumeData } from "@/data/resume";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

export function IntroSplash() {
  const { prefersReducedMotion } = useReducedMotionAndLowPower();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShow(false);
      return;
    }
    const timer = setTimeout(() => setShow(false), 750);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-cream"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3"
          >
            <div className="w-16 h-16 rounded-2xl bg-ink text-white flex items-center justify-center font-ui text-2xl font-bold tracking-tight shadow-card">
              {resumeData.profile.initials}
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-stone">
              {resumeData.profile.handle}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
