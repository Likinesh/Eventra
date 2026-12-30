"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function HoverEffect({ items, className, layoutGroupId = "eventra-hover" }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className={cn("grid md:grid-cols-3 gap-4", className)}>
      {items.map((item, idx) => (
        <div
          key={idx}
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
          className="relative p-1.5"
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 block rounded-2xl bg-gradient-to-r from-purple-500/25 via-pink-500/20 to-cyan-500/20"
                layoutId={layoutGroupId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.15 } }}
                exit={{ opacity: 0, transition: { duration: 0.15, delay: 0.1 } }}
              />
            )}
          </AnimatePresence>
          <div className="relative z-10 h-full rounded-xl bg-[#0f0f17]/90 border border-white/10 p-6 backdrop-blur text-center">
            <div className="text-3xl mb-3">{item.icon}</div>
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="text-gray-400 text-sm mt-1.5">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
