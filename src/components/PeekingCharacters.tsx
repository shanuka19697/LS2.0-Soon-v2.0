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
      {/* LEFT CHARACTER (Student peeking from the left) */}
      <motion.div
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
        className="absolute -left-14 sm:-left-28 md:-left-36 top-[15%] sm:top-[12%] z-20 pointer-events-none select-none"
      >
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [-1, 1.5, -1],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          className="relative"
        >
          {leftImage ? (
            <img
              src={leftImage}
              alt="Left Character"
              className="w-28 sm:w-40 md:w-48 h-auto drop-shadow-2xl object-contain filter"
            />
          ) : (
            <div className="w-24 h-48 bg-sky-200/40 rounded-full blur-md" />
          )}
        </motion.div>
      </motion.div>

      {/* RIGHT CHARACTER (Student peeking from the right) */}
      <motion.div
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.3 }}
        className="absolute -right-14 sm:-right-28 md:-right-36 top-[18%] sm:top-[16%] z-20 pointer-events-none select-none"
      >
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [1, -2, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 4.5,
            ease: "easeInOut",
          }}
          className="relative"
        >
          {rightImage ? (
            <img
              src={rightImage}
              alt="Right Character"
              className="w-28 sm:w-40 md:w-48 h-auto drop-shadow-2xl object-contain filter"
            />
          ) : (
            <div className="w-24 h-48 bg-indigo-200/40 rounded-full blur-md" />
          )}
        </motion.div>
      </motion.div>

      {/* BOTTOM STUDENTS (Audience looking up at the form) */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.4 }}
        className="absolute -bottom-10 sm:-bottom-16 left-1/2 -translate-x-1/2 w-[110%] sm:w-[125%] max-w-xl z-30 pointer-events-none select-none flex justify-center"
      >
        <motion.div
          animate={{
            y: [0, -3, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 5,
            ease: "easeInOut",
          }}
          className="w-full flex justify-center"
        >
          {bottomImage ? (
            <img
              src={bottomImage}
              alt="Bottom Audience Students"
              className="w-full h-auto drop-shadow-[0_-10px_25px_rgba(0,0,0,0.15)] object-contain"
            />
          ) : (
            <div className="w-full h-20 bg-slate-800/20 rounded-t-3xl blur-md" />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
