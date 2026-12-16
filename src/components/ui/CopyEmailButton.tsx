"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { resumeData } from "@/data/resume";

interface CopyEmailButtonProps {
  variant?: "light" | "dark";
  className?: string;
}

export function CopyEmailButton({
  variant = "light",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(resumeData.profile.email);
      setCopied(true);
    } catch {
      // Fallback for older browsers
      const el = document.createElement("textarea");
      el.value = resumeData.profile.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
    }
  };

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        title="Copy email address"
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
          variant === "dark"
            ? "bg-white/10 hover:bg-terracotta text-white border border-white/15"
            : "bg-white hover:bg-terracotta hover:text-white text-ink border border-ink/10"
        }`}
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-emerald-500" />
        ) : (
          <Copy className="w-3.5 h-3.5" />
        )}
      </button>

      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="absolute -top-9 right-0 whitespace-nowrap rounded-full bg-ink text-white border border-white/15 px-2.5 py-1 font-mono text-[11px] shadow-md pointer-events-none z-20"
          >
            Email copied
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
