"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Global smooth route transition inspired by shadcn/ui + React Bits transitions.
 * Short 200ms subtle lift + fade so navigation feels crisp without delaying study.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
