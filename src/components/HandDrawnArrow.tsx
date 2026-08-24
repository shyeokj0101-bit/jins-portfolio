import React from "react";

interface HandDrawnArrowProps {
  direction: "left" | "right";
  className?: string;
  size?: number;
}

export default function HandDrawnArrow({
  direction,
  className = "",
  size = 36,
}: HandDrawnArrowProps) {
  return (
    <div
      className={`inline-flex items-center justify-center pointer-events-none transition-transform duration-300 ${className}`}
      style={{ width: `${size}px`, height: `${size}px`, opacity: 0.75 }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 50 50"
        className={`w-full h-full fill-none stroke-[#1A1A1A] ${
          direction === "right" ? "scale-x-[-1]" : ""
        }`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Primary hand-drawn shaft with organic curve */}
        <path d="M 42 25 Q 24 23 7 25" />
        
        {/* Primary hand-drawn arrowhead */}
        <path d="M 20 11 Q 12 17 6 25 Q 13 32 20 39" />
        
        {/* Secondary sketchy stroke for hand-drawn pen feel */}
        <path
          d="M 40 26 Q 23 25 9 25"
          strokeWidth="1.5"
        />
        <path
          d="M 18 13 Q 11 19 7 25 Q 11 31 18 37"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
