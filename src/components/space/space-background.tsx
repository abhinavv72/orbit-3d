"use client";

import React from "react";
import dynamic from "next/dynamic";
import { preload } from "react-dom";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import styles from "./space.module.css";
import Globe, { PLANETS } from "./globe";

const PhonePlanet = dynamic(() => import("./phone-planet"), { ssr: false });
const SpaceScene = dynamic(() => import("./space-scene"), { ssr: false });

class SceneBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <div className={styles.stillStars} /> : this.props.children;
  }
}

/** CSS versions cover reduced motion, Data Saver and browsers without WebGL. */
export default function SpaceBackground() {
  // the first thing phones see, so fetch it with the page itself
  preload("/assets/space/planet-home.webp", { as: "image", fetchPriority: "high" });
  const { disable3D, isMobile, lite, lowEnd, reducedMotion, ready } = usePerfProfile();
  // Phones: the CSS planet shows at once, then the 3D one replaces it when the page is idle.
  const [phone, setPhone] = React.useState<"wait" | "load" | "on" | "off">("wait");
  const phone3D = ready && lite && !lowEnd && !reducedMotion && phone !== "off";
  const phoneReady = React.useCallback(() => setPhone("on"), []);
  const phoneSlow = React.useCallback(() => setPhone("off"), []);
  React.useEffect(() => {
    if (!phone3D || phone !== "wait") return;
    let idle = 0;
    const start = () => setPhone("load");
    const timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(start, { timeout: 2500 });
      else start();
    }, 1200);
    return () => {
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, [phone3D, phone]);
  const still = ready && disable3D;
  const [warming, setWarming] = React.useState(true);
  React.useEffect(() => {
    const timer = window.setTimeout(() => setWarming(false), 6000);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <>
      <div className={styles.backdrop} aria-hidden="true">
        {still && <div className={styles.stillStars} />}
        {warming && ready && !still && (
          <div className={styles.warmup}>
            {PLANETS.map((planet) => <Globe key={planet} planet={planet} size={90} />)}
          </div>
        )}
        {ready && !still && (
          <SceneBoundary>
            <SpaceScene isMobile={isMobile} />
          </SceneBoundary>
        )}
      </div>
      {/* Scrolls away with the launch screen so it never sits behind text. */}
      {still && (
        <div className={styles.launch} aria-hidden="true">
          <div className={styles.stillPlanet}>
            <Globe planet="home" size="100%" className={phone3D && phone === "on" ? styles.swapped : undefined} />
            {phone3D && phone !== "wait" && <PhonePlanet onReady={phoneReady} onSlow={phoneSlow} />}
          </div>
        </div>
      )}
    </>
  );
}
