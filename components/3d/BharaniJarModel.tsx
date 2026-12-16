"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface BharaniJarModelProps {
  color?: string;
  accentColor?: string;
  labelTitle?: string;
  labelSubtitle?: string;
  lidOpenProgress?: number; // 0 = closed, 1 = lifted & floating beside jar
  showSpoon?: boolean;
  isReducedScene?: boolean;
  scale?: number;
  autoRotate?: boolean;
}

/**
 * Generates procedural chunky pickle textures (albedo + bump + normal)
 * so the avakaya surface looks wet, chunky, and appetizing without external assets.
 */
function createPickleTextures() {
  if (typeof document === "undefined") {
    return { map: null, bumpMap: null };
  }

  const size = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;

  // Rich red-orange chilli-oil base
  cCtx.fillStyle = "#B82912";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#505050";
  bCtx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random helper
  const rand = (seed: number) => {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  };

  // Chunky mango pieces coated in spice
  for (let i = 0; i < 65; i++) {
    const x = rand(i * 3 + 1) * size;
    const y = rand(i * 3 + 2) * size;
    const r = 14 + rand(i * 3 + 3) * 26;
    cCtx.fillStyle = i % 3 === 0 ? "#D94E1F" : i % 3 === 1 ? "#A82010" : "#E07A22";
    cCtx.beginPath();
    cCtx.ellipse(x, y, r, r * 0.72, rand(i) * Math.PI, 0, Math.PI * 2);
    cCtx.fill();

    bCtx.fillStyle = "#D8D8D8";
    bCtx.beginPath();
    bCtx.ellipse(x, y, r * 0.9, r * 0.65, rand(i) * Math.PI, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Mustard seeds & chilli flakes
  for (let i = 0; i < 220; i++) {
    const x = rand(i * 7 + 100) * size;
    const y = rand(i * 7 + 101) * size;
    const isSeed = i % 2 === 0;
    cCtx.fillStyle = isSeed ? "#3B2314" : "#F2A900";
    cCtx.beginPath();
    cCtx.arc(x, y, isSeed ? 3.2 : 2.4, 0, Math.PI * 2);
    cCtx.fill();

    bCtx.fillStyle = "#FFFFFF";
    bCtx.beginPath();
    bCtx.arc(x, y, 3, 0, Math.PI * 2);
    bCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

/**
 * Generates a warm, handwritten-style paper label wrapping the front of the bharani.
 */
function createHandwrittenLabel(
  title: string,
  subtitle: string,
  accent: string,
  primary: string
) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  // Warm handmade paper tone
  ctx.fillStyle = "#FBF3E4";
  ctx.fillRect(0, 0, 512, 256);

  // Subtle border
  ctx.strokeStyle = accent;
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 488, 232);

  ctx.strokeStyle = primary;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(22, 22, 468, 212);

  // Small stamp
  ctx.fillStyle = primary;
  ctx.font = "bold 15px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("EST. 1978  •  AMMA'S KITCHEN", 256, 58);

  // Handwritten-style Brand / Product Title
  ctx.fillStyle = "#3B2314";
  ctx.font = "italic bold 36px Georgia, serif";
  ctx.fillText(title.slice(0, 20), 256, 122);

  // Descriptor
  ctx.fillStyle = primary;
  ctx.font = "600 18px sans-serif";
  ctx.fillText(subtitle.slice(0, 30), 256, 166);

  // Bottom decorative line
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 196);
  ctx.lineTo(392, 196);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Realistic Indian Ceramic & Glass Bharani Jar with visible glistening pickle,
 * rising oil bubbles, floating wooden/cloth-tied lid, and tasting spoon with oil drip.
 */
export function BharaniJarModel({
  color = "#B3261E",
  accentColor = "#D49B27",
  labelTitle = "Mango Avakaya",
  labelSubtitle = "Cold-Pressed Sesame Oil",
  lidOpenProgress = 0,
  showSpoon = false,
  isReducedScene = false,
  scale = 1,
  autoRotate = false,
}: BharaniJarModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const spoonRef = useRef<THREE.Group>(null);
  const oilRippleRef = useRef<THREE.Mesh>(null);
  const dripRef = useRef<THREE.Mesh>(null);
  const bubblesRef = useRef<THREE.Group>(null);

  const { baseGeo, glassNeckGeo, lidGeo } = useMemo(() => {
    // Traditional wide-belly ceramic lower body
    const basePoints = [
      new THREE.Vector2(0.0, -1.15),
      new THREE.Vector2(0.62, -1.15),
      new THREE.Vector2(0.78, -0.95),
      new THREE.Vector2(0.92, -0.45),
      new THREE.Vector2(0.92, 0.05),
      new THREE.Vector2(0.86, 0.12),
    ];
    const base = new THREE.LatheGeometry(basePoints, 48);

    // Upper glass viewing collar & wide mouth so the pickle is clearly visible
    const glassPoints = [
      new THREE.Vector2(0.86, 0.1),
      new THREE.Vector2(0.88, 0.42),
      new THREE.Vector2(0.72, 0.72),
      new THREE.Vector2(0.64, 0.86),
      new THREE.Vector2(0.68, 0.96),
      new THREE.Vector2(0.60, 0.96),
    ];
    const glass = new THREE.LatheGeometry(glassPoints, 48);

    // Turned wooden lid with knob
    const lidPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.66, 0.0),
      new THREE.Vector2(0.68, 0.09),
      new THREE.Vector2(0.56, 0.16),
      new THREE.Vector2(0.20, 0.22),
      new THREE.Vector2(0.16, 0.34),
      new THREE.Vector2(0.22, 0.40),
      new THREE.Vector2(0.0, 0.42),
    ];
    const lid = new THREE.LatheGeometry(lidPoints, 40);

    return { baseGeo: base, glassNeckGeo: glass, lidGeo: lid };
  }, []);

  const pickleTextures = useMemo(() => createPickleTextures(), []);
  const labelTex = useMemo(
    () => createHandwrittenLabel(labelTitle, labelSubtitle, accentColor, color),
    [labelTitle, labelSubtitle, accentColor, color]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.32;
    }

    // Smoothly lift, tilt, and float the lid beside the jar (fully in frame)
    if (lidRef.current) {
      const targetY = 0.96 + lidOpenProgress * 0.62;
      const targetX = lidOpenProgress * 0.88;
      const targetRotZ = -lidOpenProgress * 0.36;
      lidRef.current.position.y = THREE.MathUtils.lerp(
        lidRef.current.position.y,
        targetY,
        0.06
      );
      lidRef.current.position.x = THREE.MathUtils.lerp(
        lidRef.current.position.x,
        targetX,
        0.06
      );
      lidRef.current.rotation.z = THREE.MathUtils.lerp(
        lidRef.current.rotation.z,
        targetRotZ,
        0.06
      );
    }

    // Subtle oil ripple on top of pickle surface
    if (oilRippleRef.current) {
      const s = 1 + Math.sin(t * 1.8) * 0.015;
      oilRippleRef.current.scale.set(s, s, 1);
    }

    // Tiny rising oil bubbles inside the jar
    if (bubblesRef.current) {
      bubblesRef.current.children.forEach((child, idx) => {
        const cycle = (t * 0.25 + idx * 0.22) % 1;
        child.position.y = 0.2 + cycle * 0.48;
        child.scale.setScalar(0.022 * (1 - cycle * 0.4));
      });
    }

    // Spoon gently hovers & dips with an oil drip
    if (spoonRef.current && showSpoon) {
      spoonRef.current.position.y = 1.18 + Math.sin(t * 1.6) * 0.04;
      spoonRef.current.rotation.z = 0.32 + Math.sin(t * 1.2) * 0.04;
    }
    if (dripRef.current && showSpoon) {
      const dropPhase = (t * 0.65) % 1;
      dripRef.current.position.y = -0.06 - dropPhase * 0.22;
      dripRef.current.scale.setScalar(dropPhase < 0.85 ? 1 : 0.4);
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* Warm Ceramic Lower Body */}
      <mesh geometry={baseGeo}>
        <meshStandardMaterial color="#EFE3CE" roughness={0.34} metalness={0.04} />
      </mesh>

      {/* Traditional Clay Foot Ring */}
      <mesh position={[0, -1.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.62, 0.045, 14, 40]} />
        <meshStandardMaterial color="#4A2C18" roughness={0.5} />
      </mesh>

      {/* Handwritten Front Label */}
      {labelTex && (
        <mesh position={[0, -0.45, 0]} rotation={[0, -Math.PI * 0.32, 0]}>
          <cylinderGeometry args={[0.928, 0.905, 0.56, 32, 1, true, -0.64, 1.28]} />
          <meshStandardMaterial map={labelTex} roughness={0.65} />
        </mesh>
      )}

      {/* Inner Pickle Mass (visible through glass upper body) */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.78, 0.82, 0.64, 32]} />
        <meshPhysicalMaterial
          color="#C23115"
          map={pickleTextures.map || undefined}
          bumpMap={pickleTextures.bumpMap || undefined}
          bumpScale={0.035}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Top Glistening Sesame Oil + Pickle Surface */}
      <mesh
        ref={oilRippleRef}
        position={[0, 0.675, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[0.76, 32]} />
        <meshPhysicalMaterial
          color="#D64118"
          map={pickleTextures.map || undefined}
          bumpMap={pickleTextures.bumpMap || undefined}
          bumpScale={0.04}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Rising Oil Bubbles inside the Jar */}
      <group ref={bubblesRef}>
        {[
          [-0.25, 0.3, 0.45],
          [0.22, 0.4, 0.42],
          [0.05, 0.25, 0.52],
          [-0.12, 0.45, -0.35],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <sphereGeometry args={[1, 12, 12]} />
            <meshPhysicalMaterial
              color="#F2A900"
              roughness={0.05}
              clearcoat={1}
              transparent
              opacity={0.75}
            />
          </mesh>
        ))}
      </group>

      {/* Clear Glass Upper Viewing Collar */}
      <mesh geometry={glassNeckGeo}>
        {isReducedScene ? (
          <meshStandardMaterial
            color="#FFF9EE"
            transparent
            opacity={0.28}
            roughness={0.08}
            metalness={0.15}
            envMapIntensity={1.6}
          />
        ) : (
          <meshPhysicalMaterial
            color="#FFFDF8"
            transmission={0.86}
            thickness={0.18}
            roughness={0.08}
            ior={1.48}
            transparent
          />
        )}
      </mesh>

      {/* Cloth-tied Gold & Crimson Neck Twine */}
      <mesh position={[0, 0.86, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.66, 0.024, 12, 40]} />
        <meshStandardMaterial color={accentColor} roughness={0.45} />
      </mesh>

      {/* Wooden & Cloth-Trimmed Lid */}
      <group ref={lidRef} position={[0, 0.96, 0]}>
        <mesh geometry={lidGeo}>
          <meshStandardMaterial color="#5C3419" roughness={0.42} metalness={0.05} />
        </mesh>
        {/* Red Cloth Trim Band */}
        <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.66, 0.022, 12, 40]} />
          <meshStandardMaterial color="#B3261E" roughness={0.6} />
        </mesh>
      </group>

      {/* Tiny Brass Tasting Spoon with Pickle Scoop & Oil Drip */}
      {showSpoon && (
        <group ref={spoonRef} position={[-0.18, 1.18, 0.12]} rotation={[0.1, 0.2, 0.32]}>
          {/* Spoon Handle */}
          <mesh position={[0.45, 0.12, 0]} rotation={[0, 0, -0.35]}>
            <cylinderGeometry args={[0.022, 0.016, 0.95, 12]} />
            <meshStandardMaterial color="#D49B27" roughness={0.25} metalness={0.75} />
          </mesh>
          {/* Spoon Bowl */}
          <mesh position={[0, -0.02, 0]} scale={[1.3, 0.45, 0.9]}>
            <sphereGeometry args={[0.12, 16, 12]} />
            <meshStandardMaterial color="#D49B27" roughness={0.25} metalness={0.75} />
          </mesh>
          {/* Scoop of Avakaya on the Spoon */}
          <mesh position={[0, 0.03, 0]} scale={[1.0, 0.65, 0.75]}>
            <sphereGeometry args={[0.095, 14, 12]} />
            <meshPhysicalMaterial
              color="#C23115"
              roughness={0.2}
              clearcoat={1}
            />
          </mesh>
          {/* Glistening Drip of Sesame Oil */}
          <mesh ref={dripRef} position={[0, -0.06, 0]} scale={[0.7, 1.3, 0.7]}>
            <sphereGeometry args={[0.026, 12, 12]} />
            <meshPhysicalMaterial
              color="#F2A900"
              roughness={0.05}
              clearcoat={1}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
