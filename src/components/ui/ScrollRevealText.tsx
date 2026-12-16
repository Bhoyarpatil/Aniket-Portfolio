"use client";

import { motion, MotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

function RevealWord({
  word,
  progress,
  range,
  isLast,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isLast: boolean;
}) {
  const [start, end] = range;
  const mid = start + (end - start) * 0.45;

  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const y = useTransform(progress, [start, end], [6, 0]);
  const color = useTransform(
    progress,
    [start, mid, end],
    ["#111111", "#D4500A", "#111111"]
  );

  return (
    <>
      <motion.span
        aria-hidden="true"
        style={{
          opacity,
          y,
          color,
          willChange: "opacity, transform",
        }}
        className="inline-block"
      >
        {word}
      </motion.span>
      {!isLast && <span aria-hidden="true"> </span>}
    </>
  );
}

export function ScrollRevealText({
  text,
  className = "",
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { prefersReducedMotion } = useReducedMotionAndLowPower();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return <p className={`text-ink ${className}`}>{text}</p>;
  }

  const words = text.split(" ");
  const total = words.length;

  return (
    <p ref={containerRef} aria-label={text} className={className}>
      {words.map((word, idx) => {
        const start = idx / total;
        const end = Math.min(1, start + 1 / total);
        return (
          <RevealWord
            key={`${word}-${idx}`}
            word={word}
            progress={smoothProgress}
            range={[start, end]}
            isLast={idx === total - 1}
          />
        );
      })}
    </p>
  );
}
