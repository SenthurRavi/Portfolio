"use client";

import { motion } from "framer-motion";

export default function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.span
        className="absolute -top-28 -left-20 h-80 w-80 rounded-full bg-[rgba(76,181,255,0.22)] blur-3xl"
        animate={{ x: [0, 46, 4], y: [0, -24, 0], scale: [1, 1.07, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute top-[20%] right-[-6rem] h-[24rem] w-[24rem] rounded-full bg-[rgba(111,220,120,0.24)] blur-3xl"
        animate={{ x: [0, -38, 0], y: [0, 18, 0], scale: [1, 0.95, 1] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute bottom-[-10rem] left-[22%] h-[20rem] w-[20rem] rounded-full bg-[rgba(255,176,132,0.2)] blur-3xl"
        animate={{ x: [0, 28, 0], y: [0, -36, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
