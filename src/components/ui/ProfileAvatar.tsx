import Image from "next/image";
import { resumeData } from "@/data/resume";

interface ProfileAvatarProps {
  variant: "thumbnail" | "portrait";
  className?: string;
}

export function ProfileAvatar({ variant, className = "" }: ProfileAvatarProps) {
  const { photoSrc, showPhoto, initials, name } = resumeData.profile;

  if (variant === "thumbnail") {
    return (
      <div
        className={`relative w-12 h-12 rounded-2xl overflow-hidden shrink-0 border border-ink/10 shadow-sm ${
          showPhoto
            ? "bg-white"
            : "bg-ink text-white flex items-center justify-center"
        } ${className}`}
      >
        {showPhoto ? (
          <Image
            src={photoSrc}
            alt={name}
            width={48}
            height={48}
            className="w-full h-full object-cover"
            priority
          />
        ) : (
          <span className="font-ui font-bold text-sm tracking-tight">
            {initials}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[4/5] rounded-card overflow-hidden border border-ink/10 shadow-card ${
        showPhoto
          ? "bg-white"
          : "bg-gradient-to-br from-ink via-[#221F1C] to-[#3A2319] text-white flex flex-col items-center justify-center"
      } ${className}`}
    >
      {showPhoto ? (
        <Image
          src={photoSrc}
          alt={name}
          fill
          sizes="(max-width: 1024px) 100vw, 420px"
          className="object-cover"
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-center px-6">
          <div className="w-24 h-24 rounded-3xl bg-white/10 border border-white/15 flex items-center justify-center mb-4">
            <span className="font-ui font-bold text-4xl tracking-tight text-white">
              {initials}
            </span>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/70">
            {name}
          </span>
        </div>
      )}
    </div>
  );
}
