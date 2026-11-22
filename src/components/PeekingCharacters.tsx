"use client";

import React from "react";
import { motion } from "framer-motion";

interface PeekingCharactersProps {
  leftImage?: string | null;
  rightImage?: string | null;
}

export function PeekingCharacters({
  leftImage = "/images/left-student.png",
  rightImage = "/images/right-student.png",
}: PeekingCharactersProps) {
  return (
    <>
      {/* LEFT CHARACTER: Boy leaning in from behind the left card border */}
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.15 }}
        className="absolute -left-14 sm:-left-24 md:-left-28 top-[16%] sm:top-[15%] z-0 pointer-events-none select-none"
      >
        <motion.div
          animate={{
            y: [0, -5, 0],
            rotate: [-0.5, 1, -0.5],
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
              className="w-32 sm:w-44 md:w-48 h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)] object-contain"
            />
          )}
        </motion.div>
      </motion.div>

      {/* RIGHT CHARACTER: Girl peeking and holding onto the right card border */}
      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.2 }}
        className="absolute -right-12 sm:-right-22 md:-right-26 top-[18%] sm:top-[17%] z-0 pointer-events-none select-none"
      >
        <motion.div
          animate={{
            y: [0, -5, 0],
            rotate: [0.5, -1, 0.5],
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
              className="w-32 sm:w-44 md:w-48 h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)] object-contain"
            />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
