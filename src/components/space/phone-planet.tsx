"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { atmosphereFragment, planetFragment, planetVertex, worldVertex } from "./shaders";
import styles from "./space.module.css";
import { cn } from "@/lib/utils";

const FRAME = 1000 / 31; // about 30 pictures a second: smooth for a slow turn, half the work
const SLOW = 55; // average ms per picture over a sample; above this the phone is struggling

/** The launch planet in real 3D for phones. Drag to spin. Falls back to the CSS planet underneath. */
export default function PhonePlanet({ onReady, onSlow }: { onReady: () => void; onSlow: () => void }) {
  const holder = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const box = holder.current;
    if (!box) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      onSlow();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    box.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
    // the box is 1.8 planets wide, so the glow and belt are not cut off
    camera.position.z = 1.8 / Math.tan(THREE.MathUtils.degToRad(15));
    const sun = new THREE.Vector3(0.75, 0.55, 0.55).normalize();
    const uniforms = { uSun: { value: sun }, uTime: { value: 0 }, uSurface: { value: null as THREE.Texture | null }, uMasks: { value: null as THREE.Texture | null } };

    const tilt = new THREE.Group();
    tilt.rotation.set(0.32, 0, -0.38);
    scene.add(tilt);
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      new THREE.ShaderMaterial({ uniforms, vertexShader: planetVertex, fragmentShader: planetFragment }),
    );
    const air = new THREE.Mesh(
      new THREE.SphereGeometry(1.16, 32, 24),
      new THREE.ShaderMaterial({ uniforms, vertexShader: worldVertex, fragmentShader: atmosphereFragment, side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }),
    );
    const dust = new Float32Array(420 * 3);
    for (let i = 0; i < dust.length; i += 3) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.3 + Math.pow(Math.random(), 1.6) * 0.32;
      dust.set([Math.cos(angle) * radius, (Math.random() - 0.5) * 0.035, Math.sin(angle) * radius], i);
    }
    const belt = new THREE.Points(
      new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(dust, 3)),
      new THREE.PointsMaterial({ color: "#f0c9a0", size: 0.026, transparent: true, opacity: 0.85, depthWrite: false }),
    );
    tilt.add(globe, air, belt);

    let frame = 0, last = 0, onScreen = true, loaded = false, stopped = false, spin = 0, sampled = 0, sampleStart = 0, slowSamples = 0;
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const gap = now - last;
      if (gap < FRAME) return;
      last = now;
      const step = Math.min(gap, 100) / 1000;
      uniforms.uTime.value += step;
      globe.rotation.y += step * 0.09 + spin;
      belt.rotation.y += step * 0.05 + spin * 0.4;
      spin *= 0.92;
      renderer.render(scene, camera);
      // Judge speed in 2 s samples, skipping the busy first second and one-off pauses.
      if (!sampleStart || gap > 400) {
        sampleStart = now + 1000;
        sampled = 0;
      }
      else if (now > sampleStart) {
        sampled++;
        const spent = now - sampleStart;
        if (spent > 2000) {
          slowSamples = spent / sampled > SLOW ? slowSamples + 1 : 0;
          if (slowSamples === 2) return stop();
          sampled = 0;
          sampleStart = now;
        }
      }
    };
    const play = () => {
      cancelAnimationFrame(frame);
      sampled = sampleStart = 0;
      last = performance.now();
      if (loaded && !stopped && onScreen && !document.hidden && !document.body.matches("[data-scroll-locked], [data-menu-open]")) frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      onSlow();
    };

    const resize = () => renderer.setSize(box.clientWidth, box.clientHeight);
    resize();
    const loader = new THREE.TextureLoader();
    Promise.all(["surface", "masks"].map((name) => loader.loadAsync(`/assets/space/${name}.webp`)))
      .then(async ([surface, masks]) => {
        if (stopped) return;
        for (const map of [surface, masks]) map.wrapS = THREE.RepeatWrapping;
        uniforms.uSurface.value = surface;
        uniforms.uMasks.value = masks;
        await renderer.compileAsync(scene, camera); // prepares off the main thread where supported
        if (stopped) return;
        renderer.render(scene, camera);
        loaded = true;
        setShown(true);
        onReady();
        play();
      })
      .catch(stop);

    const seen = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; play(); });
    seen.observe(box);
    const popups = new MutationObserver(play);
    popups.observe(document.body, { attributeFilter: ["data-scroll-locked", "data-menu-open"] });
    const sizes = new ResizeObserver(resize);
    sizes.observe(box);
    renderer.domElement.addEventListener("webglcontextlost", stop);
    document.addEventListener("visibilitychange", play);

    // The page above ignores touches, so listen on the window. Passive: scrolling is never held up.
    let touchX: number | null = null;
    const down = (event: TouchEvent) => {
      const touch = event.touches[0];
      const r = box.getBoundingClientRect();
      const inside = onScreen && touch.clientX > r.left && touch.clientY > r.top && touch.clientY < r.bottom;
      touchX = inside && !(event.target as Element).closest?.("a, button") ? touch.clientX : null;
    };
    const move = (event: TouchEvent) => {
      if (touchX === null) return;
      const x = event.touches[0].clientX;
      spin = THREE.MathUtils.clamp(spin + (x - touchX) * 0.0016, -0.25, 0.25);
      touchX = x;
    };
    window.addEventListener("touchstart", down, { passive: true });
    window.addEventListener("touchmove", move, { passive: true });

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      seen.disconnect();
      popups.disconnect();
      sizes.disconnect();
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("touchstart", down);
      window.removeEventListener("touchmove", move);
      renderer.domElement.removeEventListener("webglcontextlost", stop);
      for (const part of [globe, air, belt]) { part.geometry.dispose(); (part.material as THREE.Material).dispose(); }
      uniforms.uSurface.value?.dispose();
      uniforms.uMasks.value?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [onReady, onSlow]);

  return <div ref={holder} data-phone-planet={shown ? "on" : "loading"} className={cn(styles.phonePlanet, shown && styles.phonePlanetOn)} />;
}
