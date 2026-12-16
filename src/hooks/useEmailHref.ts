"use client";

import { useEffect, useState } from "react";
import { resumeData } from "@/data/resume";

export function useEmailHref() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const touch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouch(coarse && touch);
  }, []);

  if (isTouch) {
    return {
      href: resumeData.social.email.url,
      isExternal: false,
    };
  }

  return {
    href: resumeData.social.email.gmailComposeUrl,
    isExternal: true,
  };
}
