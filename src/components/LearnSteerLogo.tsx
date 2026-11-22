"use client";

import React from "react";
import { motion } from "framer-motion";

export function LearnSteerLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3.5 bg-white/95 backdrop-blur-md px-6 py-2.5 rounded-full shadow-[0_8px_20px_rgba(2,132,199,0.12),0_1px_2px_rgba(0,0,0,0.04)] border border-sky-100/80 ${className}`}>
      {/* Ship Helm with Open Book in Center */}
      <motion.div
        whileHover={{ rotate: 45 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="w-11 h-11 relative flex items-center justify-center shrink-0 cursor-pointer"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Wheel Ring */}
          <circle cx="50" cy="50" r="30" stroke="#0070f3" strokeWidth="5.5" />
          <circle cx="50" cy="50" r="19" stroke="#0070f3" strokeWidth="3.5" fill="#e0f2fe" fillOpacity="0.4" />

          {/* Spokes / Handles */}
          <line x1="50" y1="12" x2="50" y2="88" stroke="#0070f3" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="12" y1="50" x2="88" y2="50" stroke="#0070f3" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="23" y1="23" x2="77" y2="77" stroke="#0070f3" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="23" y1="77" x2="77" y2="23" stroke="#0070f3" strokeWidth="4.5" strokeLinecap="round" />

          {/* Peg handles on rim */}
          <circle cx="50" cy="10" r="3.5" fill="#0051d4" />
          <circle cx="50" cy="90" r="3.5" fill="#0051d4" />
          <circle cx="10" cy="50" r="3.5" fill="#0051d4" />
          <circle cx="90" cy="50" r="3.5" fill="#0051d4" />
          <circle cx="21" cy="21" r="3.5" fill="#0051d4" />
          <circle cx="79" cy="79" r="3.5" fill="#0051d4" />
          <circle cx="21" cy="79" r="3.5" fill="#0051d4" />
          <circle cx="79" cy="21" r="3.5" fill="#0051d4" />

          {/* Open Book in the Center */}
          <path
            d="M50 45C46 43 40 43 35 45V57C40 55 46 55 50 57M50 45C54 43 60 43 65 45V57C60 55 54 55 50 57M50 45V57"
            stroke="#0051d4"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="white"
          />
        </svg>
      </motion.div>

      {/* Brand Title & Subtitle */}
      <div className="flex flex-col text-left">
        <span className="text-xl sm:text-2xl font-black tracking-tight text-[#0f2c59] leading-tight">
          Learn-Steer
        </span>
        <span className="text-[11px] font-semibold text-slate-500 tracking-normal -mt-0.5">
          by Shanuka Lakshan
        </span>
      </div>
    </div>
  );
}
