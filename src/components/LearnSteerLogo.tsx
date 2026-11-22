"use client";

import React from "react";
import Link from "next/link";

export function LearnSteerLogo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center bg-white/95 backdrop-blur-md px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-[0_8px_20px_rgba(2,132,199,0.12),0_1px_2px_rgba(0,0,0,0.04)] border border-sky-100/80 ${className}`}
    >
      <Link href="/" className="flex items-center gap-2 sm:gap-[13px] group">
        <img
          src="/learnsteer-mark.png"
          alt="Learn-Steer logo"
          className="drop-shadow-[0_6px_14px_rgba(30,120,200,0.28)] object-contain
                     w-9 h-9 sm:w-11 sm:h-11 group-hover:scale-105 transition-transform duration-300 ease-out"
        />
        <div className="flex flex-col leading-none text-left">
          <span className="text-base sm:text-xl font-extrabold tracking-[-0.4px] text-[#0f2c59] flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
            Learn-Steer
            <span
              className="inline-flex h-[18px] sm:h-5 items-center px-1.5 sm:px-2 rounded-[6px] sm:rounded-[7px]
                         bg-gradient-to-br from-[#0070f3] to-[#0ea5e9] text-white
                         text-[10px] sm:text-[11px] font-bold
                         shadow-[0_4px_10px_rgba(30,120,200,0.35)]"
            >
              2.0
            </span>
          </span>
          <span className="mt-[3px] sm:mt-[4px] text-[10px] sm:text-[11px] font-semibold text-slate-500 tracking-[0.2px]">
            by Sasnaka Sansada
          </span>
        </div>
      </Link>
    </div>
  );
}
