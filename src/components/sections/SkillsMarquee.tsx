import { resumeData } from "@/data/resume";

export function SkillsMarquee() {
  const items = resumeData.skills.marqueeSkills;

  return (
    <div
      className="border-y border-ink/10 bg-white/75 py-3.5 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center gap-8">
        {[...items, ...items].map((skill, idx) => (
          <div key={`${skill}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-ink/80 font-medium whitespace-nowrap">
              {skill}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta/70 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
