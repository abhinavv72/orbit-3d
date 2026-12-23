"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { atmosphereFragment, planetFragment, planetVertex, worldVertex } from "./shaders";

const SUN = new THREE.Vector3(0.75, 0.55, 0.55).normalize();

/** Flight progress: 0 is launch, then one step per stop below. */
function flightProgress() {
  const y = window.scrollY;
  const stops = ["mission", "about", "skills", "experience", "projects", "services", "achievements", "contact"].map((id) => {
    const el = document.getElementById(id);
    return el ? el.getBoundingClientRect().top + y : Infinity;
  });
  let from = 0;
  for (let i = 0; i < stops.length; i++) {
    if (y < stops[i]) return i + Math.max(0, (y - from) / (stops[i] - from));
    from = stops[i];
  }
  return stops.length;
}

type Pose = { x: number; y: number; s: number };

/** Where the planet sits at each stop, in world units for this viewport. */
function poses(w: number, h: number): Pose[] {
  const mobile = w < h;
  return [
    mobile ? { x: w * 0.2, y: -h * (window.innerHeight < 720 ? 0.44 : 0.3), s: Math.min(w * 0.38, h * 0.17) } : { x: w * 0.24, y: -0.05, s: Math.min(w * 0.19, h * 0.32) },
    { x: 0, y: -h * 1.22, s: h * 0.8 }, // horizon under the panels
    mobile ? { x: w * 0.42, y: h * 0.45, s: h * 0.075 } : { x: w * 0.45, y: h * 0.4, s: h * 0.14 },
    { x: w * 0.6, y: h * 1.1, s: h * 0.1 }, // gone for Skills
    { x: w * 0.6, y: h * 1.1, s: 0.001 }, // moves under the page unseen
    { x: 0, y: -h * 1.9, s: 0.001 },
    { x: 0, y: -h * 1.9, s: 0.001 },
    { x: 0, y: -h * 1.9, s: h * 0.8 },
    { x: 0, y: -h * (w < h ? 1.32 : 1.2), s: h * 0.8 }, // home again as a horizon at Contact
  ];
}

function loadMap(name: string) {
  const map = new THREE.TextureLoader().load(`/assets/space/${name}.webp`);
  map.wrapS = THREE.RepeatWrapping;
  map.anisotropy = 4;
  return map;
}

