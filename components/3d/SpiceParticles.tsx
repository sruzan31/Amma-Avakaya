"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface SpiceParticlesProps {
  count?: number; // Max 40 total
  spread?: number;
}

/**
 * Subtle, 60fps-safe InstancedMesh particles:
 * - Round mustard seeds (16-segment spheres)
 * - Fine golden spice dust (tiny soft spheres)
 * Zero low-poly hexagons, chilli cones, or blocks.
 */
export function SpiceParticles({ count = 36, spread = 4.5 }: SpiceParticlesProps) {
  const safeCount = Math.min(40, count);
  const seedCount = Math.floor(safeCount * 0.55);
  const dustCount = safeCount - seedCount;

  const seedRef = useRef<THREE.InstancedMesh>(null);
  const dustRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seedData = useMemo(() => {
    return Array.from({ length: seedCount }, (_, i) => ({
      x: Math.sin(i * 12.9898) * 0.5 * spread,
      y: Math.cos(i * 78.233) * 0.45 * spread,
      z: Math.sin(i * 39.425) * 0.45 * spread,
      speed: 0.18 + (i % 4) * 0.06,
      scale: 0.026 + (i % 3) * 0.008,
      phase: i * 0.85,
    }));
  }, [seedCount, spread]);

  const dustData = useMemo(() => {
    return Array.from({ length: dustCount }, (_, i) => ({
      x: Math.cos(i * 21.37) * 0.55 * spread,
      y: Math.sin(i * 45.19) * 0.45 * spread,
      z: Math.cos(i * 63.71) * 0.45 * spread,
      speed: 0.14 + (i % 3) * 0.05,
      scale: 0.012 + (i % 2) * 0.006,
      phase: i * 1.1,
    }));
  }, [dustCount, spread]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (seedRef.current) {
      seedData.forEach((p, i) => {
        dummy.position.set(
          p.x + Math.sin(t * p.speed + p.phase) * 0.14,
          p.y + Math.cos(t * p.speed + p.phase) * 0.16,
          p.z
        );
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        seedRef.current!.setMatrixAt(i, dummy.matrix);
      });
      seedRef.current.instanceMatrix.needsUpdate = true;
    }

    if (dustRef.current) {
      dustData.forEach((p, i) => {
        dummy.position.set(
          p.x + Math.cos(t * p.speed + p.phase) * 0.18,
          p.y + Math.sin(t * p.speed + p.phase) * 0.18,
          p.z
        );
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        dustRef.current!.setMatrixAt(i, dummy.matrix);
      });
      dustRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Round Mustard Seeds (16 segments) */}
      <instancedMesh ref={seedRef} args={[undefined, undefined, seedCount]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#4A2E14" roughness={0.35} />
      </instancedMesh>

      {/* Fine Golden Spice Dust */}
      <instancedMesh ref={dustRef} args={[undefined, undefined, dustCount]}>
        <sphereGeometry args={[1, 12, 10]} />
        <meshStandardMaterial
          color="#F2A900"
          roughness={0.3}
          transparent
          opacity={0.75}
        />
      </instancedMesh>
    </group>
  );
}
