"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { resumeData } from "@/data/resume";
import { HeroSceneWrapper } from "@/components/3d/HeroSceneWrapper";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

function AnimatedCount({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const { prefersReducedMotion } = useReducedMotionAndLowPower();

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }
    let start = 0;
    const duration = 700;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setCount(start);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    const rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, prefersReducedMotion]);

  return <span ref={ref}>{count}</span>;
}

function TypewriterRole() {
  const roles = resumeData.hero.roles;
  const { prefersReducedMotion } = useReducedMotionAndLowPower();
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 65);
    } else if (!deleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 36);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex, roles, prefersReducedMotion]);

  const text = prefersReducedMotion
    ? roles[0]
    : roles[roleIndex].slice(0, charIndex);

  return (
    <div className="flex items-center gap-2 font-mono text-base sm:text-lg text-ink font-medium min-h-[28px]">
      <ChevronRight className="w-5 h-5 text-terracotta shrink-0" />
      <span>{text}</span>
      {!prefersReducedMotion && (
        <span className="inline-block w-[2px] h-5 bg-terracotta animate-pulse" />
      )}
    </div>
  );
}

function AnimatedLetters({
  text,
  baseDelay = 0,
}: {
  text: string;
  baseDelay?: number;
}) {
  const { prefersReducedMotion } = useReducedMotionAndLowPower();

  if (prefersReducedMotion) {
    return <span>{text}</span>;
  }

  return (
    <span className="inline-block overflow-hidden">
      {text.split("").map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.45,
            delay: baseDelay + i * 0.03,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export function HeroSection() {
  const { profile, hero } = resumeData;

  return (
    <section
      id="top"
      className="relative hero-dot-grid pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top-left Photo + Availability + Degree */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="flex items-center gap-3.5"
            >
              <ProfileAvatar variant="thumbnail" />
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-ink/10 px-3 py-1 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-xs font-medium text-ink">
                    {profile.availability}
                  </span>
                </div>
                <p className="font-mono text-xs text-stone">{profile.title}</p>
              </div>
            </motion.div>

            {/* Giant Two-Line Heading */}
            <h1 className="text-5xl sm:text-7xl lg:text-[84px] font-black tracking-tighter leading-[0.94] text-ink">
              <span className="block">
                <AnimatedLetters text={profile.firstName} baseDelay={0.15} />
              </span>
              <span className="block">
                <AnimatedLetters text={profile.lastName} baseDelay={0.32} />
              </span>
            </h1>

            {/* Typewriter Line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.45 }}
            >
              <TypewriterRole />
            </motion.div>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.55 }}
              className="text-base sm:text-lg text-stone max-w-2xl leading-relaxed"
            >
              {hero.summary}
            </motion.p>

            {/* Tech Pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.62 }}
              className="flex flex-wrap gap-2"
            >
              {hero.techPills.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-ink/10 font-mono text-xs font-medium text-ink shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.7 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("projects")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-terracotta text-white px-6 py-3 text-sm font-ui font-medium transition-colors shadow-sm"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="inline-flex items-center justify-center rounded-full border border-ink/20 bg-white/80 hover:bg-white hover:border-ink text-ink px-6 py-3 text-sm font-ui font-medium transition-all"
                >
                  Contact Me
                </a>
              </MagneticButton>

              <MagneticButton>
                <ResumeButton />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: 3D Card + 3 Stat Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="bg-white rounded-card border border-ink/10 shadow-card h-[300px] sm:h-[340px] lg:h-[360px] overflow-hidden relative">
              <HeroSceneWrapper />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {hero.stats.map((stat) => (
                <div
                  key={stat.title}
                  className="bg-white rounded-2xl border border-ink/10 p-3.5 sm:p-4 shadow-sm hover:-translate-y-0.5 transition-transform"
                >
                  <p className="font-ui font-bold text-sm sm:text-base text-ink leading-tight">
                    {stat.isNumeric ? (
                      <>
                        <AnimatedCount target={stat.value} /> {stat.title}
                      </>
                    ) : (
                      stat.title
                    )}
                  </p>
                  <p className="font-mono text-[11px] sm:text-xs text-stone mt-1">
                    {stat.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