function Planet({ belt }: { belt: number }) {
  const group = useRef<THREE.Group>(null);
  const globe = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Points>(null);
  const viewport = useThree((state) => state.viewport);
  const progress = useRef(-1);

  const surface = useMemo(() => loadMap("surface"), []);
  const masks = useMemo(() => loadMap("masks"), []);
  const uniforms = useMemo(() => ({
    uSun: { value: SUN },
    uTime: { value: 0 },
    uSurface: { value: surface },
    uMasks: { value: masks },
  }), [surface, masks]);
  const beltPositions = useMemo(() => {
    const positions = new Float32Array(belt * 3);
    for (let i = 0; i < belt; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.3 + Math.pow(Math.random(), 1.6) * 0.32;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.035;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, [belt]);

  useFrame((state, delta) => {
    if (!group.current || !globe.current || !ring.current || !orbit.current) return;
    const step = Math.min(delta, 0.05);
    const target = flightProgress();
    progress.current = progress.current < 0
      ? target
      : THREE.MathUtils.damp(progress.current, target, 5, step);

    const stops = poses(viewport.width, viewport.height);
    const i = Math.min(Math.floor(progress.current), stops.length - 2);
    const t = THREE.MathUtils.smoothstep(progress.current - i, 0, 1);
    const [a, b] = [stops[i], stops[i + 1]];
    group.current.position.set(
      THREE.MathUtils.lerp(a.x, b.x, t) + state.pointer.x * 0.06,
      THREE.MathUtils.lerp(a.y, b.y, t) + state.pointer.y * 0.04,
      0,
    );
    group.current.scale.setScalar(THREE.MathUtils.lerp(a.s, b.s, t));

    uniforms.uTime.value += step;
    globe.current.rotation.y += step * 0.045;
    ring.current.rotation.y += step * 0.03;
    orbit.current.rotation.y += step * 0.32;

    // The belt would sweep through the camera while the planet is a horizon.
    const near = progress.current > 2.9 ? 0 : Math.min(1, Math.abs(progress.current - 1) * 1.6 - 0.5);
    ring.current.visible = orbit.current.visible = near > 0;
    (ring.current.material as THREE.PointsMaterial).opacity = Math.max(0, near) * 0.85;
  });

  return (
    <group ref={group} rotation={[0.32, 0, -0.38]}>
      <mesh ref={globe}>
        <sphereGeometry args={[1, 96, 64]} />
        <shaderMaterial uniforms={uniforms} vertexShader={planetVertex} fragmentShader={planetFragment} />
      </mesh>
      <mesh scale={1.16}>
        <sphereGeometry args={[1, 64, 48]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={worldVertex}
          fragmentShader={atmosphereFragment}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          transparent
          depthWrite={false}
        />
      </mesh>
      <points ref={ring}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[beltPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#f0c9a0" size={0.022} transparent opacity={0.85} depthWrite={false} />
      </points>
      <group ref={orbit} rotation={[0.5, 0, 0.35]}>
        <Satellite />
      </group>
    </group>
  );
}

function Satellite() {
  return (
    <group position={[1.28, 0, 0]} rotation={[0.4, 0.5, 0.2]} scale={0.05}>
      <mesh>
        <boxGeometry args={[0.8, 0.8, 1.2]} />
        <meshStandardMaterial color="#e9edf2" roughness={0.5} />
      </mesh>
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <boxGeometry args={[1.9, 0.06, 0.95]} />
          <meshStandardMaterial color="#3f74c9" roughness={0.35} metalness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function Stars({ count }: { count: number }) {
  const stars = useRef<THREE.Points>(null);
  const [positions, colors] = useMemo(() => {
    const p = new Float32Array(count * 3);
    const c = new Float32Array(count * 3);
    const tints = ["#ffffff", "#bfe3ff", "#ffd9ae"].map((tint) => new THREE.Color(tint));
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 46;
      p[i * 3 + 1] = (Math.random() - 0.5) * 42;
      p[i * 3 + 2] = -4 - Math.random() * 26;
      const tint = tints[Math.floor(Math.random() * tints.length)];
      tint.clone().multiplyScalar(0.35 + Math.random() * 0.65).toArray(c, i * 3);
    }
    return [p, c];
  }, [count]);

  useFrame((state, delta) => {
    if (!stars.current) return;
    const target = Math.min((window.scrollY / window.innerHeight) * 0.55, 8);
    const k = Math.min(delta, 0.05);
    stars.current.position.y = THREE.MathUtils.damp(stars.current.position.y, target, 4, k);
    stars.current.position.x = THREE.MathUtils.damp(stars.current.position.x, -state.pointer.x * 0.3, 2, k);
  });

  return (
    <points ref={stars}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.075} vertexColors transparent depthWrite={false} />
    </points>
  );
}

export default function SpaceScene({ isMobile }: { isMobile: boolean }) {
  // Stop drawing while the keyboard is on screen, so it gets the GPU to itself.
  const [active, setActive] = useState(true);
  useEffect(() => {
    let stop = 0;
    const update = () => {
      const skills = document.getElementById("skills")?.getBoundingClientRect();
      const keyboard = skills && skills.top < -window.innerHeight * 0.25 && skills.bottom > window.innerHeight * 0.5;
      window.clearTimeout(stop);
      if (document.hidden || document.body.matches("[data-scroll-locked], [data-menu-open]")) setActive(false);
      else if (!keyboard) setActive(true);
      // Let the planet finish flying out before the picture freezes.
      else stop = window.setTimeout(() => setActive(false), 1500);
    };
    update();
    const popups = new MutationObserver(update);
    popups.observe(document.body, { attributeFilter: ["data-scroll-locked", "data-menu-open"] });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(stop);
      popups.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, isMobile ? 1.25 : 1.5]}
      camera={{ fov: 35, position: [0, 0, 10], near: 0.1, far: 60 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      eventSource={typeof document === "undefined" ? undefined : document.body}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={SUN.toArray()} intensity={3} />
      <Stars count={isMobile ? 500 : 1300} />
      <Planet belt={isMobile ? 500 : 1400} />
    </Canvas>
  );
}
