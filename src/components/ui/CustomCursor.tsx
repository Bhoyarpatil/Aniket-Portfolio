"use client";

import { useEffect, useState } from "react";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

export function CustomCursor() {
  const { prefersReducedMotion } = useReducedMotionAndLowPower();
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dotPos, setDotPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    if (isTouch) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setDotPos({ x: mouseX, y: mouseY });
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest(
          "a, button, [role='button'], input, textarea, select"
        );
        setIsHovering(Boolean(interactive));
      }
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      setRingPos({ x: ringX, y: ringY });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (!enabled || !visible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70] hidden md:block"
      aria-hidden="true"
    >
      <div
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-terracotta transition-transform duration-150"
        style={{
          transform: `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) scale(${
            isHovering ? 1.5 : 1
          })`,
        }}
      />
      <div
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-terracotta/55 transition-[width,height,margin,border-color,background-color] duration-200"
        style={{
          transform: `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) scale(${
            isHovering ? 1.45 : 1
          })`,
          backgroundColor: isHovering
            ? "rgba(212, 80, 10, 0.08)"
            : "transparent",
        }}
      />
    </div>
  );
}
