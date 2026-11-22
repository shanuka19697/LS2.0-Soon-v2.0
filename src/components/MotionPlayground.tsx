"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  Sparkles,
  Move,
  Layers,
  Heart,
  Plus,
  Minus,
  RotateCw,
  Compass,
  Zap,
  MousePointer2,
  Box,
  Palette,
  Check,
} from "lucide-react";

export function MotionPlayground() {
  const [activeTab, setActiveTab] = useState<"tilt" | "drag" | "layout" | "micro">("tilt");

  // Tilt Card State
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const mouseSpringConfig = { stiffness: 300, damping: 25 };
  const smoothX = useSpring(cardX, mouseSpringConfig);
  const smoothY = useSpring(cardY, mouseSpringConfig);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["18deg", "-18deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-18deg", "18deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    cardX.set(xPct);
    cardY.set(yPct);
  };

  const handleMouseLeave = () => {
    cardX.set(0);
    cardY.set(0);
  };

  // Drag Constraints Ref
  const dragContainerRef = useRef<HTMLDivElement>(null);

  // Layout Animation State
  const [selectedFilter, setSelectedFilter] = useState("All");
  const layoutItems = [
    { id: 1, title: "Velocity Spring", category: "Physics", icon: Zap, color: "from-amber-500 to-orange-500" },
    { id: 2, title: "Spatial 3D Matrix", category: "3D", icon: Box, color: "from-blue-500 to-cyan-500" },
    { id: 3, title: "Shared LayoutId", category: "Layout", icon: Layers, color: "from-purple-500 to-indigo-500" },
    { id: 4, title: "Fluid Dynamics", category: "Physics", icon: Sparkles, color: "from-emerald-500 to-teal-500" },
    { id: 5, title: "Chroma Gradient", category: "3D", icon: Palette, color: "from-rose-500 to-pink-500" },
    { id: 6, title: "Gesture Tracking", category: "Layout", icon: MousePointer2, color: "from-violet-500 to-fuchsia-500" },
  ];

  const filteredItems = selectedFilter === "All"
    ? layoutItems
    : layoutItems.filter((i) => i.category === selectedFilter);

  // Micro-Interactions State
  const [likes, setLikes] = useState(128);
  const [isLiked, setIsLiked] = useState(false);
  const [counter, setCounter] = useState(10);
  const [isToggled, setIsToggled] = useState(false);

  return (
    <section id="motion-lab" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Interactive Laboratory</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            The Modern Motion Playground
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Interact with reactive spring physics, layout transforms, 3D tilt tracking,
            and gesture controls in real time.
          </p>

          {/* Tab Selector with Framer Motion layoutId */}
          <div className="mt-8 inline-flex p-1 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            {[
              { id: "tilt", label: "3D Parallax", icon: RotateCw },
              { id: "drag", label: "Gesture Drag", icon: Move },
              { id: "layout", label: "Shared LayoutId", icon: Layers },
              { id: "micro", label: "Micro-Feedback", icon: Sparkles },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-xl flex items-center gap-2 transition-colors duration-200 ${
                    isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabGlow"
                      className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-xl shadow-md shadow-indigo-600/30"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="max-w-4xl mx-auto min-h-[420px] rounded-3xl glass-panel p-6 sm:p-10 border border-white/10 relative flex items-center justify-center">
          {/* TAB 1: 3D PARALLAX */}
          {activeTab === "tilt" && (
            <motion.div
              key="tilt-lab"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center text-center w-full"
            >
              <p className="text-xs text-indigo-300 font-medium uppercase tracking-wider mb-6">
                Hover & Move your cursor over the card to test dynamic 3D physics
              </p>

              <div
                style={{ perspective: 1000 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="w-full max-w-sm h-72 cursor-pointer"
              >
                <motion.div
                  style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }}
                  className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-900/60 via-slate-900 to-slate-950 p-6 border border-indigo-500/30 shadow-2xl relative flex flex-col justify-between overflow-hidden group"
                >
                  {/* Subtle Glow Reflection */}
                  <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-400/30 transition-all duration-500" />

                  <div style={{ transform: "translateZ(40px)" }} className="flex justify-between items-start">
                    <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-xl">
                      <Sparkles className="w-6 h-6 text-indigo-400" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                      3D Tilt
                    </span>
                  </div>

                  <div style={{ transform: "translateZ(50px)" }} className="text-left">
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      Spatial Motion Matrix
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Rendered using Framer Motion transforms and spring inertia calculation.
                    </p>
                  </div>

                  <div style={{ transform: "translateZ(30px)" }} className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-white/10">
                    <span>LS 2.0 Engine</span>
                    <span className="text-indigo-400 font-mono">120 FPS Active</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: GESTURE DRAG */}
          {activeTab === "drag" && (
            <motion.div
              key="drag-lab"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full flex flex-col items-center"
            >
              <p className="text-xs text-cyan-300 font-medium uppercase tracking-wider mb-4">
                Drag, toss, and flick any card inside this boundary box
              </p>

              <div
                ref={dragContainerRef}
                className="w-full h-80 rounded-2xl bg-black/40 border border-dashed border-white/20 relative p-4 overflow-hidden flex items-center justify-around"
              >
                <motion.div
                  drag
                  dragConstraints={dragContainerRef}
                  dragElastic={0.2}
                  whileDrag={{ scale: 1.1, cursor: "grabbing" }}
                  whileHover={{ scale: 1.05 }}
                  className="w-32 h-32 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 p-4 text-white flex flex-col justify-between shadow-xl cursor-grab"
                >
                  <Move className="w-5 h-5 text-indigo-200" />
                  <div>
                    <span className="text-xs font-bold block">Elastic</span>
                    <span className="text-[10px] text-indigo-200">Spring bound</span>
                  </div>
                </motion.div>

                <motion.div
                  drag
                  dragConstraints={dragContainerRef}
                  dragElastic={0.4}
                  whileDrag={{ scale: 1.1, cursor: "grabbing" }}
                  whileHover={{ scale: 1.05 }}
                  className="w-32 h-32 rounded-2xl bg-gradient-to-tr from-cyan-600 to-cyan-400 p-4 text-white flex flex-col justify-between shadow-xl cursor-grab"
                >
                  <Zap className="w-5 h-5 text-cyan-200" />
                  <div>
                    <span className="text-xs font-bold block">Momentum</span>
                    <span className="text-[10px] text-cyan-200">Fluid drag</span>
                  </div>
                </motion.div>

                <motion.div
                  drag
                  dragConstraints={dragContainerRef}
                  dragElastic={0.1}
                  whileDrag={{ scale: 1.1, cursor: "grabbing" }}
                  whileHover={{ scale: 1.05 }}
                  className="w-32 h-32 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 p-4 text-white flex flex-col justify-between shadow-xl cursor-grab"
                >
                  <Sparkles className="w-5 h-5 text-pink-200" />
                  <div>
                    <span className="text-xs font-bold block">Inertia</span>
                    <span className="text-[10px] text-pink-200">Physics toss</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: SHARED LAYOUT */}
          {activeTab === "layout" && (
            <motion.div
              key="layout-lab"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full flex flex-col"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="text-xs text-indigo-300 uppercase tracking-wider font-semibold">
                  Filter Categories (Morphing Grid)
                </span>
                <div className="flex gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
                  {["All", "Physics", "3D", "Layout"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedFilter(cat)}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors relative ${
                        selectedFilter === cat ? "text-white" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {selectedFilter === cat && (
                        <motion.div
                          layoutId="filterIndicator"
                          className="absolute inset-0 bg-indigo-600 rounded-lg shadow-sm"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid Items with layout prop */}
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <AnimatePresence>
                  {filteredItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        layout
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3 }}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/40 transition-colors flex items-center gap-3"
                      >
                        <div className={`p-2.5 rounded-lg bg-gradient-to-tr ${item.color} text-white`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">{item.title}</div>
                          <div className="text-[11px] text-slate-400">{item.category}</div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}

          {/* TAB 4: MICRO-INTERACTIONS */}
          {activeTab === "micro" && (
            <motion.div
              key="micro-lab"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              {/* Like Button */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center">
                <span className="text-xs text-slate-400 font-medium mb-3">Like Physics</span>
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={() => {
                    setIsLiked(!isLiked);
                    setLikes((l) => (isLiked ? l - 1 : l + 1));
                  }}
                  className={`p-4 rounded-full border transition-all ${
                    isLiked
                      ? "bg-rose-500/20 border-rose-500 text-rose-400 shadow-lg shadow-rose-500/20"
                      : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  <motion.div
                    animate={isLiked ? { scale: [1, 1.4, 1], rotate: [0, -15, 15, 0] } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    <Heart className={`w-6 h-6 ${isLiked ? "fill-rose-500 text-rose-500" : ""}`} />
                  </motion.div>
                </motion.button>
                <span className="text-sm font-bold text-white mt-2">{likes} Likes</span>
              </div>

              {/* Reactive Stepper */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center">
                <span className="text-xs text-slate-400 font-medium mb-3">Smooth Stepper</span>
                <div className="flex items-center gap-3 bg-black/40 border border-white/10 p-1.5 rounded-2xl">
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    onClick={() => setCounter((c) => Math.max(0, c - 1))}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
                  >
                    <Minus className="w-4 h-4" />
                  </motion.button>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={counter}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-lg font-bold text-white w-8 text-center font-mono"
                    >
                      {counter}
                    </motion.span>
                  </AnimatePresence>
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    onClick={() => setCounter((c) => c + 1)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300"
                  >
                    <Plus className="w-4 h-4" />
                  </motion.button>
                </div>
                <span className="text-xs text-slate-500 mt-3">Fluid number flip</span>
              </div>

              {/* Reactive Switch */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center">
                <span className="text-xs text-slate-400 font-medium mb-3">Spring Toggle</span>
                <div
                  onClick={() => setIsToggled(!isToggled)}
                  className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                    isToggled ? "bg-indigo-600 justify-end" : "bg-slate-800 justify-start"
                  }`}
                >
                  <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 700, damping: 30 }}
                    className="bg-white w-6 h-6 rounded-full shadow-md flex items-center justify-center"
                  >
                    {isToggled ? <Check className="w-3.5 h-3.5 text-indigo-600" /> : null}
                  </motion.div>
                </div>
                <span className="text-xs text-slate-500 mt-3">
                  Status: <strong className="text-white">{isToggled ? "Enabled" : "Disabled"}</strong>
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
