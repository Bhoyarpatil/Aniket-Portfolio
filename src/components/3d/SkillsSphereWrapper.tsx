"use client";

import dynamic from "next/dynamic";
import { resumeData } from "@/data/resume";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

const KEY_SKILLS = new Set(["React.js", "Node.js", "MongoDB", "Express.js"]);

const SkillsSphere = dynamic(() => import("./SkillsSphere"), {
  ssr: false,
  loading: () => <SkillsSphereFallback />,
});

function SkillsSphereFallback() {
  return (
    <div className="w-full h-full relative flex items-center justify-center p-5 overflow-hidden">
      {/* Static visible wireframe globe SVG in the center */}
      <svg
        viewBox="0 0 200 200"
        className="w-48 h-48 sm:w-56 sm:h-56 pointer-events-none select-none opacity-85"
        aria-hidden="true"
      >
        <circle
          cx="100"
          cy="100"
          r="76"
          fill="#FAF3EA"
          stroke="#D4500A"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="48"
          ry="76"
          fill="none"
          stroke="#D4500A"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="20"
          ry="76"
          fill="none"
          stroke="#D4500A"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="76"
          ry="24"
          fill="none"
          stroke="#D4500A"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <ellipse
          cx="100"
          cy="70"
          rx="68"
          ry="16"
          fill="none"
          stroke="#D4500A"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <ellipse
          cx="100"
          cy="130"
          rx="68"
          ry="16"
          fill="none"
          stroke="#D4500A"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
      </svg>

      {/* Neatly arranged skill labels */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 max-w-xs">
        {resumeData.skills.cloudSkills.map((skill) => {
          const isKey = KEY_SKILLS.has(skill);
          return (
            <span
              key={skill}
              className={`px-2.5 py-0.5 rounded-full bg-white/85 border border-ink/10 font-mono text-[11px] sm:text-xs ${
                isKey ? "text-terracotta font-semibold" : "text-ink"
              }`}
            >
              {skill}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function SkillsSphereWrapper() {
  const { shouldSimplify3D } = useReducedMotionAndLowPower();

  if (shouldSimplify3D) {
    return <SkillsSphereFallback />;
  }

  return <SkillsSphere />;
}
