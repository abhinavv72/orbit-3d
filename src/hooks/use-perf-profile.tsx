"use client";

import * as React from "react";

/**
 * Cross-component motion preference: an explicit user override of the OS
 * `prefers-reduced-motion` setting, toggleable from the menu. Every
 * `usePerfProfile()` caller reads the same value (module-level store +
 * useSyncExternalStore) and the choice persists.
 *
 *   "on"  → force full motion / 3D
 *   "off" → force reduced motion (drop the 3D scene & decorative effects)
 *   null  → follow the OS preference
 */
export type MotionPref = "on" | "off" | null;

const MOTION_PREF_KEY = "portfolio:motion-pref";
let motionPref: MotionPref = null;
let motionInitialized = false;
const motionListeners = new Set<() => void>();

function ensureMotionInit() {
  if (motionInitialized || typeof window === "undefined") return;
  try {
    const v = localStorage.getItem(MOTION_PREF_KEY);
    motionPref = v === "on" || v === "off" ? v : null;
  } catch {
    /* storage blocked — fall back to following the OS */
  }
  motionInitialized = true;
}

/** Set the explicit motion preference, or pass null to follow the OS again. */
export function setMotionPreference(pref: MotionPref) {
  motionPref = pref;
  try {
    if (pref) localStorage.setItem(MOTION_PREF_KEY, pref);
    else localStorage.removeItem(MOTION_PREF_KEY);
  } catch {
    /* ignore */
  }
  motionListeners.forEach((l) => l());
}

/** Opt back into full motion/3D despite `prefers-reduced-motion` (the nudge). */
export function enableMotion() {
  setMotionPreference("on");
}

function subscribeMotion(listener: () => void) {
  motionListeners.add(listener);
  return () => motionListeners.delete(listener);
}
function getMotionSnapshot(): MotionPref {
  ensureMotionInit();
  return motionPref;
}
function getMotionServerSnapshot(): MotionPref {
  return null;
}

let full3D = false;
const full3DListeners = new Set<() => void>();
/** A phone visitor asked for the desktop 3D. Not saved, so a reload always recovers. */
export function enableFull3D() {
  full3D = true;
  full3DListeners.forEach((l) => l());
}
function useFull3D() {
  return React.useSyncExternalStore(
    (l) => {
      full3DListeners.add(l);
      return () => full3DListeners.delete(l);
    },
    () => full3D,
    () => false
  );
}

/**
 * Single source of truth for "how much eye-candy should we run?".
 *
 * Combines the user's reduced-motion preference with cheap device-capability
 * signals so heavy effects (the Chibi 3D scene, the particle canvas, the
 * elastic cursor, infinite GSAP tweens) can be scaled down or skipped on
 * low-end hardware instead of running full-tilt everywhere.
 */
export type PerfProfile = {
  /** Effective reduced-motion (OS pref, unless the user opted back into motion). */
  reducedMotion: boolean;
  /** Raw OS-level `prefers-reduced-motion`, ignoring the user override. */
  rawReducedMotion: boolean;
  /** User has explicitly opted back into full motion/3D. */
  motionEnabled: boolean;
  /** Small viewport (phone-sized). */
  isMobile: boolean;
  /** Phone or touch tablet: one small 3D planet, no mouse-only extras, simple fades. */
  lite: boolean;
  /** Conserve mode: Data Saver is on (explicit request to minimize data/effects). */
  lowEnd: boolean;
  /** Drop the WebGL 3D scene entirely (show a static fallback). */
  disable3D: boolean;
  /** Skip purely decorative effects (particles, elastic cursor jelly). */
  disableDecorative: boolean;
  /** How many background particles to render (0 = none). */
  particleCount: number;
  /** Pixel-ratio ceiling for any canvas/WebGL renderer. */
  maxDpr: number;
  /** True once detection has run on the client (avoids SSR/CSR mismatch). */
  ready: boolean;
};

/**
 * Data Saver — an explicit, reliable signal that the user wants to conserve.
 *
 * We deliberately do NOT use `navigator.hardwareConcurrency` / `deviceMemory`
 * here: browsers clamp them unpredictably (the same capable machine has been
 * observed reporting 12, 8, and 2 cores across sessions), so gating the 3D
 * scene on them dropped it for plenty of perfectly capable devices. Capability
 * is too noisy to decide whether the headline feature renders.
 */
function detectSaveData(): boolean {
  if (typeof navigator === "undefined") return false;
  return (
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ?? false
  );
}

export function usePerfProfile(): PerfProfile {
  const [state, setState] = React.useState({
    reducedMotion: false,
    isMobile: false,
    lite: false,
    saveData: false,
    ready: false,
  });

  React.useEffect(() => {
    const motionMq = matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = matchMedia("(max-width: 768px)");
    // Phones and touch tablets: two WebGL scenes ran at 4-10 fps on a mid-range
    // phone, so they get the CSS planet and stars instead.
    const liteMq = matchMedia("(max-width: 768px), (pointer: coarse) and (max-width: 1180px)");

    const update = () =>
      setState({
        reducedMotion: motionMq.matches,
        isMobile: mobileMq.matches,
        lite: liteMq.matches,
        saveData: detectSaveData(),
        ready: true,
      });

    update();
    motionMq.addEventListener("change", update);
    mobileMq.addEventListener("change", update);
    liteMq.addEventListener("change", update);
    return () => {
      motionMq.removeEventListener("change", update);
      mobileMq.removeEventListener("change", update);
      liteMq.removeEventListener("change", update);
    };
  }, []);

  const { reducedMotion: rawReducedMotion, isMobile, lite: touch, saveData, ready } = state;
  const full = useFull3D();
  const lite = touch && !full;
  const motionPref = React.useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getMotionServerSnapshot
  );

  return React.useMemo<PerfProfile>(() => {
    // Explicit preference wins; otherwise follow the OS.
    const reducedMotion =
      !ready || (motionPref === "on" ? false : motionPref === "off" ? true : rawReducedMotion);
    const motionEnabled = motionPref === "on";
    // The 3D scenes run only on desktop-class screens, and never with reduced
    // motion or Data Saver. No capability heuristics: see detectSaveData.
    const lowEnd = saveData;
    const disable3D = reducedMotion || saveData || lite;
    const disableDecorative = reducedMotion;
    const particleCount = disableDecorative || lite ? 0 : 100;
    const maxDpr = isMobile ? 1.5 : 2;
    return {
      reducedMotion,
      rawReducedMotion,
      motionEnabled,
      isMobile,
      lite,
      lowEnd,
      disable3D,
      disableDecorative,
      particleCount,
      maxDpr,
      ready,
    };
  }, [rawReducedMotion, motionPref, isMobile, lite, saveData, ready]);
}
