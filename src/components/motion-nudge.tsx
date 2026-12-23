"use client";

import * as React from "react";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { enableMotion, usePerfProfile } from "@/hooks/use-perf-profile";

const DISMISS_KEY = "portfolio:motion-nudge-dismissed";

/**
 * When the visitor prefers reduced motion we turn the 3D / animated experience
 * off by default (accessible). This is a small, dismissible nudge that lets
 * them opt back into the full experience if they want it. Only shown when
 * reduced-motion is the *actionable* reason the 3D is off (not on genuinely
 * low-end hardware, where enabling wouldn't bring the scene back).
 */
export default function MotionNudge() {
  const { ready, rawReducedMotion, motionEnabled, lowEnd } = usePerfProfile();
  const [dismissed, setDismissed] = React.useState(true);
  const [atTop, setAtTop] = React.useState(true);

  // Only on the launch screen: further down it would cover the text.
  React.useEffect(() => {
    const update = () => setAtTop(window.scrollY < window.innerHeight * 0.25);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  React.useEffect(() => {
    try {
      setDismissed(localStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      setDismissed(false);
    }
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  if (!ready || !rawReducedMotion || motionEnabled || lowEnd || dismissed || !atTop) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-50 flex w-max max-w-[94vw] -translate-x-1/2 items-center gap-1 rounded-lg border border-border bg-background py-1.5 pl-4 pr-1.5 text-sm shadow-lg sm:left-auto sm:right-10 sm:translate-x-0"
    >
      <p>Animations are off</p>
      <Button size="sm" variant="link" className="px-2 text-[#ffb86b]" onClick={enableMotion}>
        Turn on
      </Button>
      <button onClick={dismiss} aria-label="Dismiss" className="rounded-md p-1.5 text-muted-foreground hover:text-foreground">
        <X className="size-4" />
      </button>
    </div>
  );
}
