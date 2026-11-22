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
      {/* LEFT CHARACTER: Boy standing tall and grounded at the bottom of the form */}
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.15 }}
        className="absolute -left-16 sm:-left-24 md:-left-28 bottom-0 top-6 sm:top-8 z-10 pointer-events-none select-none flex items-end justify-center"
      >
        <motion.div
          animate={{
            y: [0, -5, 0],
            rotate: [-0.5, 0.8, -0.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          className="h-[80%] sm:h-[86%] md:h-[90%] w-auto flex items-end"
        >
          {leftImage && (
            <img
              src={leftImage}
              alt="Left Character"
              className="h-full w-auto object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.15)]"
            />
          )}
        </motion.div>
      </motion.div>

      {/* RIGHT CHARACTER: Girl standing tall and grounded at the bottom of the form */}
      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.2 }}
        className="absolute -right-14 sm:-right-22 md:-right-26 bottom-0 top-8 sm:top-10 z-10 pointer-events-none select-none flex items-end justify-center"
      >
        <motion.div
          animate={{
            y: [0, -5, 0],
            rotate: [0.5, -0.8, 0.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 4.5,
            ease: "easeInOut",
          }}
          className="h-[78%] sm:h-[84%] md:h-[88%] w-auto flex items-end"
        >
          {rightImage && (
            <img
              src={rightImage}
              alt="Right Character"
              className="h-full w-auto object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.15)]"
            />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
