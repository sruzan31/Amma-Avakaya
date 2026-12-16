"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { BharaniJarModel } from "./BharaniJarModel";
import { SpiceParticles } from "./SpiceParticles";
import { SceneFallback } from "./SceneFallback";
import { useDeviceCapabilities } from "@/lib/device";

function HeroInteractiveRig({
  lidOpen,
  isMobile,
  isReducedScene,
  maxParticles,
}: {
  lidOpen: number;
  isMobile: boolean;
  isReducedScene: boolean;
  maxParticles: number;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const idleAngle = useRef(0);

  // Mouse parallax (max 6 deg = ~0.105 rad) + gentle idle rotation inside useFrame
  useFrame((state, delta) => {
    if (!rigRef.current) return;
    idleAngle.current += delta * 0.14;
    const maxAngle = 0.105; // 6 degrees
    const targetRotY = idleAngle.current + THREE.MathUtils.clamp(state.pointer.x * maxAngle, -maxAngle, maxAngle);
    const targetRotX = THREE.MathUtils.clamp(-state.pointer.y * (maxAngle * 0.6), -maxAngle, maxAngle);

    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      targetRotY,
      0.06
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      targetRotX,
      0.06
    );
  });

  // Frame jar + lifted lid + spoon cleanly on right (desktop) or lower-center (mobile)
  const position: [number, number, number] = isMobile
    ? [-0.15, -0.55, 0]
    : [1.45, -0.15, 0];

  return (
    <group ref={rigRef} position={position}>
      <BharaniJarModel
        color="#B3261E"
        accentColor="#D49B27"
        labelTitle="Mango Avakaya"
        labelSubtitle="Cold-Pressed Sesame Oil"
        lidOpenProgress={lidOpen}
        showSpoon
        isReducedScene={isReducedScene}
        scale={isMobile ? 0.85 : 1.0}
      />

      <SpiceParticles count={maxParticles} spread={4.5} />
    </group>
  );
}

export function HeroJarScene() {
  const { isMobile, isReducedScene, maxDpr, maxParticles, prefersReducedMotion } =
    useDeviceCapabilities();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [lidOpen, setLidOpen] = useState(0);

  // Pause rendering when hero is off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Open lid smoothly after hero entrance
  useEffect(() => {
    const timer = setTimeout(() => setLidOpen(1), prefersReducedMotion ? 50 : 650);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div ref={containerRef} className="w-full h-full flex items-center justify-end pr-8">
        <SceneFallback
          color="#B3261E"
          label="Mango Avakaya"
          sublabel="EST. 1978"
          className="scale-125"
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full overflow-visible">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <SceneFallback color="#B3261E" label="Mango Avakaya" />
          </div>
        }
      >
        <Canvas
          dpr={[1, maxDpr]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0.4, isMobile ? 7.6 : 6.2], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="w-full h-full"
        >
          {/* Warm three-point studio lighting */}
          <ambientLight intensity={0.65} color="#FFF6E8" />
          <directionalLight position={[4, 6, 5]} intensity={1.45} color="#FFF4DF" />
          <directionalLight position={[-4, 3, -3]} intensity={0.8} color="#F2A900" />
          <pointLight position={[1.5, 2.5, 3]} intensity={0.75} color="#FFE5B4" />

          <HeroInteractiveRig
            lidOpen={lidOpen}
            isMobile={isMobile}
            isReducedScene={isReducedScene}
            maxParticles={maxParticles}
          />

          <ContactShadows
            frames={1}
            resolution={512}
            position={[isMobile ? -0.15 : 1.45, -1.45, 0]}
            opacity={0.32}
            scale={6}
            blur={2.4}
            color="#3B2314"
          />
          <Environment preset="apartment" />
        </Canvas>
      </Suspense>
    </div>
  );
}
