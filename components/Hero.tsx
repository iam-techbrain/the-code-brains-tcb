"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  MessageSquare,
  PhoneCall,
  Play,
  Sparkles,
  Zap,
  BarChart3,
  BellRing,
} from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { AmbientBeams, Badge, Button } from "@/components/ui";
import { cn } from "@/lib/utils";

type ScenarioId = "voice" | "whatsapp" | "invoice";

interface HeroScenario {
  id: ScenarioId;
  index: number;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  coreStatus: string;
  coreAction: string;
  latency: string;
  streamLine: string;
  outputs: {
    id: string;
    title: string;
    detail: string;
    icon: React.ComponentType<{ className?: string }>;
    time: string;
  }[];
}

const SCENARIOS: HeroScenario[] = [
  {
    id: "voice",
    index: 0,
    label: "Inbound Voice Call",
    sublabel: "Twilio SIP + ElevenLabs",
    icon: PhoneCall,
    accent: "#4f46e5",
    coreStatus: "Qualifying caller intent...",
    coreAction: "Voice AI Agent • 284ms",
    latency: "284ms",
    streamLine:
      "Caller qualified  →  Demo booked Thu 3:00 PM  →  HubSpot & WhatsApp synced",
    outputs: [
      { id: "cal", title: "Calendar Booked", detail: "Thu 3:00 PM IST", icon: CalendarCheck2, time: "0.28s" },
      { id: "crm", title: "HubSpot Synced", detail: "Hot Lead Created", icon: Database, time: "0.34s" },
      { id: "wa", title: "WhatsApp Sent", detail: "Invite Dispatched", icon: MessageSquare, time: "0.41s" },
      { id: "alert", title: "Team Notified", detail: "Slack Sales Ping", icon: BellRing, time: "0.45s" },
    ],
  },
  {
    id: "whatsapp",
    index: 1,
    label: "WhatsApp Lead",
    sublabel: "Meta Cloud API + RAG",
    icon: MessageSquare,
    accent: "#059669",
    coreStatus: "Querying Private RAG Vault...",
    coreAction: "RAG Support Agent • 190ms",
    latency: "190ms",
    streamLine:
      "WhatsApp answered with verified pricing  →  Logged to Sheets  →  Sales rep notified",
    outputs: [
      { id: "reply", title: "Instant Reply", detail: "Verified Pricing Sent", icon: MessageSquare, time: "0.19s" },
      { id: "sheet", title: "Sheets Updated", detail: "Lead Row #1,428", icon: BarChart3, time: "0.26s" },
      { id: "crm", title: "CRM Enriched", detail: "Intent Score: 96%", icon: Database, time: "0.33s" },
      { id: "alert", title: "Founder Alert", detail: "High-Intent Deal", icon: BellRing, time: "0.38s" },
    ],
  },
  {
    id: "invoice",
    index: 2,
    label: "Vendor Invoice PDF",
    sublabel: "n8n + Make + OCR",
    icon: FileText,
    accent: "#0284c7",
    coreStatus: "Extracting PO & GST totals...",
    coreAction: "OCR Pipeline • 340ms",
    latency: "340ms",
    streamLine:
      "Invoice parsed at 99.8% OCR  →  PO matched  →  ERP & Sheets reconciled live",
    outputs: [
      { id: "ocr", title: "OCR Verified", detail: "PO #99104 Matched", icon: CheckCircle2, time: "0.21s" },
      { id: "sheet", title: "Sheets Ledger", detail: "Revenue Synced", icon: BarChart3, time: "0.29s" },
      { id: "erp", title: "ERP Committed", detail: "Zero Manual Entry", icon: Database, time: "0.35s" },
      { id: "alert", title: "Finance Alert", detail: "Audit Trail Saved", icon: BellRing, time: "0.42s" },
    ],
  },
];

const LEFT_PATHS = [
  "M 0 42 C 95 42, 115 140, 220 140",
  "M 0 140 C 90 140, 130 140, 220 140",
  "M 0 238 C 95 238, 115 140, 220 140",
];

const RIGHT_PATHS = [
  "M 0 140 C 100 140, 120 32, 220 32",
  "M 0 140 C 100 140, 120 104, 220 104",
  "M 0 140 C 100 140, 120 176, 220 176",
  "M 0 140 C 100 140, 120 248, 220 248",
];

