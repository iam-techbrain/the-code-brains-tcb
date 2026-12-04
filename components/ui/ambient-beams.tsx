"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function AmbientBeams({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {/* Cluely-inspired atmospheric mist sky */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(199,210,254,0.65),rgba(221,226,238,0.45)_45%,rgba(255,255,255,0)_80%)]" />

      {/* Soft drifting pastel indigo & sky orbs */}
      <motion.div
        animate={{ x: [0, 30, -20, 0], y: [0, -18, 12, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full bg-indigo-300/25 blur-[100px]"
      />
      <motion.div
        animate={{ x: [0, -28, 22, 0], y: [0, 20, -14, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-16 right-[10%] h-[380px] w-[380px] rounded-full bg-sky-300/25 blur-[100px]"
      />

      {/* Aceternity-style delicate animated light beams */}
      <svg
        className="absolute inset-0 h-full w-full opacity-50"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="tcb-beam-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
            <stop offset="50%" stopColor="#4f46e5" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tcb-beam-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-80 120 C 320 40, 620 260, 1520 90"
          stroke="url(#tcb-beam-1)"
          strokeWidth="1.5"
          className="animate-laser"
        />
        <path
          d="M-60 280 C 420 180, 920 380, 1500 220"
          stroke="url(#tcb-beam-2)"
          strokeWidth="1.25"
          className="animate-laser-fast"
        />
        <path
          d="M-100 440 C 380 340, 980 510, 1540 360"
          stroke="url(#tcb-beam-1)"
          strokeWidth="1"
          opacity="0.6"
        />
      </svg>

      {/* Subtle architectural dot grid fading at edges */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 25%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 25%, black 35%, transparent 100%)",
        }}
      />
    </div>
  );
}
