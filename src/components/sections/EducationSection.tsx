"use client";

import { motion, useInView } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useRef } from "react";
import { resumeData } from "@/data/resume";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function EducationSection() {
  const { education } = resumeData;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionEyebrow
          eyebrow={education.eyebrow}
          heading={education.heading}
          className="mb-12"
        />

        <div ref={ref} className="relative pl-6 sm:pl-10 space-y-6">
          {/* Vertical Timeline Line */}
          <div
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-ink/15"
            aria-hidden="true"
          />

          {education.items.map((item, idx) => (
            <motion.div
              key={`${item.degree}-${item.period}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline Dot */}
              <span
                className="absolute -left-[22px] sm:-left-[34px] top-7 w-4 h-4 rounded-full bg-terracotta ring-4 ring-cream"
                aria-hidden="true"
              />

              <div className="bg-white rounded-card border border-ink/10 p-6 sm:p-7 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-stone">
                    <GraduationCap className="w-4 h-4 text-terracotta" />
                    <span>{item.period}</span>
                  </div>
                  <h3 className="font-ui font-bold text-lg sm:text-xl text-ink">
                    {item.degree}
                    {item.field ? `, ${item.field}` : ""}
                  </h3>
                  <p className="text-sm sm:text-base text-stone">
                    {item.institution}
                  </p>
                </div>

                <span className="inline-flex self-start sm:self-center shrink-0 px-4 py-1.5 rounded-full bg-peach text-terracotta font-mono text-xs sm:text-sm font-semibold">
                  {item.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
