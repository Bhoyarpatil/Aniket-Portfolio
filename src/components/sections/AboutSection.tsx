"use client";

import { motion, useInView } from "framer-motion";
import { Building2, GraduationCap, Layers, Mail } from "lucide-react";
import { useRef } from "react";
import { resumeData } from "@/data/resume";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { ScrollRevealText } from "@/components/ui/ScrollRevealText";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

const iconMap = {
  graduation: GraduationCap,
  building: Building2,
  layers: Layers,
  mail: Mail,
};

export function AboutSection() {
  const { about } = resumeData;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionEyebrow
          eyebrow={about.eyebrow}
          heading={about.heading}
          className="mb-12"
        />

        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left 4:5 Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 max-w-md w-full mx-auto lg:mx-0"
          >
            <ProfileAvatar variant="portrait" />
          </motion.div>

          {/* Right Summary Card + 2x2 Beige Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="bg-white rounded-card border border-ink/10 p-6 sm:p-8 shadow-card">
              <ScrollRevealText
                text={about.summary}
                className="text-base sm:text-lg leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {about.infoCards.map((card) => {
                const Icon = iconMap[card.icon];
                return (
                  <div
                    key={card.label}
                    className="bg-beige rounded-card border border-ink/10 p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/80 border border-ink/10 flex items-center justify-center text-terracotta mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-stone mb-1">
                      {card.label}
                    </p>
                    <p className="font-ui font-semibold text-sm sm:text-base text-ink break-words">
                      {card.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
