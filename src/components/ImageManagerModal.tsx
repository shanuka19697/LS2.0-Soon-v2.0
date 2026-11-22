"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Image as ImageIcon,
  Upload,
  X,
  Eye,
  Check,
  RefreshCw,
  FolderOpen,
  Sparkles,
} from "lucide-react";

interface ImageManagerProps {
  leftImage: string | null;
  setLeftImage: (val: string | null) => void;
  rightImage: string | null;
  setRightImage: (val: string | null) => void;
  bottomImage: string | null;
  setBottomImage: (val: string | null) => void;
  bgImage: string | null;
  setBgImage: (val: string | null) => void;
}

export function ImageManagerModal({
  leftImage,
  setLeftImage,
  rightImage,
  setRightImage,
  bottomImage,
  setBottomImage,
  bgImage,
  setBgImage,
}: ImageManagerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showWireframe, setShowWireframe] = useState(false);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string | null) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setter(url);
    }
  };

  return (
    <>
      {/* Floating Control Pill */}
      <div className="fixed top-5 right-5 z-50 flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowWireframe(!showWireframe)}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold shadow-md transition-all ${
            showWireframe
              ? "bg-slate-900 text-white border border-slate-700"
              : "bg-white/90 backdrop-blur-md text-slate-700 border border-slate-200 hover:bg-white"
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{showWireframe ? "Hide Wireframe" : "View Wireframe Sketch"}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 shadow-md shadow-sky-600/20"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload / Swap Images</span>
        </motion.button>
      </div>

      {/* Wireframe Preview Overlay */}
      <AnimatePresence>
        {showWireframe && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowWireframe(false)}
          >
            <div
              className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Your Reference Wireframe
                </span>
                <button
                  onClick={() => setShowWireframe(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <img
                src="/images/reference.png"
                alt="Reference Sketch"
                className="w-full h-auto rounded-2xl border border-slate-200"
              />
              <p className="text-[11px] text-slate-500 text-center mt-3">
                Matched: White theme form &bull; Learn-Steer Logo &bull; Left & Right Characters &bull; Bottom Crowd
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload & Image Slot Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-sky-500" />
                    Custom Images & Artwork
                  </h3>
                  <p className="text-xs text-slate-500">
                    Upload your custom character illustrations and background directly
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Slots List */}
              <div className="space-y-4">
                {/* 1. Left Character */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-700 block">
                      Left Character (Peeking)
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      public/images/character-left.png
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {leftImage && (
                      <button
                        onClick={() => setLeftImage(null)}
                        className="text-xs text-rose-500 hover:underline mr-1"
                      >
                        Reset SVG
                      </button>
                    )}
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm">
                      <Upload className="w-3.5 h-3.5 text-sky-600" />
                      <span>{leftImage ? "Change" : "Browse"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, setLeftImage)}
                      />
                    </label>
                  </div>
                </div>

                {/* 2. Right Character */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-700 block">
                      Right Character / Mascot
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      public/images/character-right.png
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {rightImage && (
                      <button
                        onClick={() => setRightImage(null)}
                        className="text-xs text-rose-500 hover:underline mr-1"
                      >
                        Reset SVG
                      </button>
                    )}
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm">
                      <Upload className="w-3.5 h-3.5 text-sky-600" />
                      <span>{rightImage ? "Change" : "Browse"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, setRightImage)}
                      />
                    </label>
                  </div>
                </div>

                {/* 3. Bottom Crowd */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-700 block">
                      Bottom Crowd / Audience
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      public/images/character-bottom.png
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {bottomImage && (
                      <button
                        onClick={() => setBottomImage(null)}
                        className="text-xs text-rose-500 hover:underline mr-1"
                      >
                        Reset SVG
                      </button>
                    )}
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm">
                      <Upload className="w-3.5 h-3.5 text-sky-600" />
                      <span>{bottomImage ? "Change" : "Browse"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, setBottomImage)}
                      />
                    </label>
                  </div>
                </div>

                {/* 4. Background Image */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-700 block">
                      Full Page Background
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      public/images/background.png
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {bgImage && (
                      <button
                        onClick={() => setBgImage(null)}
                        className="text-xs text-rose-500 hover:underline mr-1"
                      >
                        Clear BG
                      </button>
                    )}
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm">
                      <Upload className="w-3.5 h-3.5 text-sky-600" />
                      <span>{bgImage ? "Change" : "Browse"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, setBgImage)}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Instructions Tip */}
              <div className="mt-6 p-3.5 rounded-2xl bg-sky-50 border border-sky-100 text-xs text-sky-800">
                <p className="font-semibold mb-1">💡 Permanent Placement in Project:</p>
                <p className="text-[11px] text-sky-700 leading-relaxed">
                  You can also directly drop your image files into the project’s{" "}
                  <code className="bg-white/80 px-1 py-0.5 rounded font-mono font-bold">
                    public/images/
                  </code>{" "}
                  folder naming them <code className="bg-white/80 px-1 py-0.5 rounded font-mono">background.png</code>,{" "}
                  <code className="bg-white/80 px-1 py-0.5 rounded font-mono">character-left.png</code>,{" "}
                  <code className="bg-white/80 px-1 py-0.5 rounded font-mono">character-right.png</code>, and{" "}
                  <code className="bg-white/80 px-1 py-0.5 rounded font-mono">character-bottom.png</code>.
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
