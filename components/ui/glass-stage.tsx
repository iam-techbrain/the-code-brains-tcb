"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function KeycapBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.span
      whileHover={{ y: -2, scale: 1.03 }}
      className={cn(
        "inline-flex items-center justify-center rounded-xl border border-white/90 bg-gradient-to-b from-white to-slate-100/90 px-3 py-1.5 font-mono text-xs font-bold text-slate-800 shadow-[0_4px_0_0_rgba(148,163,184,0.35),0_10px_24px_-8px_rgba(15,23,42,0.14)] select-none",
        className
      )}
    >
      {children}
    </motion.span>
  );
}

export function GlassPanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/80 bg-white/75 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.16),inset_0_1px_0_0_rgba(255,255,255,0.9)] backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  );
}
