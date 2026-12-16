"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

interface SectionEyebrowProps {
  eyebrow: string;
  heading: string;
  className?: string;
}

export function SectionEyebrow({
  eyebrow,
  heading,
  className = "",
}: SectionEyebrowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { prefersReducedMotion } = useReducedMotionAndLowPower();

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={
          isInView
            ? { opacity: 1, y: 0 }
            : prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 16 }
        }
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-3 mb-3"
      >
        <span className="inline-block w-8 h-[2px] bg-terracotta rounded-full" />
        <span className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-terracotta">
          {eyebrow}
        </span>
      </motion.div>

      <div className="overflow-hidden">
        <motion.h2
          initial={prefersReducedMotion ? { y: 0 } : { y: "100%" }}
          animate={
            isInView
              ? { y: 0 }
              : prefersReducedMotion
              ? { y: 0 }
              : { y: "100%" }
          }
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink"
        >
          {heading}
        </motion.h2>
      </div>
    </div>
  );
}
