"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { prefersReducedMotion } = useReducedMotionAndLowPower();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}
