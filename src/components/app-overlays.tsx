"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Particles from "@/components/Particles";
import MotionNudge from "@/components/motion-nudge";
import PromoToast from "@/components/promo-toast";
import { usePerfProfile } from "@/hooks/use-perf-profile";

// Mouse-only extras: phones never download them.
const RemoteCursors = dynamic(() => import("@/components/realtime/remote-cursors"), { ssr: false });
const ElasticCursor = dynamic(() => import("@/components/ui/ElasticCursor"), { ssr: false });
const RadialMenu = dynamic(() => import("@/components/radial-menu/index"), { ssr: false });

export default function AppOverlays() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // The résumé route disables the elastic cursor (keeps the particle bg).
  const isResume = /^\/(resume|profile)/.test(pathname ?? "");

  const { particleCount, maxDpr, disableDecorative, lite, ready } = usePerfProfile();

  const desktop = ready && !lite;

  return (
    <>
      {particleCount > 0 && (
        <Particles
          className="fixed inset-0 -z-10 animate-fade-in"
          quantity={particleCount}
          maxDpr={maxDpr}
        />
      )}
      {desktop && isHome && process.env.NEXT_PUBLIC_WS_URL && <RemoteCursors />}
      {desktop && !isResume && !disableDecorative && <ElasticCursor />}
      {desktop && isHome && <RadialMenu />}
      {isHome && <MotionNudge />}
      <PromoToast />
    </>
  );
}
