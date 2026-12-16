"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { BharaniJarModel } from "./BharaniJarModel";
import { SpiceParticles } from "./SpiceParticles";
import { SceneFallback } from "./SceneFallback";
import { useDeviceCapabilities } from "@/lib/device";

function GiftBoxRig({
  isOpen,
  isReducedScene,
  maxParticles,
}: {
  isOpen: boolean;
  isReducedScene: boolean;
  maxParticles: number;
}) {
  const lidRef = useRef<THREE.Group>(null);
  const jarsRef = useRef<THREE.Group>(null);
  const boxRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (boxRef.current) {
      boxRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.16;
    }
    if (lidRef.current) {
      const targetRotX = isOpen ? -Math.PI * 0.62 : 0;
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        targetRotX,
        delta * 4.5
      );
    }
    if (jarsRef.current) {
      const targetY = isOpen ? 0.65 : -0.15;
      const targetScale = isOpen ? 1 : 0.65;
      jarsRef.current.position.y = THREE.MathUtils.lerp(
        jarsRef.current.position.y,
        targetY,
        delta * 4.5
      );
      jarsRef.current.scale.setScalar(
        THREE.MathUtils.lerp(jarsRef.current.scale.x, targetScale, delta * 4.5)
      );
    }
  });

  return (
    <group ref={boxRef} position={[0, -0.55, 0]}>
      {/* Festive Box Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.8, 0.9, 1.8]} />
        <meshStandardMaterial color="#8A1B14" roughness={0.35} />
      </mesh>
      {/* Gold Ribbon Trim */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.84, 0.22, 1.84]} />
        <meshStandardMaterial color="#D49B27" roughness={0.25} metalness={0.5} />
      </mesh>

      {/* Hinged Lid */}
      <group ref={lidRef} position={[0, 0.45, -0.9]}>
        <mesh position={[0, 0.12, 0.9]}>
          <boxGeometry args={[2.92, 0.24, 1.92]} />
          <meshStandardMaterial color="#B3261E" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.25, 0.9]}>
          <boxGeometry args={[0.35, 0.04, 1.94]} />
          <meshStandardMaterial color="#F2A900" roughness={0.25} metalness={0.55} />
        </mesh>
      </group>

      {/* Three Mini Bharani Jars */}
      <group ref={jarsRef} position={[0, -0.15, 0]} scale={0.65}>
        <group position={[-0.85, 0, 0]}>
          <BharaniJarModel
            color="#B3261E"
            accentColor="#F2A900"
            labelTitle="Mango Avakaya"
            labelSubtitle="250g Jar"
            isReducedScene={isReducedScene}
            scale={0.42}
          />
        </group>
        <group position={[0, 0.15, 0.1]}>
          <BharaniJarModel
            color="#2E5A27"
            accentColor="#F2A900"
            labelTitle="Gongura Pickle"
            labelSubtitle="250g Jar"
            isReducedScene={isReducedScene}
            scale={0.45}
          />
        </group>
        <group position={[0.85, 0, 0]}>
          <BharaniJarModel
            color="#D49B27"
            accentColor="#B3261E"
            labelTitle="Kandi Podi"
            labelSubtitle="250g Jar"
            isReducedScene={isReducedScene}
            scale={0.42}
          />
        </group>
      </group>

      {isOpen && <SpiceParticles count={Math.min(28, maxParticles)} spread={3.8} />}
    </group>
  );
}

export function GiftBox3DScene({ isOpen }: { isOpen: boolean }) {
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
          color="#B3261E"
          label="Festive Gift Box"
          sublabel="Sankranti & Ugadi"
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <SceneFallback color="#B3261E" label="Festive Gift Box" />
          </div>
        }
      >
        <Canvas
          dpr={[1, maxDpr]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 1.5, 5.4], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.75} color="#FFF6E8" />
          <directionalLight position={[4, 6, 4]} intensity={1.4} color="#FFF4DF" />
          <pointLight position={[-3, 2, 2]} intensity={0.8} color="#F2A900" />
          <GiftBoxRig
            isOpen={isOpen}
            isReducedScene={isReducedScene}
            maxParticles={maxParticles}
          />
          <ContactShadows
            frames={1}
            resolution={512}
            position={[0, -1.05, 0]}
            opacity={0.3}
            scale={6}
            blur={2}
          />
          <Environment preset="apartment" />
        </Canvas>
      </Suspense>
    </div>
  );
}
