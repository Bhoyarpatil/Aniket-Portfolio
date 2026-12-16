"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ProjectItem, resumeData } from "@/data/resume";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useReducedMotionAndLowPower();
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -4;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
    setGlow({ x: px, y: py, active: true });
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setGlow((prev) => ({ ...prev, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(project);
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReducedMotion
          ? undefined
          : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
              glow.active ? "-4px" : "0px"
            })`,
        transition: glow.active
          ? "transform 0.12s ease-out, box-shadow 0.25s ease"
          : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease",
      }}
      className="relative bg-white rounded-card border border-ink/10 p-6 sm:p-8 shadow-sm hover:shadow-card flex flex-col justify-between overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
    >
      {/* Soft terracotta cursor glow */}
      {!prefersReducedMotion && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glow.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, rgba(212, 80, 10, 0.08), transparent 60%)`,
          }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 space-y-4">
        {project.imageSrc ? (
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-ink/10 bg-cream/60">
            <Image
              src={project.imageSrc}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="flex items-start justify-between gap-3">
          <span className="inline-block px-3 py-1 rounded-full bg-peach text-terracotta font-mono text-xs font-semibold">
            {project.category}
          </span>

          {(project.githubUrl || project.liveUrl) && (
            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 hover:border-ink px-3 py-1 font-mono text-xs text-ink transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink hover:bg-terracotta text-white px-3 py-1 font-mono text-xs transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div>
          <h3 className="font-ui font-bold text-xl sm:text-2xl text-ink">
            {project.title}
          </h3>
          <p className="font-mono text-xs sm:text-sm text-terracotta mt-1">
            {project.subtitle}
          </p>
        </div>

        <p className="text-sm sm:text-base text-stone leading-relaxed">
          {project.description}
        </p>

        <ul className="space-y-2 pt-1">
          {project.bullets.map((bullet, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm text-ink/85 leading-relaxed"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-2 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-6 pt-5 border-t border-ink/10">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-cream border border-ink/10 font-mono text-xs text-ink"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { prefersReducedMotion } = useReducedMotionAndLowPower();

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus inside modal
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6 bg-ink/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            ref={modalRef}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.05 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-card border border-ink/10 p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-block px-3 py-1 rounded-full bg-peach text-terracotta font-mono text-xs font-semibold">
                {project.category}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full bg-cream hover:bg-ink hover:text-white text-ink flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {project.imageSrc ? (
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-ink/10 bg-cream/60">
                <Image
                  src={project.imageSrc}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
            ) : null}

            <div>
              <h3
                id="project-modal-title"
                className="font-ui font-bold text-2xl sm:text-3xl text-ink"
              >
                {project.title}
              </h3>
              <p className="font-mono text-xs sm:text-sm text-terracotta mt-1">
                {project.subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-stone leading-relaxed">
              {project.description}
            </p>

            <ul className="space-y-2.5">
              {project.bullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-ink/85 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-2 shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-ink/10 space-y-4">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-cream border border-ink/10 font-mono text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-ink/20 hover:border-ink px-4 py-2 font-mono text-xs font-medium text-ink transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-terracotta text-white px-4 py-2 font-mono text-xs font-medium transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectsSection() {
  const { projects } = resumeData;
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeFilter === "All"
      ? projects.items
      : projects.items.filter((item) => item.category === activeFilter);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionEyebrow
            eyebrow={projects.eyebrow}
            heading={projects.heading}
          />

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {projects.filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full font-ui text-sm font-medium transition-all ${
                    isActive
                      ? "bg-ink text-white shadow-sm"
                      : "bg-white border border-ink/10 text-stone hover:text-ink hover:border-ink/30"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.45 }}
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
