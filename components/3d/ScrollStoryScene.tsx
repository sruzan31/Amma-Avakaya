"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { BharaniJarModel } from "./BharaniJarModel";
import { SpiceParticles } from "./SpiceParticles";
import { SceneFallback } from "./SceneFallback";
import { useDeviceCapabilities } from "@/lib/device";

interface ScrollStorySceneProps {
  activeStage: number; // 0 to 5
}

const STAGE_COLORS = [
  "#5C7A29", // 0: Orchard Raw Mangoes
  "#D49B27", // 1: Hand-Cutting & Sun Drying
  "#B3261E", // 2: Stone-Grinding Spices
  "#F2A900", // 3: Cold-Pressed Sesame Oil
  "#8A1B14", // 4: Curing in Ceramic Bharanis
  "#B3261E", // 5: Sealed Fresh for Your Home
];

function StoryRig({
  activeStage,
  isReducedScene,
  maxParticles,
}: {
  activeStage: number;
  isReducedScene: boolean;
  maxParticles: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetRotY = activeStage * (Math.PI / 3);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      delta * 3.5
    );
  });

  const color = STAGE_COLORS[activeStage] || "#B3261E";
  const lidOpen = activeStage >= 2 && activeStage <= 4 ? 0.85 : 0;

  return (
    <group ref={groupRef} position={[0, -0.15, 0]}>
      <BharaniJarModel
        color={color}
        accentColor="#D49B27"
        labelTitle="Farm to Jar"
        labelSubtitle={`Stage 0${activeStage + 1} of 06`}
        lidOpenProgress={lidOpen}
        isReducedScene={isReducedScene}
        scale={0.95}
      />
      <SpiceParticles count={Math.min(24, maxParticles)} spread={4.0} />
    </group>
  );
}

export function ScrollStoryScene({ activeStage }: ScrollStorySceneProps) {
  const { isReducedScene, maxDpr, maxParticles, prefersReducedMotion } =
    useDeviceCapabilities();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "150px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (prefersReducedMotion || !inView) {
    return (
      <div ref={containerRef} className="w-full h-full flex items-center justify-center">
        <SceneFallback
          color={STAGE_COLORS[activeStage]}
          label={`Stage 0${activeStage + 1}`}
          sublabel="Farm to Jar"
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <SceneFallback color="#5C7A29" label="Stage 01" />
          </div>
        }
      >
        <Canvas
          dpr={[1, maxDpr]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0.35, 5.4], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.7} color="#FFF6E8" />
          <directionalLight position={[3, 5, 4]} intensity={1.4} color="#FFF4DF" />
          <pointLight position={[-3, 1, 2]} intensity={0.8} color="#F2A900" />
          <StoryRig
            activeStage={activeStage}
            isReducedScene={isReducedScene}
            maxParticles={maxParticles}
          />
          <Environment preset="apartment" />
        </Canvas>
      </Suspense>
    </div>
  );
}
