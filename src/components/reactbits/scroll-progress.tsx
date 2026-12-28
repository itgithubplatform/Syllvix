"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Smooth top scroll progress indicator powered by Framer Motion useScroll + useSpring.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#335CFF] via-[#7C3AED] to-[#06B6D4]"
    />
  );
}
