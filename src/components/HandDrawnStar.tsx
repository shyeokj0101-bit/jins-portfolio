import React, { useRef } from "react";
import { motion, useInView } from "motion/react";

interface HandDrawnStarProps {
  className?: string;
  size?: number;
}

export default function HandDrawnStar({ className = "", size = 80 }: HandDrawnStarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Trigger drawing motion whenever the star enters the viewport (re-triggers on scroll/view)
  const isInView = useInView(containerRef, { once: false, amount: 0.1 });

  // Main hand-drawn star path
  const starPath = "M 42 8 Q 61 48 78 85 Q 43 58 10 32 Q 52 35 92 38 Q 56 60 22 81 Q 32 44 42 8";

  return (
    <div
      ref={containerRef}
      className={`absolute -top-1 -right-1 sm:-top-3 sm:-right-3 -translate-y-1/4 translate-x-1/4 sm:-translate-y-1/3 sm:translate-x-1/3 z-30 pointer-events-none origin-center transition-transform duration-300 ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    >
      <svg
        viewBox="-20 -5 120 110"
        className="w-full h-full fill-none stroke-[#1A1A1A] overflow-visible drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 1. Main Star */}
        <g>
          <motion.path
            d={starPath}
            strokeWidth="2.8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 0.95 } : { pathLength: 0, opacity: 0 }}
            transition={{
              pathLength: { duration: 1.1, ease: "easeInOut", delay: 0.05 },
              opacity: { duration: 0.15, delay: 0.05 }
            }}
          />
        </g>

        {/* 2. Secondary Accent Star - Below / Left */}
        <g transform="translate(-16, 48) scale(0.48) rotate(12 50 50)">
          <motion.path
            d={starPath}
            strokeWidth="3.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0 }}
            transition={{
              pathLength: { duration: 0.9, ease: "easeInOut", delay: 0.25 },
              opacity: { duration: 0.15, delay: 0.25 }
            }}
          />
        </g>
      </svg>
    </div>
  );
}
