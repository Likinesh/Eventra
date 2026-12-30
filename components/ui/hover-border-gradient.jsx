"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const MOVING_MAP = {
  TOP: "radial-gradient(25% 55% at 50% 0%, #ec4899 0%, rgba(236,72,153,0) 100%)",
  LEFT: "radial-gradient(20% 48% at 0% 50%, #a855f7 0%, rgba(168,85,247,0) 100%)",
  BOTTOM: "radial-gradient(25% 55% at 50% 100%, #06b6d4 0%, rgba(6,182,212,0) 100%)",
  RIGHT: "radial-gradient(20% 48% at 100% 50%, #a855f7 0%, rgba(168,85,247,0) 100%)",
};

export function HoverBorderGradient({ children, className, containerClassName, duration = 1.6 }) {
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState("TOP");

  useEffect(() => {
    if (hovered) return;
    const dirs = ["TOP", "LEFT", "BOTTOM", "RIGHT"];
    const timer = window.setInterval(() => {
      setDirection((prev) => dirs[(dirs.indexOf(prev) + 1) % dirs.length]);
    }, duration * 1000);
    return () => window.clearInterval(timer);
  }, [hovered, duration]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative inline-flex rounded-xl p-[2px] bg-white/10 transition hover:scale-[1.02]",
        containerClassName
      )}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ filter: "blur(3px)" }}
        animate={{ background: MOVING_MAP[direction] }}
        transition={{ ease: "linear", duration }}
      />
      <span
        className={cn(
          "relative z-10 inline-flex items-center justify-center rounded-[10px] bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg",
          className
        )}
      >
        {children}
      </span>
    </div>
  );
}
