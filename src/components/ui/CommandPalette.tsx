"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Check,
  Copy,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { resumeData } from "@/data/resume";
import { useEmailHref } from "@/hooks/useEmailHref";
import { useReducedMotionAndLowPower } from "@/hooks/useReducedMotionAndLowPower";

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
  action: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { prefersReducedMotion } = useReducedMotionAndLowPower();
  const { href: emailHref, isExternal: emailExternal } = useEmailHref();

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      closePalette();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [closePalette]
  );

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(resumeData.profile.email);
    } catch {
      const el = document.createElement("textarea");
      el.value = resumeData.profile.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedToast(true);
    closePalette();
  }, [closePalette]);

  useEffect(() => {
    if (!copiedToast) return;
    const t = setTimeout(() => setCopiedToast(false), 2000);
    return () => clearTimeout(t);
  }, [copiedToast]);

  const items: PaletteItem[] = useMemo(
    () => [
      {
        id: "about",
        label: "About",
        hint: "Jump to section",
        icon: User,
        action: () => scrollToSection("about"),
      },
      {
        id: "skills",
        label: "Skills",
        hint: "Jump to section",
        icon: Sparkles,
        action: () => scrollToSection("skills"),
      },
      {
        id: "projects",
        label: "Projects",
        hint: "Jump to section",
        icon: Briefcase,
        action: () => scrollToSection("projects"),
      },
      {
        id: "education",
        label: "Education",
        hint: "Jump to section",
        icon: GraduationCap,
        action: () => scrollToSection("education"),
      },
      {
        id: "contact",
        label: "Contact",
        hint: "Jump to section",
        icon: Mail,
        action: () => scrollToSection("contact"),
      },
      {
        id: "resume",
        label: resumeData.resume.showResume
          ? "Download Resume"
          : "Download Resume (coming soon)",
        hint: "PDF",
        icon: Download,
        disabled: !resumeData.resume.showResume,
        action: () => {
          if (!resumeData.resume.showResume) return;
          const a = document.createElement("a");
          a.href = resumeData.resume.fileSrc;
          a.download = "Aniket_Bhoyar_Resume.pdf";
          a.click();
          closePalette();
        },
      },
      {
        id: "email-compose",
        label: "Send Email (Gmail Compose)",
        hint: resumeData.profile.email,
        icon: Mail,
        action: () => {
          if (emailExternal) {
            window.open(emailHref, "_blank", "noopener,noreferrer");
          } else {
            window.location.href = emailHref;
          }
          closePalette();
        },
      },
      {
        id: "copy-email",
        label: "Copy email",
        hint: resumeData.profile.email,
        icon: Copy,
        action: copyEmail,
      },
      {
        id: "github",
        label: "GitHub",
        hint: resumeData.social.github.handle,
        icon: Github,
        action: () => {
          window.open(resumeData.social.github.url, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        hint: "Profile",
        icon: Linkedin,
        action: () => {
          window.open(resumeData.social.linkedin.url, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
    ],
    [closePalette, copyEmail, emailExternal, emailHref, scrollToSection]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setTimeout(() => inputRef.current?.focus(), 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = filtered[activeIndex];
        if (item && !item.disabled) {
          item.action();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, filtered, activeIndex, closePalette]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.16 }}
            onClick={closePalette}
            className="fixed inset-0 z-[85] flex items-start justify-center pt-[14vh] px-4 bg-ink/40 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.97, y: -8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: -8 }
              }
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white rounded-card border border-ink/10 shadow-2xl overflow-hidden"
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-ink/10 bg-cream/40">
                <Search className="w-4 h-4 text-stone shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search..."
                  aria-label="Filter commands"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-stone focus:outline-none font-ui"
                />
                <kbd className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-white border border-ink/10 font-mono text-[11px] text-stone">
                  ESC
                </kbd>
              </div>

              {/* Command List */}
              <ul
                role="listbox"
                aria-label="Commands"
                className="max-h-80 overflow-y-auto p-2 space-y-1"
              >
                {filtered.length === 0 ? (
                  <li className="px-4 py-8 text-center font-mono text-xs text-stone">
                    No matching commands.
                  </li>
                ) : (
                  filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = idx === activeIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={isActive}>
                        <button
                          type="button"
                          disabled={item.disabled}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => !item.disabled && item.action()}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left transition-colors ${
                            item.disabled
                              ? "opacity-45 cursor-not-allowed text-stone"
                              : isActive
                              ? "bg-peach/80 text-ink"
                              : "text-ink hover:bg-cream/80"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon className="w-4 h-4 text-terracotta shrink-0" />
                            <span className="font-ui text-sm font-medium truncate">
                              {item.label}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-stone shrink-0">
                            {item.hint}
                          </span>
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Toast for Copy Email from Command Palette */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-[90] inline-flex items-center gap-2 rounded-full bg-ink text-white px-4 py-2.5 font-mono text-xs shadow-lg"
          >
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>Email copied</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
