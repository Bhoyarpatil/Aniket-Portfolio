"use client";

import dynamic from "next/dynamic";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <HeroSceneFallback />,
});

function HeroSceneFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      <div className="w-44 h-44 rounded-full bg-gradient-to-br from-[#5E1624] via-[#7E2133] to-terracotta/80 shadow-card opacity-90" />
      <div className="absolute top-8 right-10 w-8 h-8 rounded-full border-2 border-terracotta/50" />
      <div className="absolute bottom-10 left-10 w-6 h-6 rounded-full bg-terracotta/80" />
    </div>
  );
}

export function HeroSceneWrapper() {
  const { shouldSimplify3D } = useReducedMotionAndLowPower();

  if (shouldSimplify3D) {
    return <HeroSceneFallback />;
  }

  return <HeroScene />;
}
