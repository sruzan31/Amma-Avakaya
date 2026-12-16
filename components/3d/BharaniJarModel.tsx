"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface BharaniJarModelProps {
  color?: string;
  accentColor?: string;
  labelTitle?: string;
  labelSubtitle?: string;
  animateLoop?: boolean;
  lidOpenProgress?: number;
  isReducedScene?: boolean;
  scale?: number;
  autoRotate?: boolean;
}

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

  cCtx.fillStyle = "#B92720";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#484848";
  bCtx.fillRect(0, 0, size, size);

  const rand = (seed: number) => {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  };

  for (let i = 0; i < 70; i++) {
    const x = rand(i * 3 + 1) * size;
    const y = rand(i * 3 + 2) * size;
    const r = 14 + rand(i * 3 + 3) * 24;
    cCtx.fillStyle = i % 3 === 0 ? "#D94E1F" : i % 3 === 1 ? "#A82010" : "#E7A51C";
    cCtx.beginPath();
    cCtx.ellipse(x, y, r, r * 0.7, rand(i) * Math.PI, 0, Math.PI * 2);
    cCtx.fill();

    bCtx.fillStyle = "#DCDCDC";
    bCtx.beginPath();
    bCtx.ellipse(x, y, r * 0.9, r * 0.65, rand(i) * Math.PI, 0, Math.PI * 2);
    bCtx.fill();
  }

  for (let i = 0; i < 200; i++) {
    const x = rand(i * 7 + 100) * size;
    const y = rand(i * 7 + 101) * size;
    cCtx.fillStyle = i % 2 === 0 ? "#4A2B1B" : "#E7A51C";
    cCtx.beginPath();
    cCtx.arc(x, y, 2.8, 0, Math.PI * 2);
    cCtx.fill();

    bCtx.fillStyle = "#FFFFFF";
    bCtx.beginPath();
    bCtx.arc(x, y, 2.8, 0, Math.PI * 2);
    bCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);

  return { map, bumpMap };
}

function createBrandLabel(title: string, subtitle: string, accent: string, primary: string) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#FFF9EF";
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 488, 232);

  ctx.strokeStyle = primary;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(22, 22, 468, 212);

  ctx.fillStyle = primary;
  ctx.font = "bold 15px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("AMMA AVAKAYA  •  EST. 1978", 256, 56);

  ctx.fillStyle = "#4A2B1B";
  ctx.font = "bold 36px Georgia, serif";
  ctx.fillText(title.slice(0, 18), 256, 122);

  ctx.fillStyle = primary;
  ctx.font = "600 18px sans-serif";
  ctx.fillText(subtitle.slice(0, 28), 256, 166);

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
 * Realistic Transparent Glass Pickle Jar with separate 3D mango pickle chunks inside,
 * golden-orange sesame oil layer, rising oil bubbles, floating maroon airtight lid,
 * and suspended mango pickle pieces + golden oil droplets in a seamless loop.
 */
