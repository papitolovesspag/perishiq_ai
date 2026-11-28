"use client";

import React from "react";

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function BrandLogo({ className = "h-9 w-9", showWordmark = true }: BrandLogoProps) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nav-perishiq-grad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" className="fill-slate-900 dark:fill-[#0B1322]" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          stroke="url(#nav-perishiq-grad)"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        <path
          d="M32 10L51 21V43L32 54L13 43V21L32 10Z"
          stroke="url(#nav-perishiq-grad)"
          strokeWidth="2.75"
          strokeLinejoin="round"
        />
        <path
          d="M32 10V18M32 46V54M13 21L20 25M44 39L51 43M51 21L44 25M20 39L13 43"
          stroke="#06B6D4"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <path
          d="M19 32H24.5L28 24.5L32.5 39.5L36.5 29L39.5 32H45"
          stroke="#10B981"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="10" r="2.5" fill="#06B6D4" />
        <circle cx="51" cy="21" r="2.5" fill="#06B6D4" />
        <circle cx="51" cy="43" r="2.5" fill="#10B981" />
        <circle cx="32" cy="54" r="2.5" fill="#10B981" />
        <circle cx="13" cy="43" r="2.5" fill="#10B981" />
        <circle cx="13" cy="21" r="2.5" fill="#06B6D4" />
      </svg>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Perish<span className="text-cyan-600 dark:text-cyan-400">IQ</span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Cold-Chain AI
          </span>
        </div>
      )}
    </div>
  );
}
