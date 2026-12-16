"use client";

import { useEffect, useState } from "react";

export function useReducedMotionAndLowPower() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isVeryLowEnd, setIsVeryLowEnd] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener("change", updateMotion);

    const cores = navigator.hardwareConcurrency ?? 4;
    const memory = (navigator as Navigator & { deviceMemory?: number })
      .deviceMemory;
    const veryLowEnd =
      cores <= 2 || (typeof memory === "number" && memory <= 1);
    setIsVeryLowEnd(veryLowEnd);

    return () => {
      motionQuery.removeEventListener("change", updateMotion);
    };
  }, []);

  return {
    prefersReducedMotion,
    isLowPowerOrSmall: isVeryLowEnd,
    shouldSimplify3D: prefersReducedMotion || isVeryLowEnd,
  };
}