export function BharaniJarModel({
  color = "#B92720",
  accentColor = "#E7A51C",
  labelTitle = "Mango Avakaya",
  labelSubtitle = "100% Cold-Pressed Sesame Oil",
  animateLoop = false,
  lidOpenProgress = 0.85,
  isReducedScene = false,
  scale = 1,
  autoRotate = false,
}: BharaniJarModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const oilSurfaceRef = useRef<THREE.Mesh>(null);
  const bubblesRef = useRef<THREE.Group>(null);
  const suspendedRef = useRef<THREE.Group>(null);

  const { glassJarGeo, lidGeo, chunkGeo } = useMemo(() => {
    const jarPoints = [
      new THREE.Vector2(0.0, -1.12),
      new THREE.Vector2(0.70, -1.12),
      new THREE.Vector2(0.84, -0.96),
      new THREE.Vector2(0.90, -0.42),
      new THREE.Vector2(0.90, 0.36),
      new THREE.Vector2(0.76, 0.68),
      new THREE.Vector2(0.68, 0.86),
      new THREE.Vector2(0.72, 0.96),
      new THREE.Vector2(0.62, 0.96),
    ];
    const glass = new THREE.LatheGeometry(jarPoints, 48);

    // Thick maroon airtight ribbed lid
    const lidPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.72, 0.0),
      new THREE.Vector2(0.74, 0.14),
      new THREE.Vector2(0.70, 0.22),
      new THREE.Vector2(0.0, 0.22),
    ];
    const lid = new THREE.LatheGeometry(lidPoints, 44);

    // Sculpted chunky mango piece geometry
    const chunk = new THREE.DodecahedronGeometry(0.18, 1);

    return { glassJarGeo: glass, lidGeo: lid, chunkGeo: chunk };
  }, []);

  const pickleTextures = useMemo(() => createPickleTextures(), []);
  const labelTex = useMemo(
    () => createBrandLabel(labelTitle, labelSubtitle, accentColor, color),
    [labelTitle, labelSubtitle, accentColor, color]
  );

  // Dispose procedural geometries and textures on unmount
  useEffect(() => {
    return () => {
      glassJarGeo.dispose();
      lidGeo.dispose();
      chunkGeo.dispose();
      pickleTextures.map?.dispose();
      pickleTextures.bumpMap?.dispose();
      labelTex?.dispose();
    };
  }, [glassJarGeo, lidGeo, chunkGeo, pickleTextures, labelTex]);

  // Separate 3D mango pickle chunks packed inside the transparent jar
  const innerChunks = useMemo(
    () => [
      { pos: [-0.36, -0.72, 0.28], rot: [0.4, 0.2, 0.8], s: [1.1, 0.85, 0.9] },
      { pos: [0.34, -0.68, 0.22], rot: [1.1, 0.5, 0.2], s: [1.0, 0.9, 1.1] },
      { pos: [0.0, -0.78, -0.32], rot: [0.2, 1.2, 0.4], s: [1.2, 0.8, 0.95] },
      { pos: [-0.38, -0.24, -0.18], rot: [0.7, 0.9, 1.1], s: [1.05, 0.95, 0.8] },
      { pos: [0.36, -0.18, 0.34], rot: [0.3, 0.6, 0.9], s: [1.15, 0.85, 1.0] },
      { pos: [-0.08, -0.32, 0.44], rot: [1.3, 0.4, 0.5], s: [0.95, 0.9, 1.1] },
      { pos: [-0.28, 0.22, 0.32], rot: [0.5, 1.1, 0.3], s: [1.05, 0.8, 0.95] },
      { pos: [0.28, 0.28, -0.22], rot: [0.9, 0.2, 1.0], s: [1.1, 0.85, 0.9] },
      { pos: [0.04, 0.38, 0.28], rot: [0.2, 0.7, 0.6], s: [0.95, 0.75, 1.05] },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
    }

    // Seamless looping animation for Hero jar:
    // lid lifts, tilts gently, and suspended mango chunks + oil droplets float & settle
    if (lidRef.current) {
      const cycle = animateLoop ? (Math.sin(t * 0.75 - Math.PI / 2) + 1) * 0.5 : lidOpenProgress;
      const lift = 0.98 + cycle * 0.68;
      const shiftX = cycle * 0.38;
      const tiltZ = -cycle * 0.24;

      lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, lift, 0.07);
      lidRef.current.position.x = THREE.MathUtils.lerp(lidRef.current.position.x, shiftX, 0.07);
      lidRef.current.rotation.z = THREE.MathUtils.lerp(lidRef.current.rotation.z, tiltZ, 0.07);
      lidRef.current.rotation.y = Math.sin(t * 0.5) * 0.15;
    }

    if (suspendedRef.current && animateLoop) {
      const cycle = (Math.sin(t * 0.75 - Math.PI / 2) + 1) * 0.5;
      suspendedRef.current.position.y = 0.75 + cycle * 0.48;
      suspendedRef.current.children.forEach((child, i) => {
        child.rotation.x += delta * (0.25 + i * 0.05);
        child.rotation.y += delta * (0.3 + i * 0.04);
      });
    }

    if (oilSurfaceRef.current) {
      const s = 1 + Math.sin(t * 1.6) * 0.012;
      oilSurfaceRef.current.scale.set(s, s, 1);
    }

    if (bubblesRef.current) {
      bubblesRef.current.children.forEach((child, idx) => {
        const p = (t * 0.22 + idx * 0.25) % 1;
        child.position.y = -0.3 + p * 0.85;
        child.scale.setScalar(0.022 * (1 - p * 0.35));
      });
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* Rich Red-Orange Pickle Oil Core inside Jar */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.76, 0.78, 1.65, 32]} />
        <meshPhysicalMaterial
          color="#B92720"
          map={pickleTextures.map || undefined}
          bumpMap={pickleTextures.bumpMap || undefined}
          bumpScale={0.03}
          roughness={0.28}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Separate 3D Mango Pickle Chunks inside the Jar */}
      <group>
        {innerChunks.map((c, idx) => (
          <mesh
            key={idx}
            geometry={chunkGeo}
            position={c.pos as [number, number, number]}
            rotation={c.rot as [number, number, number]}
            scale={c.s as [number, number, number]}
          >
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? "#C93514" : "#D9521E"}
              bumpMap={pickleTextures.bumpMap || undefined}
              bumpScale={0.025}
              roughness={0.25}
              clearcoat={1}
            />
          </mesh>
        ))}
      </group>

      {/* Golden Sesame Oil Surface on Top */}
      <mesh
        ref={oilSurfaceRef}
        position={[0, 0.62, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[0.76, 32]} />
        <meshPhysicalMaterial
          color="#E7A51C"
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Rising Golden Oil Bubbles */}
      <group ref={bubblesRef}>
        {[
          [-0.28, 0, 0.56],
          [0.32, 0.1, 0.48],
          [0.05, -0.2, 0.62],
          [-0.18, 0.2, -0.52],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <sphereGeometry args={[1, 12, 12]} />
            <meshPhysicalMaterial
              color="#E7A51C"
              roughness={0.05}
              clearcoat={1}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Suspended Mango Pickle Pieces & Golden Oil Droplets (Hero Loop) */}
      {animateLoop && (
        <group ref={suspendedRef} position={[0, 0.85, 0]}>
          <mesh geometry={chunkGeo} position={[-0.22, 0.18, 0.12]} scale={[0.7, 0.55, 0.65]}>
            <meshPhysicalMaterial color="#C93514" roughness={0.22} clearcoat={1} />
          </mesh>
          <mesh geometry={chunkGeo} position={[0.24, 0.08, -0.08]} scale={[0.62, 0.5, 0.6]}>
            <meshPhysicalMaterial color="#D9521E" roughness={0.22} clearcoat={1} />
          </mesh>
          <mesh position={[0.02, 0.28, 0.18]}>
            <sphereGeometry args={[0.04, 14, 14]} />
            <meshPhysicalMaterial color="#E7A51C" roughness={0.06} clearcoat={1} />
          </mesh>
          <mesh position={[-0.12, 0.04, -0.14]}>
            <sphereGeometry args={[0.03, 14, 14]} />
            <meshPhysicalMaterial color="#E7A51C" roughness={0.06} clearcoat={1} />
          </mesh>
        </group>
      )}

      {/* Transparent Glass Jar Body */}
      <mesh geometry={glassJarGeo}>
        {isReducedScene ? (
          <meshStandardMaterial
            color="#FFF9EF"
            transparent
            opacity={0.26}
            roughness={0.08}
            metalness={0.15}
            envMapIntensity={1.6}
          />
        ) : (
          <meshPhysicalMaterial
            color="#FFFFFF"
            transmission={0.88}
            thickness={0.2}
            roughness={0.06}
            ior={1.5}
            transparent
            envMapIntensity={1.4}
          />
        )}
      </mesh>

      {/* Cream Brand Label Wrapped on Front */}
      {labelTex && (
        <mesh position={[0, -0.45, 0]} rotation={[0, -Math.PI * 0.32, 0]}>
          <cylinderGeometry args={[0.91, 0.905, 0.56, 32, 1, true, -0.64, 1.28]} />
          <meshStandardMaterial map={labelTex} roughness={0.6} />
        </mesh>
      )}

      {/* Maroon Airtight Lid */}
      <group ref={lidRef} position={[0, 0.96, 0]}>
        <mesh geometry={lidGeo}>
          <meshStandardMaterial color="#7C1814" roughness={0.28} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.018, 12, 40]} />
          <meshStandardMaterial color="#E7A51C" roughness={0.3} metalness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
