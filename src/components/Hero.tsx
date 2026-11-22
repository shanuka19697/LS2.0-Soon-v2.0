"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Play,
  Zap,
  Shield,
  Layers,
  Cpu,
  CheckCircle2,
} from "lucide-react";

export function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-grid-pattern">
      {/* Radial Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] radial-glow pointer-events-none" />

      {/* Floating blurred accent orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          {/* Pill Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-medium shadow-inner shadow-indigo-500/20">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>Next.js 16 + Tailwind CSS + Lucide + Framer Motion</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12]"
          >
            Experience the Future of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400">
              Fluid Motion & Design
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl leading-relaxed"
          >
            LS 2.0 brings together the cutting-edge power of Next.js Turbopack,
            responsive Tailwind styling, crisp Lucide SVG icons, and reactive
            spring physics for an unmatched web experience.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#waitlist"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-xl shadow-indigo-600/30 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Join the Waitlist</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#motion-lab"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-300 hover:scale-[1.02]"
            >
              <Play className="w-4 h-4 fill-slate-300 text-slate-300" />
              <span>Explore Motion Lab</span>
            </a>
          </motion.div>

          {/* Highlights checklist */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400"
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Zero Configuration
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              120 FPS Fluid Animations
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Full TypeScript & Turbopack
            </span>
          </motion.div>
        </motion.div>

        {/* Floating Metrics Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-16 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl glass-panel"
        >
          <div className="p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-indigo-400 mb-1">
              <Zap className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Speed</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white">&lt; 10ms</div>
            <div className="text-xs text-slate-400 mt-0.5">Turbopack HMR</div>
          </div>

          <div className="p-3 text-center border-l border-white/10">
            <div className="flex items-center justify-center gap-1.5 text-cyan-400 mb-1">
              <Cpu className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Refresh</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white">120 FPS</div>
            <div className="text-xs text-slate-400 mt-0.5">GPU-Accelerated</div>
          </div>

          <div className="p-3 text-center sm:border-l border-white/10">
            <div className="flex items-center justify-center gap-1.5 text-purple-400 mb-1">
              <Layers className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Components</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white">100%</div>
            <div className="text-xs text-slate-400 mt-0.5">Modern App Router</div>
          </div>

          <div className="p-3 text-center border-l border-white/10">
            <div className="flex items-center justify-center gap-1.5 text-emerald-400 mb-1">
              <Shield className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold">Reliability</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white">99.99%</div>
            <div className="text-xs text-slate-400 mt-0.5">Strict Type-Safe</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
