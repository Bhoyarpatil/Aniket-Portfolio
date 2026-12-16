"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const { prefersReducedMotion } = useReducedMotionAndLowPower();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-terracotta origin-left z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
}
