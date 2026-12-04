"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InfiniteMovingCardItem {
  quote: string;
  name: string;
  title: string;
  metric: string;
  avatarText: string;
}

export function InfiniteMovingCards({
  items,
  speed = "slow",
  pauseOnHover = true,
  className,
}: {
  items: InfiniteMovingCardItem[];
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) {
  const duration =
    speed === "fast" ? "24s" : speed === "normal" ? "38s" : "52s";
  const repeated = [...items, ...items];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]",
        className
      )}
    >
      <div
        className={cn(
          "flex w-max gap-5 py-4",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={{
          animation: `scroll-logos ${duration} linear infinite`,
        }}
      >
        {repeated.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="w-[320px] sm:w-[400px] shrink-0 rounded-2xl border border-white/80 bg-white/85 p-6 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.10)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-brand-300"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-indigo-200/80 bg-indigo-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                {item.metric}
              </span>
              <span className="text-xs text-amber-400 tracking-tight">★★★★★</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 line-clamp-3">
              &ldquo;{item.quote}&rdquo;
            </p>
            <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">
                {item.avatarText}
              </div>
              <div>
                <div className="text-xs font-bold text-slate-950">{item.name}</div>
                <div className="text-[11px] text-slate-500">{item.title}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
