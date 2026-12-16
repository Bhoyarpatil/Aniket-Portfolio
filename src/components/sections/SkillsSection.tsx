"use client";

import { motion, useInView } from "framer-motion";
import { Rotate3D } from "lucide-react";
import { useRef } from "react";
import { resumeData } from "@/data/resume";
import { SkillsSphereWrapper } from "@/components/3d/SkillsSphereWrapper";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function SkillsSection() {
  const { skills } = resumeData;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionEyebrow
          eyebrow={skills.eyebrow}
          heading={skills.heading}
          className="mb-12"
        />

        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left Interactive 3D Sphere Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-white rounded-card border border-ink/10 shadow-card relative min-h-[340px] sm:min-h-[420px] flex flex-col overflow-hidden"
          >
            <div className="flex-1 w-full h-full min-h-[300px]">
              <SkillsSphereWrapper />
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-cream/90 border border-ink/10 px-3.5 py-1.5 font-mono text-xs text-stone pointer-events-none">
              <Rotate3D className="w-3.5 h-3.5 text-terracotta" />
              <span>drag to spin</span>
            </div>
          </motion.div>

          {/* Right Category Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {skills.categories.map((cat) => (
              <div
                key={cat.title}
                className={`bg-white rounded-card border border-ink/10 p-5 sm:p-6 shadow-sm hover:shadow-card transition-all duration-300 hover:-translate-y-0.5 ${
                  cat.fullWidth ? "sm:col-span-2" : ""
                }`}
              >
                <h3 className="font-ui font-bold text-base sm:text-lg text-ink mb-3.5">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-cream border border-ink/10 font-mono text-xs text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
