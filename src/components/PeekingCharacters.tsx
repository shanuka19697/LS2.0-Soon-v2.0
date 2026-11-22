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
      {/* LEFT CHARACTER: Boy peeking from behind the card's left edge */}
      {/* Only head + upper body visible — positioned in top-left of card */}
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.1 }}
        className="absolute z-30 pointer-events-none select-none"
        style={{
          left: "-50px",
          top: "5%",
          height: "42%",
          width: "140px",
        }}
      >
        <motion.div
          animate={{
            y: [0, -4, 0],
            rotate: [-0.3, 0.6, -0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          className="h-full w-full flex items-start"
        >
          {leftImage && (
            <img
              src={leftImage}
              alt="Left Character"
              className="h-full w-auto object-contain object-top drop-shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
            />
          )}
        </motion.div>
      </motion.div>

      {/* RIGHT CHARACTER: Girl peeking from behind the card's right edge */}
      <motion.div
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.15 }}
        className="absolute z-30 pointer-events-none select-none"
        style={{
          right: "-45px",
          top: "7%",
          height: "38%",
          width: "130px",
        }}
      >
        <motion.div
          animate={{
            y: [0, -4, 0],
            rotate: [0.3, -0.6, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 4.5,
            ease: "easeInOut",
          }}
          className="h-full w-full flex items-start"
        >
          {rightImage && (
            <img
              src={rightImage}
              alt="Right Character"
              className="h-full w-auto object-contain object-top drop-shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
            />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
