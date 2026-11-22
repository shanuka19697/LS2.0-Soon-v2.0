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
      {/* LEFT CHARACTER: Boy peeking beside Full Name / Email */}
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.15 }}
        className="absolute -left-10 sm:-left-16 md:-left-20 top-[18%] sm:top-[16%] z-0 pointer-events-none select-none"
      >
        <motion.div
          animate={{
            y: [0, -6, 0],
            rotate: [-1, 1, -1],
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
              className="w-28 sm:w-36 md:w-40 h-auto drop-shadow-md object-contain"
              style={{
                maskImage: "linear-gradient(to bottom, black 65%, transparent 95%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 95%)",
              }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* RIGHT CHARACTER: Girl peeking beside Email / Phone Number */}
      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.2 }}
        className="absolute -right-10 sm:-right-16 md:-right-20 top-[22%] sm:top-[20%] z-0 pointer-events-none select-none"
      >
        <motion.div
          animate={{
            y: [0, -6, 0],
            rotate: [1, -1, 1],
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
              className="w-28 sm:w-36 md:w-40 h-auto drop-shadow-md object-contain"
              style={{
                maskImage: "linear-gradient(to bottom, black 65%, transparent 95%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 95%)",
              }}
            />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
