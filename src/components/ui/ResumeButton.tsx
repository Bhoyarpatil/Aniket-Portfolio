import { Download } from "lucide-react";
import { resumeData } from "@/data/resume";

interface ResumeButtonProps {
  className?: string;
  compact?: boolean;
}

export function ResumeButton({
  className = "",
  compact = false,
}: ResumeButtonProps) {
  const { showResume, fileSrc } = resumeData.resume;

  if (!showResume) {
    return (
      <button
        type="button"
        disabled
        title="Resume coming soon"
        className={`inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/60 text-stone cursor-not-allowed font-ui font-medium transition-colors ${
          compact ? "px-4 py-2 text-xs sm:text-sm" : "px-5 py-3 text-sm"
        } ${className}`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Resume coming soon</span>
      </button>
    );
  }

  return (
    <a
      href={fileSrc}
      download
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-white/80 hover:bg-white hover:border-ink text-ink font-ui font-medium transition-all ${
        compact ? "px-4 py-2 text-xs sm:text-sm" : "px-5 py-3 text-sm"
      } ${className}`}
    >
      <Download className="w-4 h-4 shrink-0" />
      <span>Resume</span>
    </a>
  );
}