export default function Hero() {
  const { openLeadModal } = useLeadModal();
  const [activeId, setActiveId] = useState<ScenarioId>("voice");
  const [pulseKey, setPulseKey] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [tasksCount, setTasksCount] = useState(1428);
  const stageRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  const current = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  useEffect(() => {
    if (!autoCycle) return;
    const order: ScenarioId[] = ["voice", "whatsapp", "invoice"];
    const timer = setInterval(() => {
      setActiveId((prev) => order[(order.indexOf(prev) + 1) % order.length]);
      setPulseKey((k) => k + 1);
      setTasksCount((c) => c + Math.floor(Math.random() * 3 + 1));
    }, 3600);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const handleSelectScenario = (id: ScenarioId) => {
    setAutoCycle(false);
    setActiveId(id);
    setPulseKey((k) => k + 1);
    setTasksCount((c) => c + 1);
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden border-b border-slate-200/80 bg-[#F6F8FC] px-4 pt-8 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8"
    >
      <AmbientBeams />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Clean, Breathable Executive Hero Copy */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-xs backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>7+ Client Projects</span>
            <span className="text-slate-300">&bull;</span>
            <span className="font-bold text-primary">11+ Live Automations</span>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-[-0.015em] text-slate-900 leading-[1.16] sm:text-5xl lg:text-[3.75rem]">
            Custom AI Agents That{" "}
            <span className="electric-gradient-text inline-block pb-1">
              Automate Your Business
            </span>{" "}
            24/7
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Voice AI callers, WhatsApp &amp; CRM pipelines, and n8n/Make workflows — deployed directly on your cloud with 100% code ownership.
          </p>

          {/* Clean Primary Indigo & Crisp White Pill CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Button
              type="button"
              size="lg"
              onClick={() =>
                openLeadModal({
                  title: "Schedule Free Enterprise AI Consultation",
                  source: "Hero Primary Pill CTA",
                  defaultNote:
                    "Requesting custom autonomous AI agent & automation architecture review.",
                })
              }
              className="group relative h-12 w-full overflow-hidden rounded-full px-8 text-sm font-semibold shadow-soft sm:w-auto"
            >
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:animate-shimmer-sweep" />
              <span className="relative z-10 flex items-center gap-2">
                <span>Book Free AI Audit</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Button>

            <a
              href="#automations"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-indigo-300 hover:bg-indigo-50/40 hover:text-primary sm:w-auto"
            >
              <Play className="h-3.5 w-3.5 fill-primary text-primary" />
              <span>Explore Live Systems</span>
            </a>
          </div>
        </div>

        {/* CLEAN BRIGHT EXECUTIVE FROSTED-WHITE LIVE AUTOMATION ENGINE */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          style={{ perspective: 1400 }}
          className="relative mx-auto mt-12 max-w-5xl sm:mt-14"
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative rounded-[28px] p-[1.5px] shadow-[0_26px_70px_-24px_rgba(79,70,229,0.22)]"
          >
            {/* Subtle Rotating Indigo-Sky-Emerald Glowing Border Beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
            >
              <div
                className="animate-border-beam absolute -inset-[100%] opacity-80"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0%, transparent 65%, #4f46e5 78%, #0ea5e9 88%, #10b981 95%, transparent 100%)",
                }}
              />
            </div>

            {/* Inner Bright Frosted-White Enterprise Canvas */}
            <div className="relative overflow-hidden rounded-[26.5px] border border-slate-200/90 bg-white/95 text-slate-900 backdrop-blur-xl">
              {/* Subtle Architectural Light Dot Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(99, 102, 241, 0.16) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              {/* Soft Ambient Center Glow */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.16, 0.28, 0.16], scale: [0.95, 1.06, 0.95] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
                style={{ backgroundColor: `${current.accent}35` }}
              />

              {/* Top Clean Window Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/80 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="h-3.5 w-px bg-slate-200" />
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wide text-slate-800">
                    <Zap className="h-3.5 w-3.5 text-primary" />
                    <span>TCB LIVE AUTOMATION ENGINE</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 font-mono text-[11px]">
                  <span className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-slate-600 sm:inline-flex">
                    <span>RUNS:</span>
                    <strong className="text-slate-900">{tasksCount.toLocaleString()}</strong>
                  </span>
                  <Badge variant="success" className="px-2.5 py-0.5 font-mono text-[10px]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    <span>LIVE • {current.latency}</span>
                  </Badge>
                </div>
              </div>

              {/* MAIN 3-STAGE LIVE ANIMATED ORCHESTRATION CANVAS */}
              <div className="relative z-10 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[240px_1fr_184px_1fr_240px] lg:gap-0">
                  {/* COLUMN 1: Clean Light Interactive Triggers */}
                  <div className="flex flex-col gap-3">
                    <div className="mb-0.5 flex items-center justify-between px-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <span>1. Live Triggers</span>
                      <span className="text-primary">Click to test</span>
                    </div>

                    {SCENARIOS.map((sc) => {
                      const Icon = sc.icon;
                      const isActive = sc.id === activeId;
                      return (
                        <motion.button
                          key={sc.id}
                          type="button"
                          onClick={() => handleSelectScenario(sc.id)}
                          whileHover={{ x: 3 }}
                          whileTap={{ scale: 0.98 }}
                          className={cn(
                            "group relative flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer",
                            isActive
                              ? "border-primary/60 bg-indigo-50/85 shadow-[0_10px_28px_-12px_rgba(79,70,229,0.32)]"
                              : "border-slate-200/90 bg-white hover:border-indigo-200 hover:bg-slate-50/80"
                          )}
                        >
                          <div
                            className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
                              isActive
                                ? "border-primary bg-primary text-white shadow-sm"
                                : "border-slate-200 bg-slate-50 text-slate-600 group-hover:border-indigo-200 group-hover:text-primary"
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-bold text-slate-900">
                              {sc.label}
                            </div>
                            <div className="truncate font-mono text-[10px] text-slate-500">
                              {sc.sublabel}
                            </div>
                          </div>
                          {isActive && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* BEAM BRIDGE 1: Curved Indigo Laser Beams + Traveling Data Orbs */}
                  <div className="relative hidden h-[280px] w-full lg:block">
                    <svg
                      viewBox="0 0 220 280"
                      fill="none"
                      preserveAspectRatio="none"
                      className="h-full w-full overflow-visible"
                    >
                      <defs>
                        <linearGradient id="hero-beam-in-light" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={current.accent} stopOpacity="0.35" />
                          <stop offset="50%" stopColor={current.accent} stopOpacity="1" />
                          <stop offset="100%" stopColor="#4f46e5" stopOpacity="1" />
                        </linearGradient>
                      </defs>

                      {LEFT_PATHS.map((d, idx) => {
                        const isSelected = idx === current.index;
                        return (
                          <g key={d}>
                            <path
                              d={d}
                              stroke="#e2e8f0"
                              strokeWidth="1.75"
                            />
                            {isSelected && (
                              <>
                                <motion.path
                                  key={`in-path-${activeId}-${pulseKey}`}
                                  d={d}
                                  stroke="url(#hero-beam-in-light)"
                                  strokeWidth="2.6"
                                  strokeLinecap="round"
                                  initial={{ pathLength: 0, opacity: 0.4 }}
                                  animate={{ pathLength: 1, opacity: 1 }}
                                  transition={{ duration: 0.7, ease: "easeOut" }}
                                />
                                <circle r="4.5" fill={current.accent}>
                                  <animateMotion
                                    dur="1.45s"
                                    repeatCount="indefinite"
                                    path={d}
                                  />
                                </circle>
                              </>
                            )}
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* COLUMN 2: CENTRAL PULSING ROYAL-INDIGO TCB AI CORE */}
                  <div className="relative flex flex-col items-center justify-center py-2">
                    <div className="mb-3 h-7 w-0.5 bg-gradient-to-b from-indigo-200 via-primary to-primary lg:hidden" />

                    <div className="relative flex h-40 w-40 items-center justify-center">
                      <motion.div
                        animate={{ scale: [0.92, 1.22, 0.92], opacity: [0.55, 0, 0.55] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 rounded-full border border-indigo-400/50 bg-indigo-50/40"
                      />
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-2 rounded-full border border-dashed border-indigo-300"
                      />
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-5 rounded-full border border-dotted border-sky-400/70"
                      />

                      <motion.div
                        key={`core-${activeId}-${pulseKey}`}
                        initial={{ scale: 0.92 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 16 }}
                        className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-3xl border border-indigo-400/70 bg-gradient-to-br from-primary via-indigo-600 to-sky-600 shadow-[0_14px_38px_-8px_rgba(79,70,229,0.55)]"
                      >
                        <Cpu className="h-7 w-7 text-white" />
                        <span className="mt-1 font-mono text-[9px] font-extrabold tracking-widest text-white">
                          TCB AI
                        </span>
                        <div className="mt-1.5 flex h-3 items-end gap-0.5">
                          <span className="w-0.5 rounded-full bg-white wave-bar-1" />
                          <span className="w-0.5 rounded-full bg-sky-200 wave-bar-2" />
                          <span className="w-0.5 rounded-full bg-white wave-bar-3" />
                          <span className="w-0.5 rounded-full bg-emerald-200 wave-bar-4" />
                          <span className="w-0.5 rounded-full bg-white wave-bar-5" />
                        </div>
                      </motion.div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="mt-2 text-center"
                      >
                        <Badge variant="subtle" className="px-3 py-1 font-mono text-[10px]">
                          <Sparkles className="h-3 w-3 text-primary" />
                          <span>{current.coreAction}</span>
                        </Badge>
                        <div className="mt-1.5 text-[11px] font-medium text-slate-500 whitespace-nowrap">
                          {current.coreStatus}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className="mt-3 h-7 w-0.5 bg-gradient-to-b from-primary via-emerald-500 to-emerald-200 lg:hidden" />
                  </div>

                  {/* BEAM BRIDGE 2: Curved Fan-Out Beams + 4 Simultaneous Glowing Orbs */}
                  <div className="relative hidden h-[280px] w-full lg:block">
                    <svg
                      viewBox="0 0 220 280"
                      fill="none"
                      preserveAspectRatio="none"
                      className="h-full w-full overflow-visible"
                    >
                      <defs>
                        <linearGradient id="hero-beam-out-light" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.95" />
                          <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.9" />
                          <stop offset="100%" stopColor="#10b981" stopOpacity="0.95" />
                        </linearGradient>
                      </defs>

                      {RIGHT_PATHS.map((d, idx) => (
                        <g key={d}>
                          <path
                            d={d}
                            stroke="#e2e8f0"
                            strokeWidth="1.75"
                          />
                          <motion.path
                            key={`out-path-${activeId}-${pulseKey}-${idx}`}
                            d={d}
                            stroke="url(#hero-beam-out-light)"
                            strokeWidth="2.3"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0.3 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{
                              duration: 0.65,
                              delay: 0.22 + idx * 0.09,
                              ease: "easeOut",
                            }}
                          />
                          <circle r="3.8" fill="#10b981">
                            <animateMotion
                              dur={`${1.5 + idx * 0.18}s`}
                              begin={`${idx * 0.22}s`}
                              repeatCount="indefinite"
                              path={d}
                            />
                          </circle>
                        </g>
                      ))}
                    </svg>
                  </div>

                  {/* COLUMN 3: 4 Clean White & Emerald Automated Action Cards */}
                  <div className="flex flex-col gap-2.5">
                    <div className="mb-0.5 flex items-center justify-between px-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <span>3. Live Actions</span>
                      <span className="text-emerald-600">4/4 Synced</span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col gap-2.5"
                      >
                        {current.outputs.map((out, idx) => {
                          const OutIcon = out.icon;
                          return (
                            <motion.div
                              key={out.id}
                              initial={{ opacity: 0, x: 14 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.3,
                                delay: 0.14 + idx * 0.08,
                                ease: "easeOut",
                              }}
                              className="flex items-center justify-between gap-2.5 rounded-2xl border border-emerald-200/90 bg-emerald-50/45 px-3.5 py-2.5 shadow-2xs"
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-white text-emerald-600 shadow-2xs">
                                  <OutIcon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <div className="truncate text-xs font-bold text-slate-900">
                                    {out.title}
                                  </div>
                                  <div className="truncate font-mono text-[10px] font-medium text-emerald-700">
                                    {out.detail}
                                  </div>
                                </div>
                              </div>
                              <span className="shrink-0 font-mono text-[10px] font-semibold text-slate-500">
                                {out.time}
                              </span>
                            </motion.div>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Clean Light Live Execution Stream Footer */}
              <div className="relative z-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200/80 bg-slate-50/85 px-4 py-3 sm:flex-row sm:items-center sm:px-6">
                <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-slate-700">
                  <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={current.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="truncate"
                    >
                      {current.streamLine}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openLeadModal({
                      title: `Build: ${current.label} Automation`,
                      source: `Hero Live Engine - ${current.label}`,
                      defaultNote: `I want to automate ${current.label} workflows like the Hero demo.`,
                    })
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-bold text-primary transition-colors hover:text-brand-700 cursor-pointer"
                >
                  <span>Build this workflow</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Crisp Single-Line Bottom Trust Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
          {[
            "100% Client Code Ownership",
            "Zero Recurring Agency Markups",
            "Private AWS & Cloud Deployment",
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
