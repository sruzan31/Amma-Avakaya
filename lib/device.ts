"use client";

import { useEffect, useState } from "react";

export interface DeviceCapabilities {
  isMobile: boolean;
  isLowEnd: boolean;
  prefersReducedMotion: boolean;
  isReducedScene: boolean;
  maxDpr: number;
  maxParticles: number;
}

/**
 * Detects mobile viewports, mid/low-end hardware (hardwareConcurrency <= 4),
 * and prefers-reduced-motion to keep rendering at a stable 60fps.
 */
export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    isMobile: false,
    isLowEnd: false,
    prefersReducedMotion: false,
    isReducedScene: false,
    maxDpr: 1.5,
    maxParticles: 40,
  });

  useEffect(() => {
    const check = () => {
      const isMobile = window.innerWidth < 768;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cores = navigator.hardwareConcurrency || 8;
      const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 8;
      const isLowEnd = cores <= 4 || memory <= 4;
      const isReducedScene = isMobile || isLowEnd || reduced;

      setCaps({
        isMobile,
        isLowEnd,
        prefersReducedMotion: reduced,
        isReducedScene,
        maxDpr: isReducedScene ? 1.25 : 1.5,
        maxParticles: isReducedScene ? 18 : 40,
      });
    };

    check();
    window.addEventListener("resize", check);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", check);

    return () => {
      window.removeEventListener("resize", check);
      mq.removeEventListener("change", check);
    };
  }, []);

  return caps;
}
