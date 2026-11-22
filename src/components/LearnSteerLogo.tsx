"use client";

import React from "react";
import { motion } from "framer-motion";

export function LearnSteerLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3.5 ${className}`}>
      {/* Steering Helm SVG */}
      <motion.div
        whileHover={{ rotate: 90 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="w-12 h-12 relative flex items-center justify-center cursor-pointer shrink-0"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Helm wheel spokes */}
          <circle cx="50" cy="50" r="32" stroke="#0284c7" strokeWidth="6" />
          <circle cx="50" cy="50" r="16" stroke="#0284c7" strokeWidth="5" fill="#38bdf8" fillOpacity="0.15" />
          <circle cx="50" cy="50" r="7" fill="#0284c7" />

          {/* Handles (8 spokes) */}
          <line x1="50" y1="10" x2="50" y2="90" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
          <line x1="10" y1="50" x2="90" y2="50" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
          <line x1="22" y1="22" x2="78" y2="78" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
          <line x1="22" y1="78" x2="78" y2="22" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />

          {/* Peg handles on rim */}
          <circle cx="50" cy="8" r="4" fill="#0369a1" />
          <circle cx="50" cy="92" r="4" fill="#0369a1" />
          <circle cx="8" cy="50" r="4" fill="#0369a1" />
          <circle cx="92" cy="50" r="4" fill="#0369a1" />
          <circle cx="20" cy="20" r="4" fill="#0369a1" />
          <circle cx="80" cy="80" r="4" fill="#0369a1" />
          <circle cx="20" cy="80" r="4" fill="#0369a1" />
          <circle cx="80" cy="20" r="4" fill="#0369a1" />
        </svg>
      </motion.div>

      {/* Typography */}
      <div className="flex flex-col text-left">
        <span className="text-2xl sm:text-3xl font-black tracking-tight text-slate-800 leading-none">
          Learn<span className="text-sky-600">-Steer</span>
        </span>
        <span className="text-[11px] sm:text-xs font-semibold text-slate-500 tracking-wide uppercase mt-1">
          by Sasnaka Sansada
        </span>
      </div>
    </div>
  );
}
