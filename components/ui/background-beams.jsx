"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const BEAM_PATHS = [
  "M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875",
  "M-300 -230C-300 -230 -220 180 240 305C700 430 780 845 780 845",
  "M-200 -280C-200 -280 -110 130 355 245C820 360 880 790 880 790",
  "M-90 -320C-90 -320 10 90 460 195C910 300 980 735 980 735",
  "M40 -360C40 -360 140 50 570 150C1000 250 1090 690 1090 690",
  "M160 -400C160 -400 280 10 680 110C1080 210 1180 640 1180 640",
];

export const BackgroundBeams = React.memo(function BackgroundBeams({ className }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <svg className="h-full w-full" viewBox="0 0 696 316" fill="none" preserveAspectRatio="xMidYMid slice">
        {BEAM_PATHS.map((d, i) => (
          <path key={`b-${i}`} d={d} stroke="#a855f7" strokeOpacity="0.08" strokeWidth="0.7" />
        ))}
        {BEAM_PATHS.map((d, i) => (
          <path key={`g-${i}`} d={d} stroke={`url(#ev-beam-${i})`} strokeOpacity="0.65" strokeWidth="1" />
        ))}
        <defs>
          {BEAM_PATHS.map((_, i) => (
            <motion.linearGradient
              key={`gr-${i}`}
              id={`ev-beam-${i}`}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
              animate={{
                x1: ["0%", "100%"],
                x2: ["0%", "95%"],
                y1: ["0%", "100%"],
                y2: ["0%", "92%"],
              }}
              transition={{ duration: 7 + i * 1.8, ease: "easeInOut", repeat: Infinity, repeatType: "reverse", delay: i * 0.5 }}
            >
              <stop stopColor="#a855f7" stopOpacity="0" />
              <stop offset="0.35" stopColor="#a855f7" />
              <stop offset="0.68" stopColor="#ec4899" />
              <stop offset="1" stopColor="#06b6d4" stopOpacity="0" />
            </motion.linearGradient>
          ))}
        </defs>
      </svg>
    </div>
  );
});
