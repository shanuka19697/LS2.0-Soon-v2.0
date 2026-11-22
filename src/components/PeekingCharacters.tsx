"use client";

import React from "react";
import { motion } from "framer-motion";

interface PeekingCharactersProps {
  leftImage?: string | null;
  rightImage?: string | null;
  bottomImage?: string | null;
}

export function PeekingCharacters({
  leftImage = "/images/left-student.png",
  rightImage = "/images/right-student.png",
  bottomImage = "/images/bottom-students.png",
}: PeekingCharactersProps) {
  return (
    <>
      {/* LEFT CHARACTER: Boy peeking naturally from behind the left card border */}
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.2 }}
        className="absolute -left-12 sm:-left-20 md:-left-24 top-[8%] sm:top-[7%] z-0 pointer-events-none select-none"
      >
        <motion.div
          animate={{
            y: [0, -6, 0],
            rotate: [-1, 1.5, -1],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          className="relative"
        >
          {leftImage && (
            <img
              src={leftImage}
              alt="Left Character"
              className="w-28 sm:w-40 md:w-44 h-auto drop-shadow-lg object-contain"
              style={{
                maskImage: "linear-gradient(to bottom, black 70%, transparent 98%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 98%)",
              }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* RIGHT CHARACTER: Girl peeking naturally from behind the right card border */}
      <motion.div
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.25 }}
        className="absolute -right-12 sm:-right-20 md:-right-24 top-[12%] sm:top-[10%] z-0 pointer-events-none select-none"
      >
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [1, -1.5, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 4.5,
            ease: "easeInOut",
          }}
          className="relative"
        >
          {rightImage && (
            <img
              src={rightImage}
              alt="Right Character"
              className="w-28 sm:w-40 md:w-44 h-auto drop-shadow-lg object-contain"
              style={{
                maskImage: "linear-gradient(to bottom, black 70%, transparent 98%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 98%)",
              }}
            />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
