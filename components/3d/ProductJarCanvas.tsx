"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { BharaniJarModel } from "./BharaniJarModel";
import { SpiceParticles } from "./SpiceParticles";
import { SceneFallback } from "./SceneFallback";
import { useDeviceCapabilities } from "@/lib/device";

interface ProductJarCanvasProps {
  color: string;
  accentColor: string;
  labelTitle: string;
  labelSubtitle?: string;
  interactive?: boolean;
  className?: string;
}

export function ProductJarCanvas({
  color,
  accentColor,
  labelTitle,
  labelSubtitle = "Handmade Batch",
  interactive = true,
  className = "",
}: ProductJarCanvasProps) {
  const { isReducedScene, maxDpr, maxParticles, prefersReducedMotion } =
    useDeviceCapabilities();

  if (prefersReducedMotion) {
    return (
      <div className={`w-full h-full flex items-center justify-center ${className}`}>
        <SceneFallback color={color} label={labelTitle} sublabel={labelSubtitle} />
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className={`w-full h-full flex items-center justify-center ${className}`}>
          <SceneFallback color={color} label={labelTitle} sublabel={labelSubtitle} />
        </div>
      }
    >
      <Canvas
        dpr={[1, maxDpr]}
        camera={{ position: [0, 0.35, 5.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className={`w-full h-full ${className}`}
      >
        <ambientLight intensity={0.75} color="#FFF6E8" />
        <directionalLight position={[3, 5, 4]} intensity={1.4} color="#FFF4DF" />
        <pointLight position={[-3, 1, 2]} intensity={0.75} color={accentColor} />

        <BharaniJarModel
          color={color}
          accentColor={accentColor}
          labelTitle={labelTitle}
          labelSubtitle={labelSubtitle}
          lidOpenProgress={0.35}
          isReducedScene={isReducedScene}
          scale={1.0}
          autoRotate={!interactive}
        />

        <SpiceParticles count={Math.min(24, maxParticles)} spread={3.6} />

        {interactive && (
          <OrbitControls
            enablePan={false}
            minDistance={3.2}
            maxDistance={7.0}
            autoRotate
            autoRotateSpeed={1.0}
          />
        )}

        <Environment preset="apartment" />
      </Canvas>
    </Suspense>
  );
}
