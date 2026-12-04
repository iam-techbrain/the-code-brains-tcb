"use client";

import * as React from "react";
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
      {/* Ultra-light whisper-soft top sky wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(219,234,254,0.45),rgba(248,250,252,0.2)_55%,transparent_100%)]" />

      {/* Whisper-subtle architectural grid fading cleanly into pure white */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 75% 55% at 50% 18%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 55% at 50% 18%, black 25%, transparent 100%)",
        }}
      />
    </div>
  );
}
