"use client";

import React from "react";

interface SceneFallbackProps {
  color?: string;
  label?: string;
  sublabel?: string;
  className?: string;
}

/**
 * Clean 2D illustrated Bharani jar fallback for Suspense, low-end devices,
 * and product cards (eliminates multiple heavy WebGL contexts).
 */
export function SceneFallback({
  color = "#B3261E",
  label = "Amma Avakaya",
  sublabel = "Traditional Bharani",
  className = "",
}: SceneFallbackProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center select-none ${className}`}
      aria-label={label}
    >
      <svg
        viewBox="0 0 200 240"
        className="w-40 h-48 drop-shadow-md"
        role="img"
        aria-label={label}
      >
        <defs>
          <linearGradient id="jarBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E6D5B8" />
            <stop offset="35%" stopColor="#FDF8EE" />
            <stop offset="80%" stopColor="#E9D8BE" />
            <stop offset="100%" stopColor="#C8B08E" />
          </linearGradient>
          <linearGradient id="pickleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8A1B14" />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor="#C63314" />
          </linearGradient>
        </defs>
        {/* Wooden Lid */}
        <ellipse cx="100" cy="40" rx="44" ry="12" fill="#5C3419" />
        <rect x="86" y="20" width="28" height="16" rx="8" fill="#4A2C18" />
        {/* Red Cloth Tie */}
        <path d="M56 48 Q100 58 144 48 L146 60 Q100 70 54 60 Z" fill="#B3261E" />
        {/* Glass Window showing Pickle */}
        <path d="M54 60 Q100 70 146 60 L154 102 Q100 114 46 102 Z" fill="url(#pickleGrad)" />
        {/* Ceramic Belly */}
        <path
          d="M46 102 Q26 135 34 180 Q40 218 100 222 Q160 218 166 180 Q174 135 154 102 Q100 114 46 102 Z"
          fill="url(#jarBodyGrad)"
        />
        {/* Handwritten Label */}
        <rect
          x="52"
          y="130"
          width="96"
          height="52"
          rx="8"
          fill="#FBF3E4"
          stroke="#D49B27"
          strokeWidth="2.5"
        />
        <text
          x="100"
          y="153"
          textAnchor="middle"
          fill="#3B2314"
          fontSize="11"
          fontWeight="bold"
          fontStyle="italic"
        >
          {label.slice(0, 16)}
        </text>
        <text x="100" y="170" textAnchor="middle" fill="#B3261E" fontSize="8.5">
          {sublabel.slice(0, 20)}
        </text>
      </svg>
    </div>
  );
}
