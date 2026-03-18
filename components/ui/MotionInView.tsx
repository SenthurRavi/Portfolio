"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type MotionInViewProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export default function MotionInView({
  children,
  delay = 0,
  className
}: MotionInViewProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
