"use client";

import React, { useEffect, useState } from "react";
import { animate } from "framer-motion";

/**
 * React Bits-inspired CountUp animated metric.
 */
export function CountUp({
  to,
  duration = 0.75,
  suffix = "",
  className,
}: {
  to: number;
  duration?: number;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(display, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, duration]);

  return (
    <span className={className}>
      {display}
      {suffix}
    </span>
  );
}
