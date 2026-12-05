"use client";

import { Sparkles } from "lucide-react";
import {
  Card,
  Badge,
  InfiniteMovingCards,
  type InfiniteMovingCardItem,
} from "@/components/ui";

const MOVING_REVIEWS: InfiniteMovingCardItem[] = [
  {
    name: "Rajesh Sharma",
    title: "Director & Founder • Apex EduVentures, Jaipur",
    metric: "45% Higher Inquiries Conversion",
    avatarText: "RS",
    quote:
      "TCB engineered a custom voice calling and automated lead outreach agent for our team. It qualifies inbound leads and triggers instant personalized follow-ups within seconds.",
  },
  {
    name: "Vikram Patel",
    title: "Managing Partner • Patel Logistics & Trade, Ahmedabad",
    metric: "Zero Manual Data Entry",
    avatarText: "VP",
    quote:
      "TCB designed an automated invoice reconciliation and dispatch pipeline connected to our ERP. It extracts PO numbers with OCR and sends instant dispatch confirmations.",
  },
  {
    name: "Sneha Kulkarni",
    title: "Head of Operations • NovaScale Commerce, Bengaluru",
    metric: "35+ Hours Saved / Week",
    avatarText: "SK",
    quote:
      "TCB built an autonomous AI customer support and lead qualification workflow for us. It resolves 75% of customer inquiries 24/7 across web chat and ticketing without manual intervention.",
  },
  {
    name: "Amitabh Verma",
    title: "Chief Operating Officer • Zenith Healthcare, Delhi NCR",
    metric: "1-Click Financial Excel Export",
    avatarText: "AV",
    quote:
      "TCB centralized our multi-center billing, patient records, and expense ledgers into a single unified dashboard. Our team generates CA-ready Excel and GST reports in 1 click.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-slate-200/80 bg-slate-50/70 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="subtle" className="mb-4">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>Verified Client Outcomes</span>
          </Badge>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.01em] text-slate-950 sm:text-3xl lg:text-[2.5rem]">
            Real impact from our{" "}
            <span className="text-primary">
              custom AI agents
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            How growing teams remove manual bottlenecks and automate daily operations with TCB.
          </p>
        </div>

        {/* Authentic Metrics Strip */}
        <Card className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border-white/90 bg-white/85 p-5 shadow-[0_14px_40px_-18px_rgba(15,23,42,0.10)] backdrop-blur-md sm:mt-12 sm:grid-cols-4 sm:p-6">
          <div className="text-center">
            <div className="font-display text-2xl font-extrabold text-slate-950 sm:text-3xl">7+</div>
            <div className="mt-1 text-xs font-medium text-slate-500">Client Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="font-display text-2xl font-extrabold text-primary sm:text-3xl">11+</div>
            <div className="mt-1 text-xs font-medium text-slate-500">Live Automation Setups</div>
          </div>
          <div className="text-center">
            <div className="font-display text-2xl font-extrabold text-slate-950 sm:text-3xl">100%</div>
            <div className="mt-1 text-xs font-medium text-slate-500">Client Code &amp; IP Ownership</div>
          </div>
          <div className="text-center">
            <div className="font-display text-2xl font-extrabold text-primary sm:text-3xl">24/7</div>
            <div className="mt-1 text-xs font-medium text-slate-500">Autonomous Agent Uptime</div>
          </div>
        </Card>

        {/* Aceternity Infinite Moving Cards Marquee */}
        <div className="mt-10">
          <InfiniteMovingCards items={MOVING_REVIEWS} speed="slow" />
        </div>
      </div>
    </section>
  );
}
