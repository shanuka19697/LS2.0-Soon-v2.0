"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  Zap,
  Palette,
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowUpRight,
  Globe2,
} from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Zap,
      title: "Next.js 16 Turbopack",
      description:
        "Instant HMR and server components powered by the next evolution of Next.js architecture.",
      color: "from-amber-500 to-orange-500",
      badge: "High Velocity",
    },
    {
      icon: Palette,
      title: "Tailwind CSS v4 Engine",
      description:
        "Lightning-fast CSS-first styling with zero-runtime overhead and complete theme configurability.",
      color: "from-cyan-500 to-blue-500",
      badge: "Pure Utility",
    },
    {
      icon: Sparkles,
      title: "Modern Motion Physics",
      description:
        "Spring-based fluid physics, gesture tracking, and smooth layoutId transitions for delightful UX.",
      color: "from-indigo-500 to-purple-500",
      badge: "120 FPS",
    },
    {
      icon: Layers,
      title: "Crisp Lucide SVG Icons",
      description:
        "Over a thousand clean, consistent, and feather-weight vectorized icons ready for any screen density.",
      color: "from-emerald-500 to-teal-500",
      badge: "Vector Sharp",
    },
    {
      icon: ShieldCheck,
      title: "Strict Type Safety",
      description:
        "Zero-compromise TypeScript contracts from UI components to server actions and route handlers.",
      color: "from-rose-500 to-pink-500",
      badge: "Enterprise",
    },
    {
      icon: Globe2,
      title: "Global Edge Architecture",
      description:
        "Optimized static caching and dynamic edge streaming for sub-millisecond global delivery.",
      color: "from-violet-500 to-fuchsia-500",
      badge: "Edge Ready",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-dot-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Architecture & Stack</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineered for Modern Web Excellence
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Every layer in the LS 2.0 stack is fine-tuned to deliver optimal developer ergonomics
            and unparalleled end-user smoothness.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative rounded-2xl glass-panel p-8 border border-white/10 hover:border-indigo-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between"
              >
                {/* Top Corner Glow on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feature.color} p-[1px] shadow-lg`}
                    >
                      <div className="w-full h-full bg-[#0a0f1d] rounded-xl flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-indigo-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-slate-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center text-xs font-medium text-slate-400 group-hover:text-indigo-400 transition-colors">
                  <span>Learn more</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
