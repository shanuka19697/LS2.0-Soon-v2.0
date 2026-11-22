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
      {/* LEFT CHARACTER: Boy peeking ON TOP of the form card */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 14, delay: 0.1 }}
        className="absolute z-30 pointer-events-none select-none"
        style={{
          /* Position: left side of card, overlapping the card edge */
          left: "-70px",       /* peek out from the left */
          top: "8%",           /* head starts near top of card */
          bottom: "22%",       /* feet end above the bottom-students area */
          width: "180px",
        }}
      >
        <motion.div
          animate={{
            y: [0, -6, 0],
            rotate: [-0.5, 0.8, -0.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          className="h-full w-full flex items-end"
        >
          {leftImage && (
            <img
              src={leftImage}
              alt="Left Character"
              className="h-full w-auto object-contain object-bottom drop-shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
            />
          )}
        </motion.div>
      </motion.div>

      {/* RIGHT CHARACTER: Girl peeking ON TOP of the form card */}
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 14, delay: 0.15 }}
        className="absolute z-30 pointer-events-none select-none"
        style={{
          /* Position: right side of card, overlapping the card edge */
          right: "-65px",      /* peek out from the right */
          top: "10%",          /* head starts near top of card */
          bottom: "22%",       /* feet end above the bottom-students area */
          width: "170px",
        }}
      >
        <motion.div
          animate={{
            y: [0, -6, 0],
            rotate: [0.5, -0.8, 0.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 4.5,
            ease: "easeInOut",
          }}
          className="h-full w-full flex items-end"
        >
          {rightImage && (
            <img
              src={rightImage}
              alt="Right Character"
              className="h-full w-auto object-contain object-bottom drop-shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
            />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
