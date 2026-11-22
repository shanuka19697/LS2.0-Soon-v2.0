"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Cpu, Sparkles, Terminal, CheckCircle2 } from "lucide-react";

export function TechStackBadge() {
  const stackItems = [
    {
      name: "Next.js",
      version: "v16.4.6",
      role: "Full-Stack React Framework",
      highlight: "Turbopack App Router",
      icon: Terminal,
      borderGlow: "group-hover:border-white/40",
      accent: "text-white",
    },
    {
      name: "Tailwind CSS",
      version: "v4.3.3",
      role: "Utility-First CSS Engine",
      highlight: "CSS-First Config & Lightning Fast",
      icon: Layers,
      borderGlow: "group-hover:border-cyan-400/40",
      accent: "text-cyan-400",
    },
    {
      name: "Lucide React",
      version: "v1.16.0",
      role: "Modern Vector Icon Library",
      highlight: "1000+ Clean SVG Icons",
      icon: Sparkles,
      borderGlow: "group-hover:border-indigo-400/40",
      accent: "text-indigo-400",
    },
    {
      name: "Framer Motion",
      version: "v12.43.0",
      role: "Production Motion Physics",
      highlight: "LayoutId & Spring Dynamics",
      icon: Cpu,
      borderGlow: "group-hover:border-purple-400/40",
      accent: "text-purple-400",
    },
  ];

  return (
    <section id="tech-stack" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>Under The Hood</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The Modern Foundation
          </h2>
          <p className="mt-2 text-slate-400 text-sm sm:text-base">
            Crafted with zero bloated dependencies and maximum developer velocity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stackItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group p-6 rounded-2xl glass-panel border border-white/10 ${item.borderGlow} transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                      <Icon className={`w-5 h-5 ${item.accent}`} />
                    </div>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10">
                      {item.version}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {item.name}
                  </h3>
                  <div className="text-xs text-slate-400 mt-1 font-medium">{item.role}</div>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 flex items-center gap-1.5 text-xs text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{item.highlight}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
