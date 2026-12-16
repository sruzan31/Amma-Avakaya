"use client";

import React from "react";

export function MugguBorder({
  className = "",
  color = "#D49B27",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div className={`w-full overflow-hidden select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="w-full h-6"
        fill="none"
      >
        <pattern id="muggu-pattern" x="0" y="0" width="60" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M0 16 Q15 2 30 16 Q45 30 60 16"
            stroke={color}
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M0 16 Q15 30 30 16 Q45 2 60 16"
            stroke="#B3261E"
            strokeWidth="1.5"
            strokeOpacity="0.65"
            fill="none"
          />
          <circle cx="15" cy="16" r="2.5" fill={color} />
          <circle cx="45" cy="16" r="2.5" fill="#B3261E" />
          <circle cx="30" cy="6" r="1.8" fill="#5C7A29" />
          <circle cx="30" cy="26" r="1.8" fill="#5C7A29" />
        </pattern>
        <rect width="1200" height="32" fill="url(#muggu-pattern)" />
      </svg>
    </div>
  );
}
