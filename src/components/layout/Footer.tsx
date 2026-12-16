"use client";

import { ArrowRight, ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { resumeData } from "@/data/resume";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { useEmailHref } from "@/hooks/useEmailHref";

export function Footer() {
  const { href: emailHref, isExternal: emailExternal } = useEmailHref();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-ink text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-ink flex items-center justify-center font-ui font-bold text-sm">
                {resumeData.profile.initials}
              </div>
              <div>
                <p className="font-ui font-bold text-base text-white">
                  {resumeData.profile.name}
                </p>
                <p className="font-mono text-xs text-white/60">
                  {resumeData.profile.title}
                </p>
              </div>
            </div>

            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              {resumeData.contact.footerBio}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={resumeData.social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-terracotta flex items-center justify-center text-white transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={resumeData.social.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-terracotta flex items-center justify-center text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={emailHref}
                target={emailExternal ? "_blank" : undefined}
                rel={emailExternal ? "noopener noreferrer" : undefined}
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-terracotta flex items-center justify-center text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {resumeData.navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-white/75 hover:text-white transition-colors font-ui"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
              Get in touch
            </h3>
            <p className="text-sm text-white/70">
              {resumeData.profile.location}
            </p>
            <div className="flex items-center gap-2.5 flex-wrap">
              <a
                href={emailHref}
                target={emailExternal ? "_blank" : undefined}
                rel={emailExternal ? "noopener noreferrer" : undefined}
                className="font-mono text-sm text-white hover:text-terracotta transition-colors break-all"
              >
                {resumeData.profile.email}
              </a>
              <CopyEmailButton variant="dark" />
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta hover:bg-white hover:text-ink text-white px-5 py-2.5 text-sm font-ui font-medium transition-colors"
            >
              <span>Send a Message</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-white/50">
            © {new Date().getFullYear()} {resumeData.profile.name}. All rights
            reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-white/40 px-4 py-2 text-xs font-mono text-white/80 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
